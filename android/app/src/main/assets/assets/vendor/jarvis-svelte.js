var Os = Array.isArray, gl = Array.prototype.indexOf, rr = Array.prototype.includes, un = Array.from, Gi = Object.keys, fn = Object.defineProperty, xt = Object.getOwnPropertyDescriptor, ml = Object.getOwnPropertyDescriptors, wl = Object.prototype, bl = Array.prototype, Rs = Object.getPrototypeOf, Fi = Object.isExtensible, Mt = () => {
};
function yl(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Is() {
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
function kl(e, t) {
  if (wr(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t || "default");
    if (wr(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function xl(e) {
  var t = kl(e, "string");
  return wr(t) == "symbol" ? t : t + "";
}
function q(e, t, r) {
  return (t = xl(t)) in e ? Object.defineProperty(e, t, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = r, e;
}
var Ou = 1 << 24, Je = 1024, Ge = 2048, ve = 4096, ci = 8192, Ls = 16384, ui = 32768, Dn = 1 << 25, dn = 65536, Ru = 1 << 17, Iu = 1 << 18, nr = 1 << 19, Sl = 1 << 20, At = 1 << 25, Vi = 1 << 21, fi = 1 << 22, Lt = 1 << 23, $l = 1 << 27, Bt = 1 << 26, jr = /* @__PURE__ */ Symbol("$state"), zs = /* @__PURE__ */ Symbol("component"), El = /* @__PURE__ */ Symbol("legacy props"), Tl = /* @__PURE__ */ Symbol("proxy path"), Kn = /* @__PURE__ */ Symbol("attributes"), Hn = /* @__PURE__ */ Symbol("class"), Ml = /* @__PURE__ */ Symbol("style"), Br = /* @__PURE__ */ Symbol("text"), gr = /* @__PURE__ */ Symbol("form reset");
var Jn = new class extends Error {
  constructor(...t) {
    super(...t), q(this, "name", "StaleReactionError"), q(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), Al = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var Cl = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, mt = {}, ae = /* @__PURE__ */ Symbol("uninitialized");
function Pl() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function vn(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Nl() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var O = !1;
function Se(e) {
  O = e;
}
var W;
function me(e) {
  if (e === null)
    throw vn(), mt;
  return W = e;
}
function hn() {
  return me(/* @__PURE__ */ Ve(W));
}
function E(e) {
  if (O) {
    if (/* @__PURE__ */ Ve(W) !== null)
      throw vn(), mt;
    W = e;
  }
}
function $e(e = 1) {
  if (O) {
    for (var t = e, r = W; t--; ) r = /* @__PURE__ */ Ve(r);
    W = r;
  }
}
function Fr(e = !0) {
  for (var t = 0, r = W; ; ) {
    if (Ue(r) === 8) {
      var n = Dt(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ Ve(r);
    e && ki(r), r = i;
  }
}
function di(e) {
  if (!e || Ue(e) !== 8)
    throw vn(), mt;
  return Dt(e) ?? "";
}
function qs(e) {
  return e === this.v;
}
function js(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Bs(e) {
  return !js(e, this.v);
}
function Ws(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function Ol(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Rl(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Il() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ll(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function zl() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ql() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Ds() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function jl() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Bl() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Wl() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Dl() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var K = !1, vi = !1;
var Y = !1, Et = [];
function Ks() {
  var e = Et;
  Et = [], yl(e);
}
function wt(e) {
  if (Et.length === 0 && !mr) {
    var t = Et;
    queueMicrotask(() => {
      t === Et && Ks();
    });
  }
  Et.push(e);
}
function Kl() {
  for (; Et.length > 0; ) Ks();
}
var Hl = ~(Ge | ve | Je);
function de(e, t) {
  e.f = e.f & Hl | t;
}
function Tr(e) {
  (e.f & 512) !== 0 || e.edges === null ? de(e, Je) : de(e, ve);
}
var ie = null;
function er(e) {
  ie = e;
}
function Mr(e, t = !1, r) {
  ie = {
    p: ie,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: z,
    l: vi && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function Ar(e) {
  var t = ie, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) ha(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, ie = t.p, hi(e);
}
function hi(e = {}) {
  return fn(e, zs, { value: !0 }), e;
}
function Cr() {
  return !vi || ie !== null && ie.l === null;
}
var y = null;
function Hs(e) {
  y = e;
}
var Vr = 0, Wr = [];
function st(e) {
  var t = y;
  return y = e, Vr += 1, O && e !== null && (Se(!1), Wr.push(Vr)), t;
}
function at(e) {
  Wr[Wr.length - 1] === Vr && (Wr.pop(), Se(!0)), Vr -= 1, y = e;
}
function Js(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function pi(e, t) {
  Js(e, t), t.add(e);
}
function I(e, t, r) {
  Js(e, t), t.set(e, r);
}
function k(e, t, r) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : r;
  throw new TypeError("Private element is not present on this object");
}
function B(e, t, r) {
  return e.set(k(e, t), r), r;
}
function c(e, t) {
  return e.get(k(e, t));
}
function Jl(e, t, r, n) {
  var i = z, s = t.map(Cr() ? _i : Fs);
  if (!K) {
    n(s);
    return;
  }
  var a = e.filter((h) => !h.settled);
  if (a.length > 0) {
    var l = Gl(), o = Gs();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((h) => h.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        l(a[0].run.get_batch());
        try {
          v();
        } catch (h) {
          Ke(h, i);
        }
        Gn();
      }
    }).finally(o);
  } else v();
  function v() {
    if (!e.some((p) => p.failed)) {
      if (r.length === 0) {
        n(s);
        return;
      }
      var h = r.map((p) => /* @__PURE__ */ Ul(p)), u = null;
      gn(() => {
        for (var p of h) if (Yl(p)) {
          g(p);
          return;
        }
        u !== null ? M.revalidate_branch(u) : u = ye(() => {
          try {
            n([...s, ...h]);
          } catch (f) {
            Ke(f, i);
          }
        });
      }, dn);
    }
  }
}
function Gl() {
  var e = z, t = L, r = ie, n = M, i = Y ? y : null;
  if (0) var s;
  return function(l = n) {
    Fe(e), Ee(t), er(r), Y && Hs(i), l !== null && (e.f & 16384) === 0 && xe(l).activate();
  };
}
var Fl = !1;
function Gn(e = !0) {
  Fl = !1, Fe(null), Ee(null), er(null), Y && Hs(null), e && M?.deactivate();
}
var Vl = null;
function Gs() {
  var e = z, t = e.b, r = xe(M);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), xe(r).decrement(e);
  };
}
function xe(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function _i(e) {
  var t = 2 | Ge;
  return z !== null && (z.f |= nr), {
    ctx: ie,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: qs,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: ae,
    wv: 0,
    parent: z,
    ac: null
  };
}
var je = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Ul(e, t, r, n) {
  var i = xr(ae);
  i.f |= fi;
  var s = /* @__PURE__ */ new Set(), a = Vl, l = a && M, o = a && [];
  function v(h = !1) {
    var u = o;
    if (u !== null) {
      o = h ? null : [], h && (l = null);
      for (const p of u) p();
    }
  }
  return qo(() => {
    var h = z, u = Is();
    try {
      var p = e();
      if (p === ae) return;
      var f = Promise.resolve(p), _ = _e?.signal;
      f.then((m) => {
        Gn(), _?.aborted || u.resolve(m);
      }, (m) => {
        Gn(), !(_?.aborted || m === Jn && a === null) && u.reject(m === Jn ? je : m);
      });
    } catch (m) {
      u.reject(m);
    }
    var b = M, d = Gs();
    b.async_deriveds.get(h)?.reject(je), s.add(u), b.async_deriveds.set(h, u);
    const w = (m, $ = void 0) => {
      if (o !== null && $ !== je && (l ?? (l = b), xe(b) !== xe(l))) {
        o.push(() => {
          var D = (h.f & 16384) !== 0 || (b.linked ? b.async_deriveds.get(h) !== u : !xe(b).linked);
          w(m, D ? je : $);
        });
        return;
      }
      if (d(), s.delete(u), $) {
        if (o !== null && l !== null && (s.size > 0 || $ === je) && xe(l) === xe(b) && xe(b).async_deriveds.get(h) === u) {
          l = null, v();
          return;
        } else if ($ === je) return;
      }
      var x = i.equals(m) && !$ && (i.f & 8388608) === 0;
      xe(b).capture(i, $ ?? m, x, !!$), a !== null && (a.switch(b), a.continued.push(() => v(!0)), a = null), n?.($), n = void 0;
    };
    u.promise.then(w, (m) => w(null, m || "unknown"));
  }), Si(() => {
    n?.(je), n = void 0;
    for (const h of s) h.reject(je);
    o !== null && queueMicrotask(() => v(!0));
  }), i;
}
function Yl(e) {
  return (C?.get(e) ?? e).v === ae;
}
// @__NO_SIDE_EFFECTS__
function Ct(e) {
  const t = /* @__PURE__ */ _i(e);
  return K || ya(t), t;
}
// @__NO_SIDE_EFFECTS__
function Fs(e) {
  const t = /* @__PURE__ */ _i(e);
  return t.equals = Bs, t;
}
function Xl(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) he(t[r]);
  }
}
function pn(e) {
  var t = z, r = e.parent;
  if (!Xe && r !== null && e.v !== ae && (r.f & 24576) !== 0)
    return Pl(), Tr(e), e.v;
  Fe(r);
  var n = kr;
  try {
    return Xl(e), Ea(e);
  } finally {
    Fe(t);
  }
}
function br(e) {
  var t = e;
  if (bn(t)) {
    var r = re?.records, n = r?.get(t);
    n !== void 0 && sn(n.deps, n.dv) ? (r.delete(t), Aa(t, n)) : pn(t);
  }
}
function Ur(e) {
  var t = we, r = t.get(e);
  if (r !== void 0 || ge !== null && (e.f & 512) === 0 && (r = Go(e), r !== void 0))
    return r;
  var n = $r, i = re, s = C.get(e), a = s ?? e, l = s === void 0 ? (e.f & Bt) !== 0 : s.assigned, o = i.get_record(e);
  return l && !Ai((o ?? e).deps, a.wv) ? r = a : o !== void 0 && sn(o.deps, o.dv) ? r = o : s === void 0 && !l && e.dv !== null && sn(e.deps, e.dv) ? r = e : (pn(e), r = i.records?.get(e) ?? e), (e.f & 512) !== 0 ? t.set(e, r) : ge !== null && Fo(e, r, n), r;
}
function Zl(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), Pi(t), t.fn !== null && (t.teardown = Mt), Ni(t), Ei(t));
}
function Vs(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && tr(t);
}
var Us, ce = null, St = null, M = null, Dr = null, te = null;
function Fn(e) {
  te = e;
}
function _n(e) {
  var t = te = {
    reverted_values: new Map(te?.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: te
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function Ys(e) {
  for (var t = te; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var C = null, we = null, re = null, Vn = null, Kr = /* @__PURE__ */ new Set(), zt = /* @__PURE__ */ new Set(), mr = !1, yr = null, Yr = null, Xs = 0;
var yt = null, Tn = 0, Ql = 1, Xr = null, Un = /* @__PURE__ */ new WeakMap(), Mn = /* @__PURE__ */ new WeakMap(), pe = /* @__PURE__ */ new WeakMap(), tt = /* @__PURE__ */ new WeakMap(), hr = /* @__PURE__ */ new WeakMap(), nt = /* @__PURE__ */ new WeakMap(), et = /* @__PURE__ */ new WeakMap(), Yt = /* @__PURE__ */ new WeakMap(), Ft = /* @__PURE__ */ new WeakMap(), An = /* @__PURE__ */ new WeakMap(), fr = /* @__PURE__ */ new WeakMap(), A = /* @__PURE__ */ new WeakSet(), lt = class Zs {
  constructor() {
    pi(this, A), q(this, "id", Ql++), q(this, "started", !1), q(this, "linked", !0), q(this, "prev", null), q(this, "next", null), q(this, "async_deriveds", /* @__PURE__ */ new Map()), q(this, "current", /* @__PURE__ */ new Map()), q(this, "previous", /* @__PURE__ */ new Map()), q(this, "records", null), q(this, "folded", []), I(this, Un, /* @__PURE__ */ new Map()), I(this, Mn, /* @__PURE__ */ new Map()), I(this, pe, /* @__PURE__ */ new Map()), I(this, tt, []), I(this, hr, null), I(this, nt, /* @__PURE__ */ new Map()), I(this, et, []), I(this, Yt, /* @__PURE__ */ new Set()), I(this, Ft, /* @__PURE__ */ new Set()), q(this, "is_fork", !1), q(this, "merged", null), q(this, "merge_requests", /* @__PURE__ */ new Set()), I(this, An, !1), I(this, fr, !1), St === null ? ce = St = this : (St.next = this, this.prev = St), St = this;
  }
  is_skipped(t) {
    for (var r = t; r !== null; r = r.parent) if (k(A, this, pr).call(this, r)) return !0;
    return !1;
  }
  is_blocked_by(t, r = null) {
    if (!K) return !1;
    for (var n = t; n !== null && n !== r; n = n.parent)
      if (k(A, this, pr).call(this, n) || (n.f & 16512) === 128 && n.b.is_pending) return !1;
    return n === r;
  }
  is_boundary_ready(t) {
    if (!K) return !0;
    for (var r = t; r !== null; r = r.parent) if ((r.f & 24576) !== 0 || k(A, this, pr).call(this, r)) return !1;
    for (var n = ce; n !== null; n = n.next)
      if (!(n !== this && !c(An, n))) {
        for (const i of c(pe, n).keys()) if (this.is_blocked_by(i, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    c(Yt, this).add(t), c(Ft, this).delete(t);
  }
  unskip_effect(t) {
    (c(Yt, this).delete(t) || !c(Ft, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((r) => c(Yt, r).has(t)))) && this.revalidate_branch(t), c(Ft, this).add(t);
  }
  unskip_new_effect(t) {
    c(Ft, this).add(t);
  }
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var n = r.f;
      (n & 24576) === 0 && !k(A, this, pr).call(this, r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, ve), this.revalidate_branch(r));
    }
  }
  capture(t, r, n, i = !1, s = null) {
    var a = this.previous.get(t), l = oo(this, t);
    a === void 0 && (a = l?.previous.get(t), a === void 0 && (t.v !== ae || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Lt) !== 0,
      assigned: (t.f & Bt) !== 0
    }), a !== void 0 && this.previous.set(t, a)), Xe ? Ys(t) : a !== void 0 && (te?.reverted_values.set(t, a), te?.derived_cache.clear());
    var o = {
      v: r,
      wv: n ? t.wv : Mi(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & fi) !== 0
    };
    this.current.set(t, o), Hr && (Pt ?? (Pt = /* @__PURE__ */ new Set())).add(t), C?.set(t, o), n && wn(), we?.delete(t), !this.is_fork && l !== null && l.previous.set(t, o), !this.is_fork && !n && l === null && co(t, o), n || (yt = null, Tn = 0, this.mark(t, Ge, s), yt = null, ss && kr.size > 0 && vo === 0 && ho());
  }
  deactivate() {
    M = Dr = C = we = re = null;
  }
  flush() {
    var t = _n(this.previous);
    try {
      if (k(A, this, Yi).call(this), Kr.size > 0) for (const r of Kr)
        Kr.delete(r), r.linked && !c(fr, r) && k(A, r, Yi).call(r);
    } finally {
      Xs = 0, Vn = null, yr = null, Yr = null, te = t.parent, this.deactivate();
    }
  }
  discard() {
    k(A, this, ta).call(this, c(Mn, this));
    for (const t of this.async_deriveds.values()) t.reject(je);
    k(A, this, Qr).call(this), c(hr, this)?.resolve();
  }
  commit_writes() {
    K && (B(An, this, !0), k(A, this, io).call(this), this.linked && this.prev !== null && k(A, this, so).call(this));
  }
  increment(t) {
    if (K) {
      var r = c(pe, this).get(t) ?? 0;
      c(pe, this).set(t, r + 1);
    }
  }
  decrement(t) {
    K && (c(tt, this).push(t), !c(fr, this) && (B(fr, this, !0), wt(() => {
      B(fr, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    c(Un, this).set(t, _t?.size ? _t : null);
  }
  ondiscard(t) {
    c(Mn, this).set(t, _t?.size ? _t : null);
  }
  settled() {
    return (c(hr, this) ?? B(hr, this, Is())).promise;
  }
  static ensure() {
    if (M === null) {
      const t = M = new Zs();
      Dr === null && !mr && wt(() => {
        t.started || t.flush();
      });
    }
    return M;
  }
  activate() {
    if (M = this, re = this, Xr !== this.id && (Xr = null), !K) {
      C = we = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      C = we = null;
      return;
    }
    C = new Map(this.current), we = /* @__PURE__ */ new Map();
    for (let t = ce; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && k(A, t, ea).call(t, this)) this.folded.push(t);
        else for (const [r, n] of t.previous) !C.has(r) && ((r.f & 2) !== 0 || !r.equals(n.v)) && C.set(r, n);
  }
  get_record(t) {
    for (var r = this.records?.get(t), n = this.folded.length; r === void 0 && n--; ) r = this.folded[n].records?.get(t);
    return r;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null) {
      var s = Cr(), a = i.length;
      if (Tn += a, Tn > 1e5 && yt === null && (yt = /* @__PURE__ */ new Set()), yt !== null) {
        if (yt.has(t)) return;
        yt.add(t);
      }
      for (var l = 0; l < a; l++) {
        var o = i[l], v = o.f;
        if (!(!s && o === z)) {
          var h = (v & Ge) === 0;
          if (ss && (v & 131072) !== 0)
            this.is_fork || (h && de(o, r), kr.add(o));
          else if ((v & 2) !== 0) {
            h && de(o, r);
            var u = o;
            we?.delete(u), this.mark(u, ve, n);
          } else if (h) {
            var p = o;
            (v & 16) !== 0 && Qe !== null && (de(p, r), Qe.add(p)), n !== null ? (de(p, r), n.push(p)) : this.schedule(p, r);
          }
        }
      }
    }
  }
  schedule(t, r) {
    if (Vn = t, re !== null && re !== this && t !== L) {
      k(A, this, Zr).call(this, t, (t.f & 2097152) !== 0 ? r : ve);
      return;
    }
    if (Dr !== this && L === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        k(A, this, Zr).call(this, t, ve);
        return;
      }
      r = ve;
    }
    k(A, this, ra).call(this, t, r);
  }
};
Us = lt;
function Ui() {
  if (!K) return !1;
  if (this.is_fork) return !0;
  for (const e of c(pe, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function pr(e) {
  return c(Yt, this).has(e) || (e.f & 33554432) !== 0 && !c(Ft, this).has(e);
}
function eo() {
  var e = [];
  for (const i of c(et, this))
    if (!((i.f & 16384) !== 0 || (i.f & 6144) === 0)) {
      for (var t = i, r = !1; t.parent !== null; ) {
        t = t.parent;
        var n = t.f;
        if ((n & 96) !== 0) {
          if ((n & 1024) === 0) {
            r = !0;
            break;
          }
          t.f ^= Je;
        }
      }
      r || e.push(t);
    }
  return B(et, this, []), e;
}
function Yi() {
  for (var e = this; e !== null; ) e = k(A, e, to).call(e);
}
function to() {
  if (M = Dr = this, c(tt, this).length > 0) {
    for (const f of c(tt, this)) {
      var e = c(pe, this).get(f) ?? 0;
      e <= 1 ? c(pe, this).delete(f) : c(pe, this).set(f, e - 1);
    }
    c(tt, this).length = 0;
  }
  if (te?.derived_cache.clear(), K && this.started && Xr !== this.id && k(A, this, Qs).call(this, this.current.keys()), this.started = !0, Xr = this.id, c(nt, this).size > 0) {
    for (const [f, _] of c(nt, this)) k(A, this, ra).call(this, f, _);
    c(nt, this).clear();
  }
  this.activate();
  for (var t = yr = [], r = [], n = Yr = []; c(et, this).length > 0; ) {
    Xs++ > 1e3 && (k(A, this, Qr).call(this), ao());
    for (const f of k(A, this, eo).call(this)) try {
      k(A, this, ro).call(this, f, t, r);
    } catch (_) {
      throw Yn(f, !0), k(A, this, Ui).call(this) || this.discard(), _;
    }
    if (c(et, this).length > 0) {
      for (const f of r) c(et, this).push(f);
      for (const f of t) c(et, this).push(f);
      r.length = 0, t.length = 0;
    }
  }
  if (M = null, n.length > 0) {
    var i = Us.ensure();
    for (const f of n) (f.f & 1024) === 0 && i.schedule(f, ve);
  }
  if (yr = null, Yr = null, this.merge_requests.size > 0) {
    const f = Array.from(this.merge_requests, xe).filter((_) => _ !== this && _.linked && !_.is_fork).sort((_, b) => _.id - b.id);
    if (this.merge_requests.clear(), f.length > 0) {
      k(A, this, Jt).call(this, r), k(A, this, Jt).call(this, t);
      for (var s = this, a = f.length; a--; ) {
        var l = f[a];
        l !== s && (k(A, l, Xi).call(l, s), s = l);
      }
      return s;
    }
  }
  if (k(A, this, Ui).call(this)) {
    k(A, this, Jt).call(this, r), k(A, this, Jt).call(this, t);
    for (const f of c(Yt, this)) Yn(f);
    return n.length > 0 ? M : null;
  }
  const o = k(A, this, no).call(this);
  if (o)
    return k(A, this, Jt).call(this, r), k(A, this, Jt).call(this, t), k(A, o, Xi).call(o, this), o;
  if (K && zt.size > 0)
    for (const f of zt) f.is_ready(this) && (f.reveal(), f.queue_effects(t));
  k(A, this, na).call(this, !0), k(A, this, ta).call(this, c(Un, this));
  var v = Hr, h = Pt;
  try {
    Hr = !0;
    var u = Qi(r);
    Y && Zi !== null && Zi(), Qi(t, u);
  } finally {
    Hr = v, Pt = h;
  }
  c(hr, this)?.resolve();
  var p = M;
  if (c(pe, this).size === 0 && (c(et, this).length === 0 || p !== null) && k(A, this, Qr).call(this), K && this.commit_writes(), p !== null && te !== null)
    for (const [f, _] of te.reverted_values) p.previous.get(f)?.wv !== _.wv && te.reverted_values.delete(f);
  return p;
}
function Qs(e) {
  if (K) {
    var t = new Set(e), r = /* @__PURE__ */ new Set();
    for (const a of t) {
      var n = a.reactions;
      if (n !== null)
        for (const l of n) {
          var i = l.f;
          if ((i & 2) !== 0) {
            (i & 1024) !== 0 && de(l, ve), t.add(l);
            continue;
          }
          var s = l;
          r.has(s) || (r.add(s), (i & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, ve));
        }
    }
  }
}
function ro(e, t, r) {
  e.f ^= Je;
  for (var n = e.first; n !== null; ) {
    var i = n.f, s = (i & 96) !== 0;
    if (!(s && (i & 1024) !== 0 || (i & 139264) !== 0 || k(A, this, pr).call(this, n)) && n.fn !== null) {
      s ? n.f ^= Je : (i & 4) !== 0 ? t.push(n) : K && (i & 16777224) !== 0 ? r.push(n) : bn(n) && tr(n);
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
function no() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && k(A, this, ea).call(this, e)) return e;
  return null;
}
function ea(e) {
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
    (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(n, i), e.records?.delete(n), an(n, t);
  }
  if (e.async_deriveds.clear(), c(pe, e).size > 0) {
    for (const [n, i] of c(pe, e)) c(pe, this).set(n, (c(pe, this).get(n) ?? 0) + i);
    c(pe, e).clear();
  }
  if (c(tt, e).length > 0) {
    for (const n of c(tt, e)) c(tt, this).push(n);
    c(tt, e).length = 0;
  }
  if (c(nt, e).size > 0) {
    for (const [n, i] of c(nt, e)) k(A, this, Zr).call(this, n, i);
    c(nt, e).clear();
  }
  const r = () => e.discard();
  this.oncommit(r), this.ondiscard(r), e.merged = this, k(A, e, Qr).call(e);
}
function Zr(e, t) {
  (t === 2048 || c(nt, this).get(e) !== 2048) && c(nt, this).set(e, t);
}
function Jt(e) {
  for (var t = 0; t < e.length; t += 1) {
    var r = e[t], n = r.f & (Ge | ve);
    n !== 0 && (k(A, this, Zr).call(this, r, r.dv === null ? ve : n), de(r, Je));
  }
}
function io() {
  if (K) {
    for (let i = ce; i !== null; i = i.next)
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
          n && e ? i.discard() : t.length > 0 && (k(A, i, Qs).call(i, t), Kr.add(i));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function ta(e) {
  yn(() => {
    for (const [r, n] of e) {
      if (n === null) {
        r(this);
        continue;
      }
      var t = _n();
      for (const [i, s] of n) t.reverted_values.has(i) && t.reverted_values.set(i, s);
      try {
        r(this);
      } finally {
        te = t.parent;
      }
    }
  }), e.clear();
}
function ra(e, t) {
  (e.f & 2048) === 0 && de(e, t), c(et, this).push(e);
}
function na(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [n, i] of t) {
      if ((n.f & 16386) === 0) {
        var r = (n.f & 4194304) !== 0 && Xn(i) && !Xn(n);
        if (e && !r && (Aa(n, i), (n.f & 4194304) !== 0))
          for (let s = ce; s !== null; s = s.next) s !== this && !s.records?.has(n) && s.async_deriveds.get(n)?.reject(je);
        Qo(n);
      }
      an(n, i);
    }
  }
}
function so() {
  if (K) {
    var e = this.prev, t = ce;
    e.next = this.next, this.next === null ? St = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = ce = this, this.id = t.id - 1;
  }
}
function Qr() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? ce = t : e.next = t, t === null ? St = e : t.prev = e, this.linked = !1, k(A, this, na).call(this);
  }
}
var Zi = null;
function gi(e) {
  var t = mr, r = re !== M ? re : null;
  mr = !0;
  try {
    var n;
    for (e && (gi(), n = e()); ; ) {
      if (Kl(), M === null) return n;
      M.flush();
    }
  } finally {
    mr = t, re = r;
  }
}
function ao() {
  if (0) {
    var e;
    for (const r of M.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    zl();
  } catch (r) {
    Ke(r, Vn);
  }
}
var Hr = !1, Pt = null, Qe = null, _t = null;
function lo(e) {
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
    if ((i.f & 24576) === 0 && !M?.is_skipped(i) && !lo(i) && bn(i)) {
      Qe = /* @__PURE__ */ new Set();
      var s = Sr;
      if (tr(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && _a(i), Qe?.size > 0) {
        var a = te;
        t !== null && _n(t);
        var l = _t;
        _t = new Map(t);
        try {
          for (const v of Qe) {
            if ((v.f & 24576) !== 0 || M?.is_skipped(v)) continue;
            const h = [v];
            let u = v.parent;
            for (; u !== null; )
              Qe.has(u) && (Qe.delete(u), h.push(u)), u = u.parent;
            for (let p = h.length - 1; p >= 0; p--) {
              const f = h[p];
              (f.f & 24576) !== 0 || M?.is_skipped(f) || tr(f);
            }
          }
        } finally {
          _t = l, Qe?.clear(), te = a;
        }
      }
      if (Sr !== s && M !== null && Pt !== null) for (const v of Pt) {
        var o = M.current.get(v);
        o !== void 0 && o.wv > s && (t ?? (t = /* @__PURE__ */ new Map())).set(v, o);
      }
    }
    Pt?.clear();
  }
  return Qe = null, t;
}
function oo(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function co(e, t) {
  wn(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Lt : e.f & ~Lt, (e.f & 2) !== 0 && (e.f |= Bt, Tr(e));
}
function uo(e) {
  var t = C, r = we, n = re;
  C = we = re = null;
  try {
    e();
  } finally {
    C = t, we = r, re = n;
  }
}
function Yn(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    de(e, Je);
    for (var r = e.first; r !== null; )
      Yn(r, t), r = r.next;
  }
}
function es(e, t) {
  return e.label = t, fo(e.v, t), e;
}
function fo(e, t) {
  var r;
  try {
    r = e?.[Tl];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var kr = /* @__PURE__ */ new Set();
var vo = 0;
function xr(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: qs,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function Q(e, t) {
  const r = xr(e, t);
  return ya(r), r;
}
// @__NO_SIDE_EFFECTS__
function mi(e, t = !1, r = !0) {
  const n = xr(e);
  if (t || (n.equals = Bs), vi && r && ie !== null && ie.l !== null) {
    var i;
    ((i = ie.l).s ?? (i.s = [])).push(n);
  }
  return n;
}
function Jr(e) {
  L !== null && (!Pe || (L.f & 131072) !== 0) && Cr() && (L.f & 4325394) !== 0 && (Re === null || !Re.has(e)) && Wl();
}
function P(e, t, r = !1) {
  return Jr(e), vt(e, t, r);
}
function vt(e, t, r = !1) {
  let n = r ? ht(t) : t;
  return en(e, n, Yr);
}
function en(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = C?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = lt.ensure();
    (e.f & 67110914) === 2050 && pn(e), s.capture(e, t, n, !1, r), Cr() && z !== null && (z.f & 1024) !== 0 && (z.f & 96) === 0 && (ke === null ? Ho([e]) : ke.push(e));
  } else Xe && Ys(e);
  return t;
}
function ho() {
  uo(po);
}
function po() {
  for (const e of kr) {
    (e.f & 1024) !== 0 && de(e, ve);
    let t;
    try {
      t = bn(e);
    } catch {
      t = !0;
    }
    t && tr(e);
  }
  kr.clear();
}
function ts(e) {
  vt(e, e.v + 1);
}
var _o = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function Cn(e) {
  return (C?.get(e) ?? e).v;
}
function rs(e) {
  return ((Xe && e.wv <= mn ? te?.reverted_values.get(e) : void 0) ?? C?.get(e) ?? e).v;
}
function ht(e) {
  if (typeof e != "object" || e === null || jr in e || zs in e) return e;
  const t = Rs(e);
  if (t !== wl && t !== bl) return e;
  var r = /* @__PURE__ */ new Map(), n = Os(e), i = /* @__PURE__ */ Q(0), s = null, a = Ot, l = (p) => {
    if (Ot === a) return p();
    var f = L, _ = Ot;
    Ee(null), os(a);
    var b = p();
    return Ee(f), os(_), b;
  };
  n && r.set("length", /* @__PURE__ */ Q(e.length, s));
  var o = "";
  let v = !1;
  function h(p) {
    if (!v) {
      v = !0, o = p, es(i, `${o} version`);
      for (const [f, _] of r) es(_, go(o, f));
      v = !1;
    }
  }
  var u = (p, f) => l(() => {
    var _ = f?.writable ? f.value : ae, b = /* @__PURE__ */ Q(_, s);
    try {
      b.v = ht(_);
    } catch {
    }
    return b;
  });
  return new Proxy(e, {
    defineProperty(p, f, _) {
      (!("value" in _) || _.configurable === !1 || _.enumerable === !1 || _.writable === !1) && jl(), Jr(i);
      var b = r.get(f);
      return b === void 0 ? l(() => {
        var d = /* @__PURE__ */ Q(_.value, s);
        return r.set(f, d), d;
      }) : vt(b, _.value, !0), !0;
    },
    deleteProperty(p, f) {
      Jr(i);
      var _ = r.get(f);
      return _ === void 0 && f in p && (_ = u(f, xt(p, f)), r.set(f, _)), _ !== void 0 && (vt(_, ae), ts(i)), !0;
    },
    get(p, f, _) {
      if (f === jr) return e;
      var b = r.get(f), d = f in p;
      if (b === void 0 && (!d || xt(p, f)?.writable) && (b = l(() => {
        var m = ht(d ? p[f] : ae), $ = /* @__PURE__ */ Q(m, s);
        return $;
      }), r.set(f, b)), b !== void 0) {
        var w = g(b);
        return w === ae ? void 0 : w;
      }
      return Reflect.get(p, f, _);
    },
    getOwnPropertyDescriptor(p, f) {
      this.has?.(p, f);
      var _ = Reflect.getOwnPropertyDescriptor(p, f), b = r.get(f);
      if (b !== void 0) {
        var d = g(b);
        if (d === ae) return;
        if (_ && "value" in _) _.value = d;
        else return {
          enumerable: !0,
          configurable: !0,
          value: d,
          writable: !0
        };
      }
      return _;
    },
    has(p, f) {
      if (f === jr) return !0;
      var _ = r.get(f), b = _ === void 0 && Reflect.has(p, f);
      return _ !== void 0 || (z !== null || L !== null) && (!b || xt(p, f)?.writable) ? (_ === void 0 && (_ = l(() => {
        var d = b ? ht(p[f]) : ae, w = /* @__PURE__ */ Q(d, s);
        return w;
      }), r.set(f, _)), g(_) !== ae) : b;
    },
    set(p, f, _, b) {
      Jr(i);
      var d = r.get(f), w = f in p;
      if (n && f === "length") for (var m = _; m < Cn(d); m += 1) {
        var $ = r.get(m + "");
        $ === void 0 && m in p && ($ = u(m + "", xt(p, m)), r.set(m + "", $)), $ !== void 0 && vt($, ae);
      }
      var x = xt(p, f);
      if (d === void 0)
        (!w || x?.writable) && (d = u(f, x), vt(d, ht(_)), r.set(f, d));
      else {
        w = Cn(d) !== ae;
        var D = l(() => ht(_));
        vt(d, D);
      }
      if (x?.set && x.set.call(b, _), !w) {
        if (n && typeof f == "string") {
          var G = r.get("length"), j = Number(f);
          Number.isInteger(j) && j >= Cn(G) && vt(G, j + 1);
        }
        ts(i);
      }
      return !0;
    },
    ownKeys(p) {
      g(i);
      var f = Reflect.ownKeys(p).filter((d) => {
        var w = r.get(d);
        return w === void 0 || rs(w) !== ae;
      });
      for (var [_, b] of r) rs(b) !== ae && !(_ in p) && f.push(_);
      return f;
    },
    setPrototypeOf() {
      Bl();
    }
  });
}
function go(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : _o.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var ns, mo;
var ia = Ds, sa = Ds;
function wo() {
  if (ns === void 0) {
    ns = window, mo = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    ia = xt(t, "firstChild").get, sa = xt(t, "nextSibling").get, Fi(e) && (e[Hn] = void 0, e[Kn] = null, e[Ml] = void 0, e.__e = void 0), Fi(r) && (r[Br] = void 0);
  }
}
function tn() {
  return y ? y.createText("") : document.createTextNode("");
}
function qt() {
  return y ? y.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function it(e) {
  return y ? y.getFirstChild(e) : ia.call(e);
}
// @__NO_SIDE_EFFECTS__
function Ve(e) {
  return y ? y.getNextSibling(e) : sa.call(e);
}
function T(e, t) {
  if (!O) return /* @__PURE__ */ it(e);
  var r = /* @__PURE__ */ it(W);
  if (r === null) r = Ie(W, tn());
  else if (t && Ue(r) !== 3) {
    var n = tn();
    return Wt(r, n), me(n), n;
  }
  return t && bi(r), me(r), r;
}
function Pr(e, t = !1) {
  if (!O) {
    var r = /* @__PURE__ */ it(e);
    return yo(r) && Dt(r) === "" ? /* @__PURE__ */ Ve(r) : r;
  }
  if (t) {
    if (Ue(W) !== 3) {
      var n = tn();
      return W && Wt(W, n), me(n), n;
    }
    bi(W);
  }
  return W;
}
function pt(e, t = !1) {
  if (!O) return /* @__PURE__ */ it(e);
  var r = T(e, t);
  return E(e), r;
}
function S(e, t = 1, r = !1) {
  let n = O ? W : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ Ve(n);
  if (!O) return n;
  if (r) {
    if (Ue(n) !== 3) {
      var s = tn();
      return n === null ? i && ko(i, s) : Wt(n, s), me(s), s;
    }
    bi(n);
  }
  return me(n), n;
}
function wi(e) {
  if (y) {
    for (var t = y.getFirstChild(e); t !== null; ) {
      var r = y.getNextSibling(t);
      y.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function aa() {
  return !K && _t === null ? !1 : (z.f & ui) !== 0;
}
function la(e, t, r) {
  return y ? y.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function jt() {
  return y ? y.createFragment() : document.createDocumentFragment();
}
function bo(e = "") {
  return y ? y.createComment(e) : document.createComment(e);
}
function oa(e, t, r = "") {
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
function bi(e) {
  if (y || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Ue(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function yo(e) {
  return y ? !!e && Ue(e) === 8 : e instanceof Comment;
}
function Ue(e) {
  if (e != null) {
    if (y) {
      const t = y.getNodeType(e);
      return Cl[t];
    }
    return e.nodeType;
  }
}
function yi(e) {
  return y ? "" : e.nodeName;
}
function ca(e) {
  return y ? y.getLastChild(e) : e.lastChild;
}
function ua(e) {
  return y ? y.getParent(e) : e.parentNode;
}
function Ie(e, t) {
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
function ko(e, t) {
  if (y) {
    var r = y.getParent(e), n = y.getNextSibling(e);
    y.insert(r, t, n);
    return;
  }
  e.after(t);
}
function ki(e) {
  if (y) {
    y.remove(e);
    return;
  }
  e.remove();
}
function xo(e, t) {
  return y ? (y.remove(t), t) : e.removeChild(t);
}
function So(e, t) {
  if (y) {
    y.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Dt(e) {
  return y ? y.getText(e) : e.nodeValue;
}
function fa(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function $o(e, t) {
  if (y) {
    fa(y, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function Eo(e, t) {
  if (y) {
    fa(y, e, "checked", t);
    return;
  }
  e.checked = t;
}
function xi(e, t) {
  return y ? y.getAttribute(e, t) : e.getAttribute(t);
}
function da(e, t) {
  if (y) {
    y.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function is(e, t) {
  return y ? y.hasAttribute(e, t) : e.hasAttribute(t);
}
function To(e, t) {
  y && Ws("innerHTML"), e.innerHTML = t;
}
function Mo(e, t) {
  return y && Ws("importNode"), document.importNode(e, t);
}
function va(e, t, r, n) {
  if (y) {
    y.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function Ao(e, t, r, n) {
  if (y) {
    y.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function Co(e, t, r) {
  e.classList.toggle(t, r);
}
function Po(e) {
  var t = z;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Ke(e, t);
}
function Ke(e, t) {
  if (e === mt) throw e;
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
function No(e) {
  z === null && (L === null && Ll(e), Il()), Xe && Rl(e);
}
function Oo(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Ye(e, t) {
  var r = z;
  r !== null && (r.f & 8192) !== 0 && (e |= ci);
  var n = {
    ctx: ie,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Ge | 512,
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
    yr !== null ? yr.push(n) : lt.ensure().schedule(n, Ge);
  else if (t !== null) {
    try {
      tr(n);
    } catch (a) {
      throw he(n), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= dn));
  }
  if (i !== null && (i.parent = r, r !== null && Oo(i, r), L !== null && (L.f & 2) !== 0 && (e & 64) === 0)) {
    var s = L;
    (s.effects ?? (s.effects = [])).push(i);
  }
  return n;
}
function Ro() {
  return L !== null && !Pe;
}
function Si(e) {
  const t = Ye(8, null);
  return de(t, Je), t.teardown = e, t;
}
function gt(e) {
  No("$effect");
  var t = z.f;
  if (!L && (t & 32) !== 0 && ie !== null && !ie.i) {
    var r = ie;
    (r.e ?? (r.e = [])).push(e);
  } else return ha(e);
}
function ha(e) {
  return Ye(4 | Sl, e);
}
var ss = !1;
function Io(e) {
  lt.ensure();
  const t = Ye(64 | nr, e);
  return () => {
    he(t);
  };
}
function Lo(e) {
  lt.ensure();
  const t = Ye(64 | nr, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? ir(t, () => {
      he(t), n(void 0);
    }) : (he(t), n(void 0));
  });
}
function zo(e) {
  return Ye(4, e);
}
function qo(e) {
  return Ye(fi | nr, e);
}
function $i(e, t = 0) {
  return Ye(8 | t, e);
}
function Be(e, t = [], r = [], n = []) {
  Jl(n, t, r, (i) => {
    Ye(8, () => {
      e(...i.map(g));
    });
  });
}
function gn(e, t = 0) {
  var r = Ye(16 | t, e);
  return r;
}
function ye(e) {
  return Ye(32 | nr, e);
}
function pa(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Xe, n = mn, i = te, s = L;
    ls(!0), Ee(null);
    try {
      t.call(null);
    } catch (a) {
      Ke(a, e.parent);
    } finally {
      ls(r, n), Fn(i), Ee(s);
    }
  }
}
function Ei(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    Pi(r);
    var n = r.next;
    (r.f & 64) !== 0 ? r.parent = null : he(r, t), r = n;
  }
}
function jo(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 32) === 0 && he(t), t = r;
  }
}
function he(e, t = !0) {
  var r = !1, n = Y ? st(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (Bo(e.nodes.start, e.nodes.end), r = !0), e.f |= Dn, Ei(e, t && !r), Ni(e);
    var i = e.nodes && e.nodes.t;
    if (i !== null) for (const a of i) a.stop();
    pa(e);
  } finally {
    Y && at(n);
  }
  e.f ^= Dn, e.f |= Ls;
  var s = e.parent;
  s !== null && s.first !== null && _a(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Bo(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Ve(e);
    ki(e), e = r;
  }
}
function _a(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function ir(e, t, r = !0) {
  var n = [];
  e.f |= 256, ga(e, n, !0);
  var i = () => {
    r && he(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var a = te, l = () => {
      if (!--s) {
        var v = te;
        try {
          a && (a.derived_cache.clear(), Fn(a)), i();
        } finally {
          a && Fn(v);
        }
      }
    };
    for (var o of n) o.out(l);
  } else i();
}
function ga(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= ci;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const l of n) (l.is_global || r) && t.push(l);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 64) === 0) {
        var a = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        ga(i, t, a ? r : !1);
      }
      i = s;
    }
  }
}
function rn(e) {
  e.f &= -257, ma(e, !0);
}
function ma(e, t) {
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= ci;
    var r = K && (e.f & 128) !== 0 && e.b?.is_pending;
    ((e.f & 1024) === 0 || r) && lt.ensure().schedule(e, ve);
    for (var n = e.first; n !== null; ) {
      var i = n.next, s = (n.f & 65536) !== 0 || (n.f & 32) !== 0;
      ma(n, s ? t : !1), n = i;
    }
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const l of a) (l.is_global || t) && l.in();
  }
}
function Ti(e, t) {
  if (e.nodes) {
    var r = Y ? st(e.r) : null;
    try {
      for (var n = e.nodes.start, i = e.nodes.end; n !== null; ) {
        var s = n === i ? null : /* @__PURE__ */ Ve(n);
        Ie(t, n), n = s;
      }
    } finally {
      Y && at(r);
    }
  }
}
var Wo = null;
function Do(e) {
  O && /* @__PURE__ */ it(e) !== null && wi(e);
}
var as = !1;
function wa() {
  as || (as = !0, va(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const t of e.target.elements) t[gr]?.();
    });
  }, { capture: !0 }));
}
function nn(e) {
  var t = L, r = z;
  Ee(null), Fe(null);
  try {
    return e();
  } finally {
    Ee(t), Fe(r);
  }
}
function Ko(e, t, r, n = r) {
  e.addEventListener(t, () => nn(r));
  const i = e[gr];
  i ? e[gr] = () => {
    i(), n(!0);
  } : e[gr] = () => n(!0), wa();
}
var Xe = !1, mn = 0;
function ls(e, t = Sr) {
  Xe = e, mn = t;
}
var ba = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, L = null, Pe = !1;
function Ee(e) {
  L = e;
}
var z = null;
function Fe(e) {
  z = e;
}
var Re = null;
function ya(e) {
  L !== null && (!K && (L.f & 2097152) !== 0 || (L.f & 2) !== 0) && (Re ?? (Re = /* @__PURE__ */ new Set())).add(e);
}
var ee = null, be = 0, Nt = null, ke = null;
function Ho(e) {
  ke = e;
}
var Sr = 1, Tt = 0, Ot = Tt;
function os(e) {
  Ot = e;
}
var He = 0, ge = null, $r = 0;
function wn() {
  He !== 0 && (ge?.clear(), $r++);
}
function Jo() {
  He = 0, ge = null;
}
function Go(e) {
  if (ge !== null) {
    var t = ge.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Fo(e, t, r) {
  ge !== null && r === $r && ge.set(e, {
    entry: t,
    wv: t.wv
  });
}
function Mi(e = !1) {
  return e || wn(), ++Sr;
}
function ka(e) {
  return C === null ? (br(e), e.wv) : (e.f & 2) !== 0 ? Ur(e).wv : (C.get(e) ?? e).wv;
}
function sn(e, t) {
  if (e !== null) {
    He !== 0 && C !== null && (He += t.length, He > 1e5 && (ge ?? (ge = /* @__PURE__ */ new Map())));
    for (var r = 0; r < t.length; r++) if (ka(e[r]) !== t[r]) return !1;
  }
  return !0;
}
function Ai(e, t, r = null) {
  if (e !== null) for (var n = 0; n < e.length; n++) {
    var i = e[n];
    if ((i.f & 2) === 0) {
      if (ka(i) > t) return !0;
      continue;
    }
    var s = i;
    if (C === null ? br(i) : s = Ur(i), s.wv > t) {
      if (s === i ? (i.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (r === null) r = /* @__PURE__ */ new Set();
      else if (r.has(s)) continue;
      if (Ai(s.deps, t, r)) return !0;
      r.add(s);
    }
  }
  return !1;
}
function xa(e) {
  return (e.f & 4194320) !== 0 && re?.get_record(e) || e;
}
function bn(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Ai(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var r = xa(e), n = r.deps, i = r.dv;
    if (i === null) return !0;
    if (C === null) {
      var s = He !== 0, a = $r;
      if (s && (He += i.length, He > 1e5 && (ge ?? (ge = /* @__PURE__ */ new Map()), (t & 512) === 0 && ge.get(e) === null)))
        return !1;
      for (var l = 0, o = i.length; l < o; l++) {
        var v = n[l];
        if (br(v), v.wv !== i[l]) return !0;
      }
      s && (t & 514) === 2 && a === $r && ge?.set(e, null);
    } else if (!sn(n, i)) return !0;
  }
  return (t & 512) !== 0 && de(e, Je), !1;
}
function Sa(e, t, r) {
  var n = e.reactions;
  if (n !== null && !(!K && Re !== null && Re.has(e)))
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if ((s.f & 2) !== 0) {
        var a = s;
        if (r ?? (r = /* @__PURE__ */ new Set()), r.has(a)) continue;
        r.add(a), Sa(a, t, r);
      } else t === s && M.schedule(t, r === void 0 ? Ge : ve);
    }
}
var _e = null, Le = !1;
function bt(e) {
  Le && e && nn(() => e.abort(Jn));
}
function an(e, t, r = !1) {
  if (!(!Le || !t?.ac)) {
    for (var n = ce; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === re || Ci(M, n)))) return;
    bt(t.ac), t.ac = null;
  }
}
function Vo(e, t) {
  var r = M, n = (t & 2) !== 0;
  if (!(n && Xe)) {
    var i = r === null || !r.is_fork;
    an(e, re?.records?.get(e), !0), (n ? C === null || i && Xn(e) : i) && bt(e.ac);
    for (var s = ce; s !== null; s = s.next) Ci(r, s) && an(e, s.records?.get(e), !0);
  }
}
function $a(e) {
  bt(e.ac), e.ac = _e;
}
function Xn({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function Ci(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (C === null || t.previous.size === 0 || e.folded.includes(t));
}
function Pi(e) {
  if (!Le || (e.f & 134217728) === 0) return !1;
  e.f ^= $l, bt(e.ac), e.ac = null;
  for (var t = ce; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (bt(r.ac), r.ac = null);
  }
  return !0;
}
function Uo(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : re !== null && re === M;
}
function Ea(e) {
  const t = M;
  var r = ee, n = be, i = Nt, s = ke, a = L, l = Re, o = ie, v = Pe, h = Ot, u = e.f;
  ee = null, be = 0, Nt = null, ke = null, L = (u & 96) === 0 ? e : null, Re = null, er(e.ctx), Pe = !1, Ot = ++Tt;
  var p = _e;
  _e = null, Le && (u & 134217728) !== 0 && Vo(e, u);
  try {
    e.f |= Vi;
    var f = e.fn, _ = f();
    if (e.f |= ui, cs(e, u, _, !1), Cr() && ke !== null && !Pe && (ee !== null || be > 0) && (e.f & 6146) === 0) for (var b = 0; b < ke.length; b++) Sa(ke[b], e);
    if (a !== null && a !== e) {
      if (Tt++, a.deps !== null) for (let m = 0; m < n; m += 1) a.deps[m].rv = Tt;
      if (r !== null) for (const m of r) m.rv = Tt;
      ke !== null && (s === null ? s = ke : s.push(...ke));
    }
    return _;
  } catch (m) {
    var d = m;
    try {
      d = Po(m);
    } finally {
      cs(e, u, d, d === m);
    }
    return d;
  } finally {
    var w = _e?.signal;
    Le && t !== null && w !== void 0 && w.addEventListener("abort", () => {
      if (M !== null) {
        const m = xe(t);
        m !== M && m.linked && !m.is_fork && M.merge_requests.add(m);
      }
    }), e.f ^= Vi, ee = r, be = n, Nt = i, ke = s, L = a, Re = l, er(o), Pe = v, Ot = h, _e = p;
  }
}
function cs(e, t, r, n) {
  var i = e.deps, s = be + (ee === null ? 0 : ee.length), a = e.dv;
  if ((e.f & 16384) !== 0) {
    bt(_e);
    return;
  }
  if (Le && _e !== null && (e.f & 134217728) === 0 && (bt(_e), _e = null), (t & 2) !== 0 && Xe) {
    for (var l = 0, o = 0; o < s; o++) {
      var v = o < be ? i[o] : ee[o - be];
      l = Math.max(l, Ra(v));
    }
    ba = {
      v: r,
      wv: l,
      e: n,
      assigned: (t & Bt) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && C === null && ce !== null && ce.next !== null && Ma(e, t), ee === null && C === null && a !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var h = 0; h < s; h++) a[h] = i[h].wv;
    a.length !== s && (a.length = s), (t & 2) !== 0 && Ta(e, r, n), Le && (e.ac || _e) && $a(e);
    return;
  }
  Yo(e, t, s, r, n);
}
function Ta(e, t, r) {
  var n = e.f & ~Bt;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Mi(!0), n = r ? n | Lt : n & ~Lt), e.f = n, Tr(e);
}
function Yo(e, t, r, n, i) {
  var s = Uo(t);
  if (C !== null && (t & 2) !== 0) {
    var a = C.get(e);
    a !== void 0 && a.wv !== e.wv && (s = !0);
  }
  var l = e.deps, o = l;
  (ee !== null || be !== l?.length) && (o = be === 0 ? ee : l.slice(0, be).concat(ee ?? []));
  for (var v = !s && C === null && e.dv !== null ? e.dv : [], h = 0; h < r; h++) {
    var u = o[h];
    v[h] = Xo(u), C !== null && (t & 2) !== 0 && (v[h] !== u.wv || (u.f & 1026) === 2) && (s = !0);
  }
  v.length !== r && (v.length = r), !s && C !== null && (t & 2) !== 0 && Ma(e, t);
  var p = s || Ca(e), f = Ro() && (e.f & 512) !== 0, _ = e.edges;
  if (s && _ !== null) {
    if (ee !== null) {
      e.edges = _ = _.slice();
      for (u of ee) if (!rr.call(_, u)) {
        var b;
        _.push(u), f && ((b = u).reactions ?? (b.reactions = [])).push(e);
      }
    }
  } else if (!p && _ === l) {
    if (_ !== null) for (h = be; h < _.length; h++) ln(e, _[h]);
    if (f && ee !== null) {
      var d;
      for (u of ee) ((d = u).reactions ?? (d.reactions = [])).push(e);
    }
    e.edges = o;
  } else {
    var w = new Set(o);
    if (p) for (var m = ce; m !== null; m = m.next) for (u of m.records?.get(e)?.deps ?? []) w.add(u);
    var $ = p ? Array.from(w) : o;
    for (u of _ ?? []) w.delete(u) || ln(e, u);
    if (f) {
      var x;
      for (u of w) ((x = u).reactions ?? (x.reactions = [])).push(e);
    }
    e.edges = $;
  }
  if (s) {
    var D = re;
    (D.records ?? (D.records = /* @__PURE__ */ new Map())).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: v,
      v: n,
      e: i,
      wv: Zo(e, D, n, i),
      ac: _e
    } : {
      deps: o,
      dv: v,
      ac: _e
    });
  } else
    e.deps = o, e.dv = v, Le && (e.ac || _e) && $a(e), (t & 2) !== 0 && (Ta(e, n, i), re?.records?.delete(e));
}
function Ma(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = Le ? e.ac : null, s = i !== null && M !== null && M.is_fork && !i.signal.aborted, a = ce; a !== null; a = a.next) if (a !== re && !a.records?.has(e) && (i === null || s || Ci(M, a))) {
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
function Xo(e) {
  if (C === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var t = we.get(e);
    return t !== void 0 ? t.wv : Nt?.get(e) ?? -1;
  }
  return (C.get(e) ?? e).wv;
}
function Zo(e, t, r, n) {
  if (!n) {
    var i = t.get_record(e);
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
  return Mi(!0);
}
function Aa(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | Lt : r.f & ~Lt) & ~Bt, Tr(r);
  }
  Le && bt(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function Ca(e) {
  for (var t = ce; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Qo(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Ca(e))) {
    for (var n of t) (r === null || !rr.call(r, n)) && ln(e, n);
    e.edges = r;
  }
}
function Pa(e, t) {
  var r = e.reactions ?? (e.reactions = []);
  rr.call(r, t) || r.push(t);
}
function ln(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = gl.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (ee === null || !rr.call(ee, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, we?.delete(s)), s.v !== ae && Tr(s), Le && Pi(s)) {
      wn(), de(s, Ge), s.dv = null;
      for (var a = ce; a !== null; a = a.next) a.records?.delete(s);
      we?.delete(s);
    }
    Zl(s), Ni(s);
  }
}
function Ni(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) ln(e, t[r]);
}
function tr(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    de(e, Je);
    var r = z;
    z = e;
    var n = Y ? st(e.r) : null;
    if (0)
      var i, s;
    try {
      (t & 16777232) !== 0 ? jo(e) : Ei(e), pa(e);
      var a = Ea(e);
      if (e.teardown = typeof a == "function" ? a : null, e.wv = Sr, 0)
        for (var l of e.edges) ;
    } finally {
      z = r, Y && at(n);
    }
  }
}
async function ec() {
  if (K) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), gi();
}
function g(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  Wo?.add(e);
  var i = null;
  if (L !== null && !Pe && !(z !== null && (z.f & 16384) !== 0) && (Re === null || !Re.has(e))) {
    n = r && (e.f & 512) === 0 && (L.f & 512) !== 0;
    var s = L.deps;
    if ((L.f & 2097152) !== 0)
      e.rv < Tt && (e.rv = Tt, ee === null && s !== null && s[be] === e ? be++ : ee === null ? ee = [e] : ee.push(e));
    else {
      i = L;
      var a = L.edges;
      (a === null || !rr.call(a, e)) && (L.edges = a === null ? [e] : [...a, e]), Pa(e, L);
    }
  }
  if (0) {
    if (!Pe && re === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (tracing_mode_flag && !Pe && tracing_expressions !== null && L !== null && tracing_expressions.reaction === L && !e.trace) {
      if (l)
        var o, v;
    }
  }
  if (Xe) {
    var h = Oa(e);
    if (h !== void 0) {
      if (h.e) throw h.v;
      return h.v;
    }
  }
  var u;
  if (r) {
    var p = e, f = (p.f & ui) === 0;
    if (n && (p.f |= 512), (t & 512) === 0 && !f && He === 0) {
      He = 1;
      try {
        C === null ? br(p) : u = Ur(p);
      } finally {
        Jo();
      }
    } else C === null ? br(p) : u = Ur(p);
    if (u !== void 0 && (p.f & 512) === 0 && L !== null && !Pe && (L.f & 2097152) !== 0) {
      var _ = (Nt ?? (Nt = /* @__PURE__ */ new Map())).get(p);
      Nt.set(p, _ === void 0 || _ === u.wv ? u.wv : -1);
    }
    n && !f && (Vs(p), Na(p));
  } else C !== null && (u = C.get(e));
  if (i !== null && tc(i, e, u === void 0 ? e.wv : u.wv), u !== void 0 && u !== e) {
    if (u.e) throw u.v;
    return u.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function tc(e, t, r) {
  var n = xa(e), i = n.deps;
  n.dv !== null && (i === null || !rr.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function Na(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Pa(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Vs(t), Na(t));
}
function Oa(e) {
  var t = e.wv > mn ? void 0 : te?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (te ?? _n()).derived_cache, i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? C?.get(r), a = s === void 0 ? (r.f & Bt) !== 0 : s.assigned, l = s === void 0 && !a ? r.dv : null, o = r.deps ?? [], v = a || l !== null, h = l?.length ?? o.length;
  s ?? (s = {
    v: r.v,
    wv: r.wv,
    e: (r.f & 8388608) !== 0,
    assigned: (r.f & 67108864) !== 0
  });
  for (var u = 0; v && u < h; u++) {
    var p = Ra(o[u]);
    v = l === null ? p <= s.wv : p === l[u];
  }
  return v ? i = s : (pn(r), i = ba, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function Ra(e) {
  return (Oa(e) ?? C?.get(e) ?? e).wv;
}
function yn(e) {
  var t = Pe;
  try {
    return Pe = !0, e();
  } finally {
    Pe = t;
  }
}
var rc = [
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
], zu = [
  ...rc,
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
], nc = ["touchstart", "touchmove"];
function ic(e) {
  return nc.includes(e);
}
var sc = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], qu = [
  ...sc,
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
], Xt = /* @__PURE__ */ Symbol("events"), Gr = /* @__PURE__ */ Symbol("propagation stopped at"), Ia = /* @__PURE__ */ new Set(), Zn = /* @__PURE__ */ new Set();
function ac(e, t, r, n = {}) {
  var i = y != null;
  function s(...a) {
    if (i) return nn(() => r?.apply(this, a));
    var l = a[0];
    if (n.capture || Qn.call(t, l), n.capture || l[Gr] !== t) return nn(() => r?.call(this, l));
  }
  return va(t, e, s, n), s;
}
function lc(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, a = ac(e, t, r, s);
  y == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Si(() => {
    Ao(t, e, a, s);
  });
}
function N(e, t, r) {
  (t[Xt] ?? (t[Xt] = {}))[e] = r;
}
function sr(e) {
  for (var t = 0; t < e.length; t++) Ia.add(e[t]);
  for (var r of Zn) r(e);
}
var Lr = /* @__PURE__ */ new Map();
function oc(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var a = ic(s);
        for (const v of [e, document]) {
          var l = Lr.get(v);
          l === void 0 && (l = /* @__PURE__ */ new Map(), Lr.set(v, l));
          var o = l.get(s);
          o === void 0 ? (v.addEventListener(s, Qn, { passive: a }), l.set(s, 1)) : l.set(s, o + 1);
        }
      }
    }
  };
  return r(un(Ia)), Zn.add(r), () => {
    for (var n of t) for (const a of [e, document]) {
      var i = Lr.get(a), s = i.get(n);
      --s == 0 ? (a.removeEventListener(n, Qn), i.delete(n), i.size === 0 && Lr.delete(a)) : i.set(n, s);
    }
    Zn.delete(r);
  };
}
var Pn = null, Nn = !1;
function Qn(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[Gr] === t)) {
    r || delete e[Gr];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], a = s[0] || e.target;
    Pn = e, Nn || (Nn = !0, setTimeout(() => {
      Nn = !1, Pn = null;
    }));
    var l = 0, o = Pn === e && e[Xt];
    if (o) {
      var v = s.indexOf(o);
      if (v !== -1 && (t === document || t === window)) {
        e[Xt] = t;
        return;
      }
      var h = s.indexOf(t);
      if (h === -1) return;
      v <= h && (l = v);
    }
    if (a = s[l] || e.target, a !== t) {
      fn(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || n;
        }
      });
      var u = L, p = z;
      Ee(null), Fe(null);
      try {
        for (var f, _ = []; a !== null && a !== t; ) {
          try {
            var b = a[Xt]?.[i];
            b != null && (!a.disabled || e.target === a) && b.call(a, e);
          } catch (d) {
            f ? _.push(d) : f = d;
          }
          if (e.cancelBubble) {
            r || (e[Gr] = t);
            break;
          }
          l++, a = l < s.length ? s[l] : null;
        }
        if (f) {
          for (let d of _) queueMicrotask(() => {
            throw d;
          });
          throw f;
        }
      } finally {
        a = null, e[Xt] = t, delete e.currentTarget, Ee(u), Fe(p);
      }
    }
  }
}
var cc = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function uc(e) {
  return cc?.createHTML(e) ?? e;
}
function fc(e) {
  var t = la("template");
  return To(t, uc(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Qt(e, t) {
  var r = z;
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
    if (O)
      return Qt(W, null), W;
    n === void 0 && (n = fc(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ it(n)));
    var s = Mo(n, !0);
    return r ? Qt(/* @__PURE__ */ it(s), ca(s)) : Qt(s, s), s;
  };
}
function La() {
  if (O)
    return Qt(W, null), W;
  var e = jt(), t = bo(""), r = qt();
  return Ie(e, t), Ie(e, r), Qt(t, r), e;
}
function V(e, t) {
  if (O) {
    var r = z;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = W), hn();
    return;
  }
  e !== null && Wt(e, t);
}
var dc = dn | nr, za = !1, De = /* @__PURE__ */ new WeakMap(), ei = /* @__PURE__ */ new WeakMap(), rt = /* @__PURE__ */ new WeakMap(), Er = /* @__PURE__ */ new WeakMap(), oe = /* @__PURE__ */ new WeakMap(), Ne = /* @__PURE__ */ new WeakMap(), Ce = /* @__PURE__ */ new WeakMap(), Oe = /* @__PURE__ */ new WeakMap(), Zt = /* @__PURE__ */ new WeakMap(), zr = /* @__PURE__ */ new WeakMap(), qr = /* @__PURE__ */ new WeakMap(), ne = /* @__PURE__ */ new WeakSet(), vc = class {
  constructor(e, t, r, n) {
    pi(this, ne), q(this, "parent", void 0), q(this, "is_pending", !1), q(this, "transform_error", void 0), I(this, De, void 0), I(this, ei, O ? W : null), I(this, rt, void 0), I(this, Er, void 0), I(this, oe, void 0), I(this, Ne, null), I(this, Ce, null), I(this, Oe, null), I(this, Zt, null), q(this, "local_pending_count", 0), I(this, zr, !1), I(this, qr, []), q(this, "effect_pending", null), q(this, "effect_pending_subscriber", null), B(De, this, e), B(rt, this, t), B(Er, this, (i) => {
      var s = z;
      s.b = this, s.f |= 128, r(i);
    }), this.parent = z.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), B(oe, this, gn(() => {
      if (O) {
        const i = di(c(ei, this));
        hn();
        const s = K && i === "[!";
        if (i.startsWith("[?")) {
          const a = JSON.parse(i.slice(2));
          k(ne, this, pc).call(this, a);
        } else s ? k(ne, this, _c).call(this) : k(ne, this, hc).call(this);
      } else k(ne, this, ja).call(this);
      if (K && t.pending) return () => {
        zt.delete(this);
      };
    }, dc)), O && B(De, this, W);
  }
  defer_effect(e) {
    c(qr, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(c(Ne, this));
  }
  reveal() {
    if (this.is_pending = !1, K && zt.delete(this), c(Ce, this) && ir(c(Ce, this), () => {
      B(Ce, this, null);
    }), c(Zt, this)) {
      var e = Y ? st(c(oe, this).r) : null;
      try {
        Wt(c(De, this), c(Zt, this)), B(Zt, this, null);
      } finally {
        Y && at(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of c(qr, this))
      de(t, Ge), e.push(t);
    c(qr, this).length = 0;
  }
  update_effect_pending(e) {
    K && (this.local_pending_count += e, !(!this.effect_pending || c(zr, this)) && (B(zr, this, !0), wt(() => {
      B(zr, this, !1), this.effect_pending && en(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === mt || !za || !c(rt, this).onerror && !c(rt, this).failed) throw e;
    K && M?.is_fork ? (c(Ne, this) && M.skip_effect(c(Ne, this)), c(Ce, this) && M.skip_effect(c(Ce, this)), c(Oe, this) && M.skip_effect(c(Oe, this)), M.oncommit(() => {
      k(ne, this, Rt).call(this) || k(ne, this, us).call(this, e);
    })) : k(ne, this, us).call(this, e);
  }
};
function hc() {
  var e = O;
  try {
    B(Ne, this, ye(() => c(Er, this).call(this, c(De, this))));
  } catch (t) {
    e && Se(!0), this.error(t);
  }
}
function pc(e) {
  const t = c(rt, this).failed, { reset: r, invoke_onerror: n } = k(ne, this, qa).call(this, e);
  wt(n), t && B(Oe, this, ye(() => {
    t(c(De, this), () => e, () => r);
  }));
}
function qa(e) {
  var t = !1, r = !1;
  const n = () => {
    if (!k(ne, this, Rt).call(this)) {
      if (t) {
        Nl();
        return;
      }
      t = !0, r && Dl(), c(Oe, this) !== null && ir(c(Oe, this), () => {
        B(Oe, this, null);
      }), k(ne, this, Oi).call(this, () => {
        k(ne, this, ja).call(this);
      });
    }
  };
  return {
    reset: n,
    invoke_onerror: () => {
      if (!k(ne, this, Rt).call(this))
        try {
          r = !0, c(rt, this).onerror?.(e, n), r = !1;
        } catch (s) {
          Ke(s, c(oe, this) && c(oe, this).parent);
        }
    }
  };
}
function Rt() {
  return (c(oe, this).f & (Ls | Dn)) !== 0;
}
function _c() {
  const e = c(rt, this).pending;
  !K || !e || (this.is_pending = !0, B(Ce, this, ye(() => e(c(De, this)))), wt(() => {
    if (!k(ne, this, Rt).call(this)) {
      var t = Y ? st(c(oe, this).r) : null, r = B(Zt, this, jt()), n = qt();
      Ie(r, n);
      try {
        B(Ne, this, k(ne, this, Oi).call(this, () => ye(() => c(Er, this).call(this, n))));
        var i = lt.ensure();
        !K || this.is_ready(i) ? this.reveal() : zt.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (a) {
          Ke(a, c(oe, this).parent);
        }
      } finally {
        Y && at(t);
      }
    }
  }));
}
function ja() {
  try {
    this.local_pending_count = 0, B(Ne, this, ye(() => {
      c(Er, this).call(this, c(De, this));
    }));
    const r = K ? c(rt, this).pending : void 0;
    var e = lt.ensure();
    if (r && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = B(Zt, this, jt());
      Ti(c(Ne, this), t), B(Ce, this, ye(() => r(c(De, this)))), zt.add(this);
    }
  } catch (r) {
    this.error(r);
  }
}
function Oi(e) {
  var t = z, r = L, n = ie;
  Fe(c(oe, this)), Ee(c(oe, this)), er(c(oe, this).ctx);
  var i = Y ? st(c(oe, this).r) : null;
  try {
    return lt.ensure(), e();
  } finally {
    Fe(t), Ee(r), er(n), Y && at(i);
  }
}
function us(e) {
  if (!za) return;
  K && this.is_pending && (this.is_pending = !1, zt.delete(this)), c(Ne, this) && (he(c(Ne, this)), B(Ne, this, null)), c(Ce, this) && (he(c(Ce, this)), B(Ce, this, null)), c(Oe, this) && (he(c(Oe, this)), B(Oe, this, null)), O && (me(c(ei, this)), $e(), me(Fr()));
  let t = c(rt, this).failed;
  const r = (n) => {
    if (k(ne, this, Rt).call(this)) return;
    const { reset: i, invoke_onerror: s } = k(ne, this, qa).call(this, n);
    s(), t && !k(ne, this, Rt).call(this) && B(Oe, this, k(ne, this, Oi).call(this, () => {
      try {
        return ye(() => {
          var a = z;
          a.b = this, a.f |= 128, t(c(De, this), () => n, () => i);
        });
      } catch (a) {
        return Ke(a, c(oe, this).parent), null;
      }
    }));
  };
  wt(() => {
    if (!k(ne, this, Rt).call(this)) {
      var n;
      try {
        n = this.transform_error(e);
      } catch (i) {
        Ke(i, c(oe, this) && c(oe, this).parent);
        return;
      }
      n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => Ke(i, c(oe, this) && c(oe, this).parent)) : r(n);
    }
  });
}
var fs = !0;
function Me(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[Br] ?? (e[Br] = Dt(e))) && (e[Br] = r, So(e, `${r}`));
}
function Kt(e, t) {
  return Ba(e, t);
}
function gc(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = O, i = W;
  try {
    for (var s = /* @__PURE__ */ it(r); s && (Ue(s) !== 8 || Dt(s) !== "["); ) s = /* @__PURE__ */ Ve(s);
    if (!s) throw mt;
    Se(!0), me(s);
    const a = Ba(e, {
      ...t,
      anchor: s
    });
    return K && M !== null && M.commit_writes(), Se(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((l) => l.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== mt && console.warn("Failed to hydrate: ", a), t.recover === !1 && ql(), wi(r), Se(!1), Kt(e, t);
  } finally {
    Se(n), me(i);
  }
}
function Ba(e, t) {
  if (Y && t.renderer) {
    var r = st(t.renderer);
    try {
      return ds(e, t);
    } finally {
      at(r);
    }
  }
  return ds(e, t);
}
function ds(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: a = !0, transformError: l, renderer: o }) {
  var v = void 0, h = Lo(() => {
    var u = r ?? Ie(t, qt());
    new vc(u, { pending: () => {
    } }, (f) => {
      Mr({});
      var _ = ie;
      if (s && (_.c = s), i && (n.$$events = i), O && Qt(f, null), fs = a, v = e(f, n) || hi(), fs = !0, O && (z.nodes.end = W, W === null || Ue(W) !== 8 || Dt(W) !== "]"))
        throw vn(), mt;
      Ar();
    }, l);
    var p = o ? null : oc(t);
    return () => {
      if (p?.(), u !== r) {
        var f = ua(u);
        f && xo(f, u);
      }
    };
  });
  return ti.set(v, h), v;
}
var ti = /* @__PURE__ */ new WeakMap();
function mc(e, t) {
  const r = ti.get(e);
  return r ? (ti.delete(e), r(t)) : Promise.resolve();
}
var ft = /* @__PURE__ */ new WeakMap(), dt = /* @__PURE__ */ new WeakMap(), Ze = /* @__PURE__ */ new WeakMap(), dr = /* @__PURE__ */ new WeakMap(), On = /* @__PURE__ */ new WeakMap(), Rn = /* @__PURE__ */ new WeakMap(), In = /* @__PURE__ */ new WeakMap(), Ln = /* @__PURE__ */ new WeakMap(), wc = class {
  constructor(e, t = !0) {
    q(this, "anchor", void 0), I(this, ft, /* @__PURE__ */ new Map()), I(this, dt, /* @__PURE__ */ new Map()), I(this, Ze, /* @__PURE__ */ new Map()), I(this, dr, /* @__PURE__ */ new Set()), I(this, On, !0), I(this, Rn, null), I(this, In, (r) => {
      if (c(ft, this).has(r)) {
        var n = Y ? st(c(Rn, this)) : null;
        try {
          var i = c(ft, this).get(r), s = c(dt, this).get(i);
          if (s)
            rn(s), c(dr, this).delete(i);
          else {
            var a = c(Ze, this).get(i);
            a && (rn(a.effect), c(dt, this).set(i, a.effect), c(Ze, this).delete(i), ki(ca(a.fragment)), Wt(this.anchor, a.fragment), s = a.effect, s.f &= ~At);
          }
          c(Ln, this).call(this, r);
          for (const [l, o] of c(dt, this)) {
            if (l === i || c(dr, this).has(l)) continue;
            const v = () => {
              if (Array.from(c(ft, this).values()).includes(l)) {
                var h = jt();
                Ti(o, h), Ie(h, qt()), c(Ze, this).set(l, {
                  effect: o,
                  fragment: h
                });
              } else he(o);
              c(dr, this).delete(l), c(dt, this).delete(l);
            };
            c(On, this) || !s ? (c(dr, this).add(l), ir(o, v, !1)) : v();
          }
        } finally {
          Y && at(n);
        }
      }
    }), I(this, Ln, (r) => {
      for (const i of c(ft, this).keys()) (i === r || !i.linked) && c(ft, this).delete(i);
      const n = Array.from(c(ft, this).values());
      for (const [i, s] of c(Ze, this)) n.includes(i) || (he(s.effect), c(Ze, this).delete(i));
    }), this.anchor = e, B(On, this, t), B(Rn, this, y);
  }
  ensure(e, t) {
    var r = M, n = aa();
    if (t && !c(dt, this).has(e) && !c(Ze, this).has(e))
      if (n) {
        var i = jt(), s = qt();
        Ie(i, s);
        var a = ye(() => t(s));
        a.f |= At, r.unskip_new_effect(a), c(Ze, this).set(e, {
          effect: a,
          fragment: i
        });
      } else c(dt, this).set(e, ye(() => t(this.anchor)));
    if (c(ft, this).set(r, e), n) {
      for (const [l, o] of c(dt, this)) l === e ? r.unskip_effect(o) : r.skip_effect(o);
      for (const [l, o] of c(Ze, this)) l === e ? r.unskip_effect(o.effect) : r.skip_effect(o.effect);
      r.oncommit(c(In, this)), r.ondiscard(c(Ln, this));
    } else
      O && (this.anchor = W), c(In, this).call(this, r);
  }
};
function We(e, t, r = !1) {
  var n;
  O && (n = W, hn());
  var i = new wc(e), s = r ? dn : 0;
  function a(l, o) {
    if (O) {
      var v = di(n);
      if (l !== parseInt(v.substring(1))) {
        var h = Fr();
        me(h), i.anchor = h, Se(!1), i.ensure(l, o), Se(!0);
        return;
      }
    }
    i.ensure(l, o);
  }
  gn(() => {
    var l = !1;
    t((o, v = 0) => {
      l = !0, a(v, o);
    }), l || a(-1, null);
  }, s);
}
var vs = [...` 	
\r\f \v\uFEFF`];
function bc(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r) {
    for (var i of Object.keys(r)) if (r[i]) n = n ? n + " " + i : i;
    else if (n.length)
      for (var s = i.length, a = 0; (a = n.indexOf(i, a)) >= 0; ) {
        var l = a + s;
        (a === 0 || vs.includes(n[a - 1])) && (l === n.length || vs.includes(n[l])) ? n = (a === 0 ? "" : n.substring(0, a)) + n.substring(l + 1) : a = l;
      }
  }
  return n === "" ? null : n;
}
function yc(e, t) {
  return t;
}
function kc(e, t, r) {
  for (var n = [], i = t.length, s, a = 0; a < i; a++) {
    let h = t[a];
    ir(h, () => {
      if (s) {
        if (s.pending.delete(h), s.done.add(h), s.pending.size === 0) {
          var u = e.outrogroups;
          ri(e, un(s.done)), u.delete(s), u.size === 0 && (e.outrogroups = null);
        }
      } else n.push(h);
    }, !1);
  }
  if (n.length === i) {
    var l = r !== null && e.pending.size === 0;
    if (l) {
      var o = r, v = ua(o);
      wi(v), Ie(v, o), e.items.clear();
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
      s.f |= At;
      const a = jt();
      Ti(s, a), s !== e.effect.last && (Ae(e, s.prev, s.next), Ae(e, e.effect.last, s), Ae(e, s, null));
    } else he(t[i], r);
  }
}
function xc(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var hs = /* @__PURE__ */ new WeakMap(), ps = {};
function _s() {
  var e = hs.get(y ?? ps);
  if (e) return e;
  var t = qt();
  if (y) {
    var r = jt();
    Ie(r, t);
  }
  return hs.set(y ?? ps, t), t;
}
function ni(e, t, r, n, i, s = null) {
  var a = e, l = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, v = y;
  if (o) {
    var h = e;
    a = O ? me(/* @__PURE__ */ it(h)) : Ie(h, qt());
  }
  O && hn();
  var u = null, p = /* @__PURE__ */ Fs(() => {
    var $ = r();
    return Os($) ? $ : $ == null ? [] : un($);
  }), f = /* @__PURE__ */ new Map(), _ = !0;
  function b($) {
    if ((m.effect.f & 16384) === 0) {
      var x = Y ? st(v) : null;
      try {
        m.pending.delete($);
        var D = g(p);
        m.fallback = u, Sc(m, D, a, t, n), u !== null && (D.length === 0 ? (u.f & 33554432) === 0 ? rn(u) : (u.f ^= At, _r(u, null, a)) : ir(u, () => {
          u = null;
        }));
      } finally {
        Y && at(x);
      }
      w();
    }
  }
  function d($) {
    m.pending.delete($), (m.effect.f & 16384) === 0 && w();
  }
  function w() {
    for (var $, x = m.effect.last; x !== null; ) {
      var D = x.prev;
      if ((x.f & 32) !== 0 && x !== u) {
        if ((x.f & 33554432) === 0) break;
        $ ?? ($ = Wa(m)), !$.has(x) && !xc(m, x) && he(x);
      }
      x = D;
    }
  }
  var m = {
    effect: gn(() => {
      var $ = g(p), x = $.length;
      let D = !1;
      O && di(a) === "[!" != (x === 0) && (a = Fr(), me(a), Se(!1), D = !0);
      for (var G = /* @__PURE__ */ new Set(), j = M, H = aa(), F = 0; F < x; F += 1) {
        O && Ue(W) === 8 && Dt(W) === "]" && (a = W, D = !0, Se(!1));
        var ue = $[F], X = n(ue, F);
        if (0)
          var Te;
        var Z = _ ? null : l.get(X);
        Z ? (Z.v && en(Z.v, ue), Z.i && en(Z.i, F), H && j.unskip_effect(Z.e)) : (Z = $c(l, _ ? a : _s(), ue, X, F, i, t, r), _ || (Z.e.f |= At, H && j.unskip_new_effect(Z.e)), l.set(X, Z)), G.add(X);
      }
      if (x === 0 && s && !u && (_ ? u = ye(() => s(a)) : (u = ye(() => s(_s())), u.f |= At, H && j.unskip_new_effect(u))), H && u !== null && (x === 0 ? j.unskip_effect(u) : j.skip_effect(u)), x > G.size && Ol("", "", ""), O && x > 0 && me(Fr()), !_)
        if (f.set(j, G), H) {
          for (const [ot, ct] of l) G.has(ot) || j.skip_effect(ct.e);
          j.oncommit(b), j.ondiscard(d);
        } else b(j);
      D && Se(!0), g(p);
    }),
    flags: t,
    items: l,
    pending: f,
    outrogroups: null,
    fallback: u
  };
  _ = !1, O && (a = W);
}
function vr(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function Sc(e, t, r, n, i) {
  var s = (n & 8) !== 0, a = t.length, l = e.items, o = vr(e.effect.first), v, h = null, u, p = [], f = [], _, b, d, w;
  if (s) for (w = 0; w < a; w += 1)
    _ = t[w], b = i(_, w), d = l.get(b).e, (d.f & 33554432) === 0 && (d.nodes?.a?.measure(), (u ?? (u = /* @__PURE__ */ new Set())).add(d));
  for (w = 0; w < a; w += 1) {
    if (_ = t[w], b = i(_, w), d = l.get(b).e, e.outrogroups !== null) for (const X of e.outrogroups)
      X.pending.delete(d), X.done.delete(d);
    if ((d.f & 8192) !== 0 && (rn(d), s && (d.nodes?.a?.unfix(), (u ?? (u = /* @__PURE__ */ new Set())).delete(d))), (d.f & 33554432) !== 0)
      if (d.f ^= At, d === o) _r(d, null, r);
      else {
        var m = h ? h.next : o;
        d === e.effect.last && (e.effect.last = d.prev), d.prev && (d.prev.next = d.next), d.next && (d.next.prev = d.prev), Ae(e, h, d), Ae(e, d, m), _r(d, m, r), h = d, p = [], f = [], o = vr(h.next);
        continue;
      }
    if (d !== o) {
      if (v !== void 0 && v.has(d)) {
        if (p.length < f.length) {
          var $ = f[0], x;
          h = $.prev;
          var D = p[0], G = p[p.length - 1];
          for (x = 0; x < p.length; x += 1) _r(p[x], $, r);
          for (x = 0; x < f.length; x += 1) v.delete(f[x]);
          Ae(e, D.prev, G.next), Ae(e, h, D), Ae(e, G, $), o = $, h = G, w -= 1, p = [], f = [];
        } else
          v.delete(d), _r(d, o, r), Ae(e, d.prev, d.next), Ae(e, d, h === null ? e.effect.first : h.next), Ae(e, h, d), h = d;
        continue;
      }
      for (p = [], f = []; o !== null && o !== d; )
        (v ?? (v = /* @__PURE__ */ new Set())).add(o), f.push(o), o = vr(o.next);
      if (o === null) continue;
    }
    (d.f & 33554432) === 0 && p.push(d), h = d, o = vr(d.next);
  }
  if (e.outrogroups !== null) {
    for (const X of e.outrogroups) X.pending.size === 0 && (ri(e, un(X.done)), e.outrogroups?.delete(X));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || v !== void 0) {
    var j = [];
    if (v !== void 0)
      for (d of v) (d.f & 8192) === 0 && j.push(d);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && j.push(o), o = vr(o.next);
    var H = j.length;
    if (H > 0) {
      var F = (n & 4) !== 0 && a === 0 ? r : null;
      if (s) {
        for (w = 0; w < H; w += 1) {
          var ue = j[w].nodes?.a;
          ue?.measure(), ue?.capture_size();
        }
        for (w = 0; w < H; w += 1) j[w].nodes?.a?.set_position();
        for (w = 0; w < H; w += 1) j[w].nodes?.a?.set_transform();
      }
      kc(e, j, F);
    }
  }
  s && wt(() => {
    if (u !== void 0)
      for (d of u) d.nodes?.a?.apply();
  });
}
function $c(e, t, r, n, i, s, a, l) {
  var o = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ mi(r, !1, !1) : xr(r) : null, v = (a & 2) !== 0 ? xr(i) : null;
  return {
    v: o,
    i: v,
    e: ye(() => (s(t, o ?? r, v ?? i, l), () => {
      e.delete(n);
    }))
  };
}
function _r(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : r; n !== null; ) {
      var a = /* @__PURE__ */ Ve(n);
      if (Wt(s, n), n === i) return;
      n = a;
    }
}
function Ae(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function $t(e, t, r, n, i, s) {
  var a = e[Hn];
  if (O || a !== r || a === void 0 || Y && y !== null) {
    var l = bc(r, n, s);
    (!O || l !== xi(e, "class")) && (l == null ? da(e, "class") : t ? e.className = l : oa(e, "class", l)), e[Hn] = r;
  } else if (s && i !== s) for (var o in s) {
    var v = !!s[o];
    (i == null || v !== !!i[o]) && Co(e, o, v);
  }
  return s;
}
var Ec = /* @__PURE__ */ Symbol("is custom element"), Tc = /* @__PURE__ */ Symbol("is html"), Mc = Al ? "link" : "LINK";
function on(e) {
  if (O) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, is(e, "value")) {
          var n = e.value;
          It(e, "value", null), e.value = n;
        }
        if (is(e, "checked")) {
          var i = e.checked;
          It(e, "checked", null), e.checked = i;
        }
      }
    };
    e[gr] = r, wt(r), wa();
  }
}
function gs(e, t) {
  var r = Ri(e);
  r.value === (r.value = t ?? void 0) || y == null && typeof t == "string" && e.value === t || $o(e, t);
}
function Ac(e, t) {
  var r = Ri(e);
  r.checked !== (r.checked = t ?? void 0) && Eo(e, t);
}
function It(e, t, r, n) {
  var i = Ri(e);
  if (O && (i[t] = xi(e, t), t === "src" || t === "srcset" || t === "href" && yi(e) === Mc)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? da(e, t) : typeof r != "string" && Pc(e).has(t) ? e[t] = r : O && (typeof r == "number" || typeof r == "boolean") && s === String(r) || oa(e, t, r));
}
function Ri(e) {
  return e[Kn] ?? (e[Kn] = {
    [Ec]: yi(e).includes("-"),
    [Tc]: y == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  });
}
var ms = /* @__PURE__ */ new Map(), Cc = /* @__PURE__ */ new Set();
function Pc(e) {
  if (y) return Cc;
  var t = xi(e, "is"), r = t || yi(e), n = ms.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && ms.set(r, n);
  for (var i, s = e, a = Element.prototype; a !== s; ) {
    i = ml(s);
    for (var l in i) i[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && n.add(l);
    s = Rs(s);
  }
  return n;
}
function Da(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  Ko(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = zn(e) ? qn(s) : s, r(s), M !== null && n.add(M), await ec(), s !== (s = t())) {
      var a = e.selectionStart, l = e.selectionEnd, o = e.value.length;
      if (e.value = s ?? "", l !== null) {
        var v = e.value.length;
        a === l && l === o && v > o ? (e.selectionStart = v, e.selectionEnd = v) : (e.selectionStart = a, e.selectionEnd = Math.min(l, v));
      }
    }
  }), (O && e.defaultValue !== e.value || yn(t) == null && e.value) && (r(zn(e) ? qn(e.value) : e.value), M !== null && n.add(M)), $i(() => {
    var i = t();
    e === document.activeElement && n.has(re) || zn(e) && i === qn(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function zn(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function qn(e) {
  return e === "" ? null : +e;
}
var Ka, Vt = /* @__PURE__ */ new WeakMap(), cn = /* @__PURE__ */ new WeakMap(), jn = /* @__PURE__ */ new WeakMap(), ws = /* @__PURE__ */ new WeakSet(), Ha = class {
  constructor(e) {
    pi(this, ws), I(this, Vt, /* @__PURE__ */ new WeakMap()), I(this, cn, void 0), I(this, jn, void 0), B(jn, this, e);
  }
  observe(e, t) {
    var r = c(Vt, this).get(e) || /* @__PURE__ */ new Set();
    return r.add(t), c(Vt, this).set(e, r), k(ws, this, Nc).call(this).observe(e, c(jn, this)), () => {
      var n = c(Vt, this).get(e);
      n.delete(t), n.size === 0 && (c(Vt, this).delete(e), c(cn, this).unobserve(e));
    };
  }
};
Ka = Ha;
function Nc() {
  return c(cn, this) ?? B(cn, this, new ResizeObserver((e) => {
    for (var t of e) {
      Ka.entries.set(t.target, t);
      for (var r of c(Vt, this).get(t.target) || []) r(t);
    }
  }));
}
q(Ha, "entries", /* @__PURE__ */ new WeakMap());
function Bn(e, t) {
  return e === t || e?.[jr] === t;
}
function kn(e = hi(), t, r, n) {
  var i = ie.r, s = z;
  return zo(() => {
    var a, l;
    return $i(() => {
      a = l, l = n?.() || [], yn(() => {
        Bn(r(...l), e) || (t(e, ...l), a && Bn(r(...a), e) && t(null, ...a));
      });
    }), () => {
      let o = s;
      for (; o !== i && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const v = () => {
        l && Bn(r(...l), e) && t(null, ...l);
      }, h = o.teardown;
      o.teardown = () => {
        v(), h?.();
      };
    };
  }), e;
}
function Ja(e, t, r) {
  if (e == null)
    return t(void 0), r && r(void 0), Mt;
  const n = yn(() => e.subscribe(t, r));
  return n.unsubscribe ? () => n.unsubscribe() : n;
}
var Gt = [];
function Oc(e, t = Mt) {
  let r = null;
  const n = /* @__PURE__ */ new Set();
  function i(l) {
    if (js(e, l) && (e = l, r)) {
      const o = !Gt.length;
      for (const v of n)
        v[1](), Gt.push(v, e);
      if (o) {
        for (let v = 0; v < Gt.length; v += 2) Gt[v][0](Gt[v + 1]);
        Gt.length = 0;
      }
    }
  }
  function s(l) {
    i(l(e));
  }
  function a(l, o = Mt) {
    const v = [l, o];
    return n.add(v), n.size === 1 && (r = t(i, s) || Mt), l(e), () => {
      n.delete(v), n.size === 0 && r && (r(), r = null);
    };
  }
  return {
    set: i,
    update: s,
    subscribe: a
  };
}
function Rc(e) {
  let t;
  return Ja(e, (r) => t = r)(), t;
}
var ii = /* @__PURE__ */ Symbol("unmounted");
function Ic(e, t, r) {
  const n = r[t] ?? (r[t] = {
    store: null,
    source: /* @__PURE__ */ mi(void 0),
    unsubscribe: Mt
  });
  if (n.store !== e && !(ii in r))
    if (n.unsubscribe(), n.store = e ?? null, e == null)
      n.source.v = void 0, n.unsubscribe = Mt;
    else {
      var i = !0;
      n.unsubscribe = Ja(e, (s) => {
        i ? n.source.v = s : P(n.source, s);
      }), i = !1;
    }
  return e && ii in r ? Rc(e) : g(n.source);
}
function Lc() {
  const e = {};
  function t() {
    Si(() => {
      for (var r in e) e[r].unsubscribe();
      fn(e, ii, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function zc(e) {
  return new qc(e);
}
var kt = /* @__PURE__ */ new WeakMap(), qe = /* @__PURE__ */ new WeakMap(), qc = class {
  constructor(e) {
    I(this, kt, void 0), I(this, qe, void 0);
    var t = /* @__PURE__ */ new Map(), r = (s, a) => {
      var l = /* @__PURE__ */ mi(a, !1, !1);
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
        return a === El ? !0 : (g(t.get(a) ?? r(a, Reflect.get(s, a))), Reflect.has(s, a));
      },
      set(s, a, l) {
        return P(t.get(a) ?? r(a, l), l), Reflect.set(s, a, l);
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
    B(qe, this, e.hydrate ? gc(e.component, i) : Kt(e.component, i)), !K && (!e?.props?.$$host || e.sync === !1) && gi(), B(kt, this, n.$$events);
    for (const s of Object.keys(c(qe, this)))
      s === "$set" || s === "$destroy" || s === "$on" || fn(this, s, {
        get() {
          return c(qe, this)[s];
        },
        set(a) {
          c(qe, this)[s] = a;
        },
        enumerable: !0
      });
    c(qe, this).$set = (s) => {
      Object.assign(n, s);
    }, c(qe, this).$destroy = () => {
      mc(c(qe, this));
    };
  }
  $set(e) {
    c(qe, this).$set(e);
  }
  $on(e, t) {
    c(kt, this)[e] = c(kt, this)[e] || [];
    const r = (...n) => t.call(this, ...n);
    return c(kt, this)[e].push(r), () => {
      c(kt, this)[e] = c(kt, this)[e].filter((n) => n !== r);
    };
  }
  $destroy() {
    c(qe, this).$destroy();
  }
}, jc;
typeof HTMLElement == "function" && (jc = class extends HTMLElement {
  constructor(e, t, r) {
    super(), q(this, "$$ctor", void 0), q(this, "$$s", void 0), q(this, "$$c", void 0), q(this, "$$cn", !1), q(this, "$$d", {}), q(this, "$$r", !1), q(this, "$$p_d", {}), q(this, "$$l", {}), q(this, "$$l_u", /* @__PURE__ */ new Map()), q(this, "$$me", void 0), q(this, "$$shadowRoot", null), this.$$ctor = e, this.$$s = t, r && (this.$$shadowRoot = this.attachShadow(r));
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
          const s = la("slot");
          n !== "default" && (s.name = n), V(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = Bc(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = Wn(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = zc({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = Io(() => {
        $i(() => {
          this.$$r = !0;
          for (const n of Gi(this.$$c)) {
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
    return Gi(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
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
function Bc(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
wo();
if (typeof window < "u") {
  var bs, ys;
  ((bs = (ys = globalThis).__svelte ?? (ys.__svelte = {})).v ?? (bs.v = /* @__PURE__ */ new Set())).add("5");
}
var ks = (e) => document.querySelector(e)?.click(), Wc = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, xs = [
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
    run: () => Wc("#toggle-search")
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
function Dc(e) {
  const t = e.trim().toLowerCase();
  return t ? xs.filter((r) => `${r.title} ${r.keywords ?? ""}`.toLowerCase().includes(t)) : xs;
}
var Kc = /* @__PURE__ */ se('<span class="cp-hint svelte-43etrz"> </span>'), Hc = /* @__PURE__ */ se('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), Jc = /* @__PURE__ */ se('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), Gc = /* @__PURE__ */ se('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function Fc(e, t) {
  Mr(t, !0);
  let r = /* @__PURE__ */ Q(!1), n = /* @__PURE__ */ Q(""), i = /* @__PURE__ */ Q(0), s = /* @__PURE__ */ Q(void 0);
  const a = /* @__PURE__ */ Ct(() => Dc(g(n)));
  function l() {
    P(r, !0), P(n, ""), P(i, 0), queueMicrotask(() => g(s)?.focus());
  }
  function o() {
    P(r, !1);
  }
  function v(_) {
    const b = g(a)[_];
    if (b) {
      o();
      try {
        b.run();
      } catch (d) {
        console.warn("[CommandPalette] command failed:", d);
      }
    }
  }
  function h(_) {
    if ((_.ctrlKey || _.metaKey) && (_.key === "k" || _.key === "K")) {
      _.preventDefault(), g(r) ? o() : l();
      return;
    }
    g(r) && (_.key === "Escape" ? (_.preventDefault(), o()) : _.key === "ArrowDown" ? (_.preventDefault(), P(i, (g(i) + 1) % Math.max(g(a).length, 1))) : _.key === "ArrowUp" ? (_.preventDefault(), P(i, (g(i) - 1 + Math.max(g(a).length, 1)) % Math.max(g(a).length, 1))) : _.key === "Enter" && (_.preventDefault(), v(g(i))));
  }
  gt(() => (window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h)));
  var u = La(), p = Pr(u), f = (_) => {
    var b = Gc(), d = T(b), w = S(d, 2), m = T(w);
    on(m), kn(m, (x) => P(s, x), () => g(s));
    var $ = S(m, 2);
    ni($, 23, () => g(a), (x) => x.id, (x, D, G) => {
      var j = Hc(), H = T(j);
      let F;
      var ue = T(H), X = pt(ue, !0), Te = S(ue, 2), Z = (ot) => {
        var ct = Kc(), Nr = pt(ct, !0);
        Be(() => Me(Nr, g(D).keywords)), V(ot, ct);
      };
      We(Te, (ot) => {
        g(D).keywords && ot(Z);
      }), E(H), E(j), Be(() => {
        F = $t(H, 1, "cp-item svelte-43etrz", null, F, { active: g(G) === g(i) }), It(H, "aria-selected", g(G) === g(i)), Me(X, g(D).title);
      }), lc("mouseenter", H, () => P(i, g(G), !0)), N("click", H, () => v(g(G))), V(x, j);
    }, (x) => {
      var D = Jc();
      V(x, D);
    }), E($), $e(2), E(w), E(b), N("click", d, o), N("input", m, () => P(i, 0)), Da(m, () => g(n), (x) => P(n, x)), V(_, b);
  };
  We(p, (_) => {
    g(r) && _(f);
  }), V(e, u), Ar();
}
sr(["click", "input"]);
var Ii = Oc([]), Vc = 0;
function Ss(e, t, r) {
  return new Promise((n) => {
    Ii.update((i) => [...i, {
      id: ++Vc,
      type: e,
      message: t,
      defaultValue: r,
      resolve: n
    }]);
  });
}
function Uc(e) {
  Ii.update((t) => {
    const [, ...r] = t, n = t[0];
    return n && n.resolve(e), r;
  });
}
var Yc = /* @__PURE__ */ se('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), Xc = /* @__PURE__ */ se('<div class="cm-overlay svelte-t7iaem" role="dialog" aria-modal="true"><button class="cm-backdrop svelte-t7iaem" aria-label="Đóng"></button> <div class="cm-box svelte-t7iaem" role="document" tabindex="-1"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div></div>');
function Zc(e, t) {
  Mr(t, !0);
  const r = () => Ic(Ii, "$confirmQueue", n), [n, i] = Lc();
  let s = /* @__PURE__ */ Q(""), a = /* @__PURE__ */ Q(void 0);
  const l = /* @__PURE__ */ Ct(() => r()[0] ?? null), o = /* @__PURE__ */ Ct(() => g(l)?.type === "prompt");
  gt(() => {
    g(l) && g(l).type === "prompt" && (P(s, g(l).defaultValue ?? "", !0), queueMicrotask(() => {
      g(a)?.focus(), g(a)?.select();
    }));
  });
  function v(d) {
    Uc(d), P(s, "");
  }
  function h() {
    g(l) && v(g(o) ? g(s) : !0);
  }
  function u() {
    g(l) && v(g(o) ? null : !1);
  }
  function p(d) {
    d.key === "Enter" ? (d.preventDefault(), h()) : d.key === "Escape" && (d.preventDefault(), u());
  }
  var f = La(), _ = Pr(f), b = (d) => {
    var w = Xc(), m = T(w), $ = S(m, 2), x = T($), D = pt(x, !0), G = S(x, 2), j = (X) => {
      var Te = Yc();
      on(Te), kn(Te, (Z) => P(a, Z), () => g(a)), Da(Te, () => g(s), (Z) => P(s, Z)), V(X, Te);
    };
    We(G, (X) => {
      g(o) && X(j);
    });
    var H = S(G, 2), F = T(H), ue = S(F, 2);
    E(H), E($), E(w), Be(() => {
      It(w, "aria-label", g(l).message), Me(D, g(l).message);
    }), N("click", m, u), N("keydown", $, p), N("click", F, u), N("click", ue, h), V(d, w);
  };
  We(_, (d) => {
    g(l) && d(b);
  }), V(e, f), Ar(), i();
}
sr(["click", "keydown"]);
var Qc = /* @__PURE__ */ se("<!> <!> <!>", 1);
function eu(e) {
  var t = Qc(), r = Pr(t);
  var n = S(r, 2);
  Fc(n, {});
  var i = S(n, 2);
  Zc(i, {}), V(e, t);
}
var Li = "jarvis_agent_traces", zi = [
  Li,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var tu = 2592e6, ru = /* @__PURE__ */ new Set([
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
]), nu = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function Ut(e) {
  let t = String(e ?? "");
  for (const r of nu)
    r.lastIndex = 0, t = t.replace(r, "[REDACTED]");
  return t;
}
function qi() {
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
function iu(e) {
  return ru.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function si(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return Ut(e);
  if (Array.isArray(e)) return e.map((r) => si(r, t + 1));
  if (e && typeof e == "object") {
    const r = {};
    for (const [n, i] of Object.entries(e))
      iu(n) || (r[n] = si(i, t + 1));
    return r;
  }
  return e;
}
function su(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: Ut(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = Ut(String(e.tool))), e.result != null && (t.result = Ut(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = si(e.args)), e.model != null && (t.model = Ut(String(e.model))), e.sessionId != null && (t.sessionId = Ut(String(e.sessionId))), t;
}
function au(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ga(e, t = Date.now()) {
  const r = t - tu, n = e.filter(au).map(su).filter(Boolean).filter((i) => !Number.isFinite(i.ts) || i.ts >= r);
  return n.length <= 100 ? n : n.slice(n.length - 100);
}
function lu() {
  const e = qi();
  if (!e) return [];
  for (const t of zi) try {
    const r = e.getItem(t);
    if (r == null) continue;
    let n;
    try {
      n = JSON.parse(r);
    } catch {
      continue;
    }
    if (!Array.isArray(n)) return [];
    const i = Ga(n);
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
function ou(e) {
  const t = qi(), r = Ga(Array.isArray(e) ? e : []);
  if (t) try {
    const n = JSON.stringify(r);
    t.setItem(Li, n);
    for (const i of zi) try {
      t.setItem(i, n);
    } catch {
    }
  } catch {
  }
  return r;
}
function cu() {
  const e = qi();
  if (e) for (const t of zi) try {
    e.removeItem(t);
  } catch {
  }
  return [];
}
var ai = 280, li = 560, Fa = 360, $s = "jarvis_side_panel_width", Es = "jarvis_side_panel_open", oi = /* @__PURE__ */ new Set();
function uu(e, t, r, n) {
  try {
    const i = Number(localStorage.getItem(e));
    if (Number.isFinite(i) && i >= r && i <= n) return i;
  } catch {
  }
  return t;
}
function fu(e, t) {
  try {
    const r = localStorage.getItem(e);
    return r === null ? t : r === "true";
  } catch {
    return t;
  }
}
function du() {
  const e = ht({
    rightPanelOpen: fu(Es, !1),
    rightPanelWidth: uu($s, Fa, ai, li),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: lu()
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
      localStorage.setItem($s, String(e.rightPanelWidth)), localStorage.setItem(Es, String(e.rightPanelOpen));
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
        ou(e.agentTrace);
      } catch {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        cu();
      } catch {
      }
      t();
    }
  };
}
var U = du();
function Va(e) {
  return oi.add(e), () => oi.delete(e);
}
function vu() {
  return { ...U.state };
}
var hu = {
  min: ai,
  max: li,
  default: Fa
}, pu = /* @__PURE__ */ se("<span>Dừng</span> 🛑", 1), _u = /* @__PURE__ */ se('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), gu = /* @__PURE__ */ se('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function mu(e, t) {
  Mr(t, !0);
  let r = /* @__PURE__ */ Q(null), n = /* @__PURE__ */ Ct(() => U.state.composerSending);
  function i() {
    const d = g(r);
    d && (d.style.height = "auto", d.style.height = Math.min(d.scrollHeight, 150) + "px");
  }
  function s() {
    const d = g(r);
    if (d) {
      try {
        localStorage.setItem("jarvis_draft", d.value);
      } catch {
      }
      i(), window.updateTokenCount?.();
    }
  }
  function a(d) {
    const w = g(r);
    if (w && d.key === "Enter") {
      const m = w.value.trim();
      if (m.startsWith("/") && window.executeChatSlashCommand?.(m)) {
        d.preventDefault(), w.value = "", w.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch {
        }
        window.updateTokenCount?.();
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
  gt(() => {
    if (g(r)) {
      try {
        g(r).value = localStorage.getItem("jarvis_draft") || "";
      } catch {
      }
      i(), window.updateTokenCount?.();
    }
  }), gt(() => {
    const d = (w) => {
      const m = w.detail;
      typeof m != "string" || !g(r) || (g(r).value = m, g(r).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", d), () => window.removeEventListener("jarvis:composer-set-text", d);
  }), gt(() => {
    const d = () => {
      if (g(r)) {
        g(r).value = "", g(r).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch {
        }
        window.updateTokenCount?.();
      }
    };
    return window.addEventListener("jarvis:composer-clear", d), () => window.removeEventListener("jarvis:composer-clear", d);
  });
  var v = gu(), h = T(v);
  kn(h, (d) => P(r, d), () => g(r));
  var u = S(h, 2);
  let p;
  var f = T(u), _ = (d) => {
    var w = pu();
    $e(), V(d, w);
  }, b = (d) => {
    var w = _u();
    $e(2), V(d, w);
  };
  We(f, (d) => {
    g(n) ? d(_) : d(b, -1);
  }), E(u), E(v), Be(() => p = $t(u, 1, "svelte-1wgvafh", null, p, { "send-danger": g(n) })), N("input", h, s), N("keydown", h, a), N("click", u, l), V(e, v), Ar();
}
sr([
  "input",
  "keydown",
  "click"
]);
var wu = /* @__PURE__ */ se('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú">🗑️</button></div></div>', 1), Ts = /* @__PURE__ */ se("<li><code> </code> </li>"), bu = /* @__PURE__ */ se('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), yu = /* @__PURE__ */ se('<div class="agent-result"> </div>'), ku = /* @__PURE__ */ se('<button class="link-btn">xoá</button>'), xu = /* @__PURE__ */ se('<li class="muted">Chưa có bước nào.</li>'), Su = /* @__PURE__ */ se(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), $u = /* @__PURE__ */ se('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button></div> <button class="icon-btn panel-close" title="Đóng panel">×</button></div> <!></div>');
function Eu(e, t) {
  Mr(t, !0);
  const r = "jarvis_side_notes";
  let n = /* @__PURE__ */ Q(""), i = /* @__PURE__ */ Q(!1), s = /* @__PURE__ */ Q(null), a = /* @__PURE__ */ Q(ht([])), l = /* @__PURE__ */ Q("(12*8+5)/2"), o = /* @__PURE__ */ Q(0), v = /* @__PURE__ */ Q(""), h = /* @__PURE__ */ Q(!1);
  const u = /* @__PURE__ */ Ct(() => U.state.panelTab), p = /* @__PURE__ */ Ct(() => U.state.agentTrace);
  gt(() => {
    const R = () => {
      try {
        P(h, !!window.JarvisAgentChat?.isEnabled?.());
      } catch {
        P(h, !1);
      }
    };
    return R(), window.addEventListener("jarvis:agent-mode", R), () => window.removeEventListener("jarvis:agent-mode", R);
  });
  function f(R) {
    const fe = R.currentTarget.checked;
    window.JarvisAgentChat?.setEnabled?.(fe), P(h, !!window.JarvisAgentChat?.isEnabled?.());
  }
  gt(() => {
    try {
      P(n, localStorage.getItem(r) || "", !0);
    } catch {
    }
  });
  const _ = /* @__PURE__ */ Ct(() => g(n).trim() ? g(n).trim().split(/\s+/).length : 0);
  function b(R) {
    P(n, R.currentTarget.value, !0);
    try {
      localStorage.setItem(r, g(n));
    } catch {
    }
  }
  function d() {
    const R = g(n).trim();
    R && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: R }));
  }
  function w() {
    P(n, "");
    try {
      localStorage.removeItem(r);
    } catch {
    }
  }
  function m() {
    const R = window.JarvisAgent;
    if (!R) {
      P(a, [], !0), P(o, 0);
      return;
    }
    try {
      P(a, R.listTools?.() || [], !0), P(o, (R.mcpServers?.() || []).length, !0);
    } catch {
      P(a, [], !0), P(o, 0);
    }
  }
  gt(() => {
    g(u) === "agent" && m();
  });
  async function $() {
    const R = window.JarvisAgent;
    if (!R) {
      P(v, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    P(v, "…");
    const fe = await R.runTool("calculate", { expression: g(l) });
    P(v, fe.ok ? `= ${fe.result.value}` : `Lỗi: ${fe.error}`, !0), U.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: g(l) },
      result: g(v),
      ok: !!fe.ok
    });
  }
  function x() {
    U.clearAgentTrace();
  }
  function D(R) {
    R.preventDefault(), P(i, !0), R.currentTarget.setPointerCapture(R.pointerId);
  }
  function G(R) {
    if (!g(i) || !g(s)) return;
    const fe = g(s).parentElement;
    fe && U.setRightPanelWidth(fe.getBoundingClientRect().right - R.clientX);
  }
  function j(R) {
    P(i, !1), R.currentTarget.releasePointerCapture?.(R.pointerId);
  }
  var H = $u();
  $t(H, 1, "side-panel", null, {}, { open });
  var F = T(H);
  let ue;
  var X = S(F, 2), Te = T(X), Z = T(Te);
  let ot;
  var ct = S(Z, 2);
  let Nr;
  E(Te);
  var rl = S(Te, 2);
  E(X);
  var nl = S(X, 2), il = (R) => {
    var fe = wu(), ut = Pr(fe);
    Do(ut);
    var ar = S(ut, 2), Ht = T(ar), lr = pt(Ht), or = S(Ht, 2), Or = T(or), Rr = S(Or, 2);
    E(or), E(ar), Be(() => {
      gs(ut, g(n)), Me(lr, `${g(_) ?? ""} từ`);
    }), N("input", ut, b), N("click", Or, d), N("click", Rr, w), V(R, fe);
  }, sl = (R) => {
    var fe = Su(), ut = T(fe), ar = T(ut), Ht = T(ar);
    on(Ht), $e(2), E(ar), $e(2), E(ut);
    var lr = S(ut, 2), or = T(lr), Or = pt(or), Rr = S(or, 2), Wi = T(Rr);
    ni(Wi, 17, () => g(a), (J) => J.name, (J, le) => {
      var ze = Ts(), ur = T(ze), Ir = pt(ur, !0), En = S(ur);
      E(ze), Be(() => {
        Me(Ir, g(le).name), Me(En, ` — ${g(le).description ?? ""}`);
      }), V(J, ze);
    });
    var al = S(Wi, 2), ll = (J) => {
      var le = bu();
      V(J, le);
    };
    We(al, (J) => {
      g(a).length === 0 && J(ll);
    }), E(Rr), E(lr);
    var xn = S(lr, 2), Sn = S(T(xn), 2), cr = T(Sn);
    on(cr);
    var ol = S(cr, 2);
    E(Sn);
    var cl = S(Sn, 2), ul = (J) => {
      var le = yu(), ze = pt(le, !0);
      Be(() => Me(ze, g(v))), V(J, le);
    };
    We(cl, (J) => {
      g(v) && J(ul);
    }), E(xn);
    var Di = S(xn, 2), $n = T(Di), Ki = T($n), fl = S(Ki), dl = (J) => {
      var le = ku();
      N("click", le, x), V(J, le);
    };
    We(fl, (J) => {
      g(p).length && J(dl);
    }), E($n);
    var Hi = S($n, 2), Ji = T(Hi);
    ni(Ji, 17, () => g(p), yc, (J, le) => {
      var ze = Ts();
      let ur;
      var Ir = T(ze), En = pt(Ir, !0), pl = S(Ir);
      E(ze), Be((_l) => {
        ur = $t(ze, 1, "", null, ur, { err: g(le).ok === !1 }), Me(En, g(le).tool || g(le).step), Me(pl, ` → ${_l ?? ""}`);
      }, [() => String(g(le).result).slice(0, 120)]), V(J, ze);
    });
    var vl = S(Ji, 2), hl = (J) => {
      var le = xu();
      V(J, le);
    };
    We(vl, (J) => {
      g(p).length === 0 && J(hl);
    }), E(Hi), E(Di), E(fe), Be(() => {
      Ac(Ht, g(h)), Me(Or, `Tool đã đăng ký (${g(a).length ?? ""}) · MCP server: ${g(o) ?? ""}`), gs(cr, g(l)), Me(Ki, `Trace (${g(p).length ?? ""}) `);
    }), N("change", Ht, f), N("input", cr, (J) => P(l, J.currentTarget.value, !0)), N("keydown", cr, (J) => J.key === "Enter" && $()), N("click", ol, $), V(R, fe);
  };
  We(nl, (R) => {
    g(u) === "notes" ? R(il) : R(sl, -1);
  }), E(H), kn(H, (R) => P(s, R), () => g(s)), Be(() => {
    ue = $t(F, 1, "panel-resize-handle", null, ue, { dragging: g(i) }), It(F, "title", `Kéo để đổi cỡ panel (hẹp nhất ${hu.min ?? ""}px)`), ot = $t(Z, 1, "panel-tab", null, ot, { active: g(u) === "notes" }), It(Z, "aria-selected", g(u) === "notes"), Nr = $t(ct, 1, "panel-tab", null, Nr, { active: g(u) === "agent" }), It(ct, "aria-selected", g(u) === "agent");
  }), N("pointerdown", F, D), N("pointermove", F, G), N("pointerup", F, j), N("click", Z, () => U.setPanelTab("notes")), N("click", ct, () => U.setPanelTab("agent")), N("click", rl, () => U.setRightPanelOpen(!1)), V(e, H), Ar();
}
sr([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "change",
  "keydown"
]);
var Tu = /* @__PURE__ */ se(`<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><svg class="icon icon-sm search-icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg> <input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/></div> <div class="sidebar-search-actions" style="display: flex; gap: 6px; margin-top: 6px; align-items: center"><button id="sidebar-search-btn" class="btn" style="flex: 1; font-size: 0.8rem; padding: 6px 8px">🔍 Tìm sâu</button> <span id="sidebar-search-count" style="font-size: 0.75rem; color: var(--text-muted); min-width: 24px; text-align: right"></span></div></div> <div class="sidebar-section" style="flex: 1"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"></select> <div style="
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 4px 6px;
                background: var(--bg-card);
                border-radius: var(--radius-md);
                border: 1px solid var(--border);
              "><span style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted)">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker"><span class="color-chip-btn" data-color="#2563eb" style="background: #2563eb" title="Xanh Dương"></span> <span class="color-chip-btn" data-color="#10b981" style="background: #10b981" title="Xanh Lá"></span> <span class="color-chip-btn" data-color="#f59e0b" style="background: #f59e0b" title="Vàng Cam"></span> <span class="color-chip-btn" data-color="#ef4444" style="background: #ef4444" title="Đỏ"></span> <span class="color-chip-btn" data-color="#8b5cf6" style="background: #8b5cf6" title="Tím"></span> <span class="color-chip-btn" data-color="none" style="background: transparent; border: 1px dashed var(--border); position: relative" title="Không màu">×</span></div></div> <div style="
                display: flex;
                flex-direction: column;
                gap: 8px;
                margin-top: 6px;
                padding: 10px;
                background: var(--bg-card);
                border-radius: var(--radius-md);
                border: 1px solid var(--border);
              "><label style="
                  cursor: pointer;
                  font-size: 0.8rem;
                  font-weight: 600;
                  display: flex;
                  align-items: center;
                  gap: 8px;
                "><input type="checkbox" id="toggle-global-context" checked=""/> 🌍 Ngữ cảnh Toàn cục</label> <label style="
                  cursor: pointer;
                  font-size: 0.8rem;
                  font-weight: 600;
                  color: var(--primary);
                  display: flex;
                  align-items: center;
                  gap: 8px;
                "><input type="checkbox" id="toggle-search"/> 🌐 Tìm kiếm Web</label> <div id="search-engine-box" style="margin-left: 22px; display: none"><select id="search-engine-select" class="modern-select" style="font-size: 0.75rem; padding: 4px 8px"><option selected="">⚡ Tavily AI Search (Tối ưu nhất)</option><option>🔎 Serper.dev Google</option></select></div> <label style="
                  cursor: pointer;
                  font-size: 0.8rem;
                  font-weight: 600;
                  display: flex;
                  align-items: center;
                  gap: 8px;
                " title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> 🔗 Tự bóc tách Link trong chat</label> <label style="
                  cursor: pointer;
                  font-size: 0.8rem;
                  font-weight: 600;
                  color: var(--primary);
                  display: flex;
                  align-items: center;
                  gap: 8px;
                " title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> ✅ Kiểm chứng thông tin</label> <label style="
                  cursor: pointer;
                  font-size: 0.8rem;
                  font-weight: 600;
                  color: var(--success);
                  display: flex;
                  align-items: center;
                  gap: 8px;
                "><input type="checkbox" id="toggle-memory" checked=""/> 🧠 Bộ nhớ ngữ cảnh</label> <div id="context-count-row" style="
                  margin-left: 22px;
                  font-size: 0.78rem;
                  color: var(--text-muted);
                  display: flex;
                  align-items: center;
                  gap: 8px;
                "><span>💬 Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" style="
                    width: 56px;
                    padding: 3px 6px;
                    font-size: 0.75rem;
                    background: var(--input-bg);
                    border: 1px solid var(--border);
                    color: var(--text-main);
                    border-radius: 4px;
                  "/> <span style="font-size: 0.72rem">tin nhắn gần nhất</span></div> <label style="
                  cursor: pointer;
                  font-size: 0.78rem;
                  font-weight: 600;
                  color: #8b5cf6;
                  display: flex;
                  align-items: center;
                  gap: 8px;
                " title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> 🧬 Nén trí nhớ dài hạn</label> <label style="
                  cursor: pointer;
                  font-size: 0.78rem;
                  font-weight: 600;
                  color: #10b981;
                  display: flex;
                  align-items: center;
                  gap: 8px;
                " title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> 🧠 Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn" style="
                width: 100%;
                margin-top: 8px;
                background: var(--bg-card);
                border: 1px solid var(--border);
                font-size: 0.8rem;
                gap: 6px;
                justify-content: center;
                font-weight: 600;
              " title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio">📚 Kho tri thức</button> <div style="margin-top: 6px"><span class="field-label">🤖 Model chat chính:</span> <select id="model-select" class="modern-select" aria-label="Model chat chính"></select></div> <div style="margin-top: 6px"><span class="field-label">⚡ Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">🔄 Chuẩn — tự xoay key &amp; thử lại</option><option>🌐 Nâng cao — giữ phiên phía Google</option></select></div> <div style="margin-top: 6px"><span class="field-label">🧠 Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div style="margin-top: 6px"><span class="field-label" id="key-pool-label">🔑 Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>🔄 Tự động xoay tua</option></select> <div id="key-pool-hint" style="font-size: 0.7rem; color: var(--text-muted); margin-top: 3px">Chưa có key</div></div> <div class="side-btn-grid" style="margin-top: 10px"><button id="btn-new-session" class="btn primary" style="grid-column: span 2">➕ Thêm phiên mới</button> <button id="btn-rename-session" class="btn">✏️ Đổi tên</button> <button id="btn-delete-session" class="btn danger">🗑️ Xóa</button></div> <div class="side-btn-row" style="margin-top: 6px"><button id="btn-move-up" class="btn" style="flex: 1">⬆️ Lên</button> <button id="btn-move-down" class="btn" style="flex: 1">⬇️ Xuống</button></div> <button id="btn-bulk-edit" class="btn warning" style="margin-top: 6px; width: 100%">🛠️ Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" style="font-size: 0.75rem; color: var(--text-muted); font-weight: 500">0 tin nhắn</div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action" style="
                background: linear-gradient(135deg, #0284c7, #2563eb);
                border: none;
                box-shadow: 0 2px 6px rgba(2, 132, 199, 0.35);
              " title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action" style="
                display: none;
                background: linear-gradient(135deg, #ec4899, #f43f5e);
                border: none;
                box-shadow: 0 2px 6px rgba(244, 63, 94, 0.35);
              " title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max">🐶 💊</button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg></button></div></div></aside>`);
function Mu(e) {
  var t = Tu(), r = S(T(t), 2), n = S(T(r), 2), i = S(T(n), 6), s = S(T(i), 4), a = T(s), l = T(a);
  l.value = l.__value = "tavily";
  var o = S(l);
  o.value = o.__value = "serper", E(a), E(s), $e(12), E(i);
  var v = S(i, 2), h = S(v, 4), u = S(T(h), 2), p = T(u);
  p.value = p.__value = "stream";
  var f = S(p);
  f.value = f.__value = "interactions", E(u), E(h);
  var _ = S(h, 2), b = S(T(_), 2), d = T(b);
  d.value = d.__value = "minimal";
  var w = S(d);
  w.value = w.__value = "low";
  var m = S(w);
  m.value = m.__value = "medium";
  var $ = S(m);
  $.value = $.__value = "high", E(b), E(_);
  var x = S(_, 2), D = S(T(x), 2), G = T(D);
  G.value = G.__value = "auto", E(D), $e(2), E(x), $e(6), E(n), E(r);
  var j = S(r, 2), H = S(T(j), 2), F = T(H), ue = S(F, 2);
  $e(2), E(H), E(j), E(t), N("click", v, () => window.openKnowledgeModal?.()), N("click", F, () => window.openCloudSyncModal?.()), N("click", ue, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), V(e, t);
}
sr(["click"]);
var Au = /* @__PURE__ */ se(`<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg></button> <div style="display: flex; align-items: center; gap: 6px; white-space: nowrap"><span style="font-size: 1.05rem; font-weight: 700; color: var(--primary); white-space: nowrap">Jarvis AI</span> <span class="pulse-dot" title="Hệ thống trực tuyến"></span> <span class="mobile-hidden" style="
                  font-size: 0.68rem;
                  background: linear-gradient(135deg, #0284c7, #2563eb);
                  color: white;
                  padding: 2px 7px;
                  border-radius: 10px;
                  font-weight: 700;
                  letter-spacing: 0.02em;
                ">v3.3 Mobile</span></div></div> <div class="header-right"><button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)">☁️ <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" style="font-size: 0.68rem; opacity: 0.88; font-weight: 400; margin-left: 2px"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)">🧠 <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối">🌙 <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)"><svg class="icon icon-sm" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="mobile-hidden" style="
                  font-family: monospace;
                  background: var(--input-bg);
                  padding: 1px 4px;
                  border-radius: 3px;
                  border: 1px solid var(--border);
                  font-size: 0.7rem;
                ">Ctrl+K</kbd></button> <div class="header-more-wrap" style="position: relative; display: inline-flex; align-items: center"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" style="padding: 5px 8px"><span style="font-size: 1.1rem; line-height: 1">…</span></button> <div id="header-more-panel" class="header-more-panel" style="display: none"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)">🌐 <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)">🌅 <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)">🎙️ <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key"><span id="key-quota-dot" style="width: 8px; height: 8px; border-radius: 50%; background: #10b981; display: inline-block"></span> <span id="key-quota-label" style="color: var(--text-main)">🔑 Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)">📝 <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search" style="margin-top: 6px"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn" style="width: 32px; height: 32px" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px"><strong style="font-size: 0.82rem; color: var(--primary)">📎 Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger" style="padding: 3px 10px; font-size: 0.75rem">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" style="font-size: 0.82rem; margin-top: 6px; color: var(--primary)"></div></div> <div class="token-counter-bar" style="display: none"><span>⏱️ Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div style="
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 6px 10px;
                border-radius: var(--radius-full);
                background: rgba(234, 179, 8, 0.12);
                border: 1px solid rgba(234, 179, 8, 0.45);
                color: var(--text-main);
                font-size: 0.78rem;
                line-height: 1.35;
              "><span style="font-size: 1rem">⚠️</span> <span id="rag-error-warning-text" style="flex: 1">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" style="
                  background: var(--primary);
                  color: #fff;
                  border: none;
                  border-radius: 6px;
                  padding: 2px 8px;
                  font-size: 0.72rem;
                  font-weight: 600;
                  cursor: pointer;
                  margin-left: 6px;
                " title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" style="
                display: none;
                margin-top: 6px;
                padding: 6px 10px;
                border-radius: var(--radius-md);
                background: var(--bg-card);
                border: 1px solid var(--border);
                color: var(--text-secondary);
                font-size: 0.72rem;
                line-height: 1.4;
                max-width: 340px;
              "></div></div> <div class="input-tools-scroll"><label class="tool-chip" for="file-upload" style="cursor: pointer" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple="" style="display: none"/> <button id="btn-toggle-session-memory" class="tool-chip" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)" style="border-color: #3b82f6; color: #3b82f6; font-weight: 600">💬 Ngữ cảnh: <strong id="session-memory-state" style="color: var(--success)">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này" style="border-color: #10b981; color: #10b981; font-weight: 600">🧠 Trí nhớ RAG: <strong id="rag-memory-state" style="color: var(--success)">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio">📚 Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip" style="border-color: #8b5cf6; color: #8b5cf6; font-weight: 600" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)">🎙️ Studio TTS</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary" type="button" style="
                  padding: 3px 9px;
                  font-size: 0.72rem;
                  border-radius: var(--radius-full);
                  display: none;
                  background: var(--primary);
                  color: #fff;
                " title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay ⚡</button> <button id="btn-stop-hands-free" class="btn" type="button" style="
                  padding: 3px 9px;
                  font-size: 0.72rem;
                  background: rgba(239, 68, 68, 0.2);
                  color: #ef4444;
                  border: 1px solid rgba(239, 68, 68, 0.3);
                  border-radius: var(--radius-full);
                " title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)">🎙️</button></div></div>`, 1);
function Cu(e) {
  var t = Au(), r = Pr(t), n = S(T(r), 2), i = T(n), s = S(i, 2), a = S(s, 2), l = S(a, 6), o = T(l), v = S(o, 2), h = T(v), u = S(h, 2), p = S(u, 2);
  $e(6), E(v), E(l), E(n), E(r);
  var f = S(r, 10), _ = S(T(f), 2), b = S(T(_), 8), d = S(b, 2);
  E(_), $e(6), E(f), N("click", i, () => window.openCloudSyncModal?.()), N("click", s, () => window.startLiveVoiceCall?.()), N("click", a, () => window.openKnowledgeModal?.()), N("click", o, () => window.toggleHeaderMore?.()), N("click", h, () => window.openLiveTranslateModal?.()), N("click", u, () => window.openDailyBriefing?.()), N("click", p, () => window.openTTSStudioModal?.()), N("click", b, () => window.openKnowledgeModal?.()), N("click", d, () => window.openTTSStudioModal?.()), V(e, t);
}
sr(["click"]);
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
function Pu(e) {
  const t = [], r = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let n;
  for (; n = r.exec(e); ) t.push(n[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function Ya(e) {
  const t = Pu(String(e));
  let r = 0;
  const n = () => t[r], i = () => t[r++];
  function s() {
    const u = n();
    if (u === "(") {
      i();
      const f = v();
      if (i() !== ")") throw new Error("Thiếu đóng ngoặc");
      return f;
    }
    if (u === void 0 || !/^[0-9.]+$/.test(u)) throw new Error(`Token lạ: ${u}`);
    i();
    const p = Number(u);
    if (!Number.isFinite(p)) throw new Error("Số không hợp lệ");
    return p;
  }
  function a() {
    return n() === "-" ? (i(), -a()) : n() === "+" ? (i(), a()) : l();
  }
  function l() {
    const u = s();
    return n() === "^" ? (i(), Math.pow(u, a())) : u;
  }
  function o() {
    let u = a();
    for (; n() === "*" || n() === "/" || n() === "%"; ) {
      const p = i(), f = a();
      p === "*" ? u *= f : p === "/" ? u /= f : u %= f;
    }
    return u;
  }
  function v() {
    let u = o();
    for (; n() === "+" || n() === "-"; ) {
      const p = i(), f = o();
      u = p === "+" ? u + f : u - f;
    }
    return u;
  }
  const h = v();
  if (r < t.length) throw new Error("Biểu thức còn dư");
  return h;
}
function Xa(e = {}) {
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
      value: Ya(r)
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
  createDefaultRegistry: Xa,
  safeCalc: Ya
});
function ji(e = []) {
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
function Za(e) {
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
async function Qa(e = {}) {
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
  const o = typeof n.list == "function" ? n.list() : [], v = a || ji(o), h = [];
  let u = [
    ...l,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), p = 0;
  for (let f = 1; f <= Math.max(1, i); f++) {
    const _ = `${v}

${u}`;
    let b;
    try {
      b = await r(_);
    } catch (x) {
      return h.push({
        step: f,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${x?.message || x}`
      }), s?.(h[h.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: h
      };
    }
    const d = Za(b);
    if (!d) {
      if (p++, u += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, p >= 2) return {
        done: !1,
        answer: "LLM không trả JSON hợp lệ sau khi nhắc nhở",
        steps: h,
        rawReply: b
      };
      continue;
    }
    if (d.action === "final" || d.action !== "tool" && d.answer) {
      const x = d.answer ?? "";
      return h.push({
        step: f,
        tool: null,
        ok: !0,
        result: x,
        final: !0
      }), s?.(h[h.length - 1], { goal: t }), {
        done: !0,
        answer: x,
        steps: h
      };
    }
    const w = d.name;
    if (!w) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: h
    };
    const m = await n.execute(w, d.arguments || {});
    p = m.ok ? 0 : p + 1;
    const $ = {
      step: f,
      tool: w,
      args: d.arguments || {},
      ok: !!m.ok,
      result: m.ok ? m.result : m.error
    };
    if (h.push($), s?.($, { goal: t }), u += `
Kết quả công cụ [${w}]: ${JSON.stringify(m).slice(0, 4e3)}`, p >= 3) return {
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
  buildSystemPrompt: ji,
  extractJsonAction: Za,
  runAgent: Qa
});
var el = "jarvis_mcp_servers";
function Bi() {
  try {
    const e = localStorage.getItem(el), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((r) => r && r.url) : [];
  } catch {
    return [];
  }
}
function tl(e) {
  try {
    return localStorage.setItem(el, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch {
    return !1;
  }
}
function Nu(e = {}) {
  const { getClient: t } = e, r = Bi();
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
  loadMcpServers: Bi,
  saveMcpServers: tl,
  createMcpHandlers: Nu
});
function Ms(e) {
  const t = e ?? document.getElementById("svelte-root");
  return t ? Kt(eu, { target: t }) : null;
}
function As(e) {
  const t = e ?? document.getElementById("composer-root");
  return t ? Kt(mu, { target: t }) : null;
}
function Cs(e) {
  const t = e ?? document.getElementById("sidebar-root");
  return t ? Kt(Mu, { target: t }) : null;
}
function Ps(e) {
  const t = e ?? document.getElementById("chat-view-root");
  return t ? Kt(Cu, { target: t }) : null;
}
function Ns(e) {
  const t = e ?? document.getElementById("side-panel-root");
  if (!t) return null;
  const r = Kt(Eu, { target: t }), n = () => {
    t.style.setProperty("--panel-width", U.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", U.state.rightPanelOpen), t.setAttribute("aria-hidden", U.state.rightPanelOpen ? "false" : "true");
  };
  return n(), Va(n), r;
}
if (typeof window < "u") {
  let r = function() {
    const n = document.getElementById("btn-toggle-side-panel");
    if (!n) return;
    const i = () => {
      const s = U.state.rightPanelOpen;
      n.setAttribute("aria-pressed", s ? "true" : "false"), n.classList.toggle("active", s);
    };
    n.addEventListener("click", () => U.toggleRightPanel()), Va(i), i();
  };
  window.appConfirm = (n) => Ss("confirm", String(n ?? "")).then((i) => i === !0), window.appPrompt = (n, i) => Ss("prompt", String(n ?? ""), i).then((s) => typeof s == "string" ? s : null), window.JarvisUI = {
    toggleRightPanel: () => U.toggleRightPanel(),
    setRightPanelOpen: (n) => U.setRightPanelOpen(n),
    setRightPanelWidth: (n) => U.setRightPanelWidth(n),
    setPanelTab: (n) => U.setPanelTab(n),
    setComposerSending: (n) => U.setComposerSending(n),
    pushAgentTrace: (n) => U.pushAgentTrace(n),
    clearAgentTrace: () => U.clearAgentTrace(),
    getSnapshot: () => vu()
  }, window.mountJarvisIsland = Ms, window.mountJarvisComposer = As, window.mountJarvisSidePanel = Ns, window.mountJarvisSidebar = Cs, window.mountJarvisChatView = Ps;
  const e = Xa({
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
    runAgent: (n) => Qa({
      registry: e,
      ...n
    }),
    systemPrompt: () => ji(e.list()),
    mcpServers: () => Bi(),
    setMcpServers: (n) => tl(n)
  };
  const t = () => {
    document.getElementById("svelte-root") && Ms(), document.getElementById("sidebar-root") && Cs(), document.getElementById("chat-view-root") && Ps(), document.getElementById("composer-root") && As(), document.getElementById("side-panel-root") && Ns(), r();
  };
  document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  Ps as mountJarvisChatView,
  As as mountJarvisComposer,
  Ms as mountJarvisIsland,
  Ns as mountJarvisSidePanel,
  Cs as mountJarvisSidebar
};
