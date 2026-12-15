var Ns = Array.isArray, pl = Array.prototype.indexOf, tr = Array.prototype.includes, un = Array.from, Fi = Object.keys, cn = Object.defineProperty, xt = Object.getOwnPropertyDescriptor, gl = Object.getOwnPropertyDescriptors, ml = Object.prototype, wl = Array.prototype, Os = Object.getPrototypeOf, Gi = Object.isExtensible, Mt = () => {
};
function yl(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Rs() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
function mr(e) {
  "@babel/helpers - typeof";
  return mr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, mr(e);
}
function bl(e, t) {
  if (mr(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t || "default");
    if (mr(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function kl(e) {
  var t = bl(e, "string");
  return mr(t) == "symbol" ? t : t + "";
}
function q(e, t, r) {
  return (t = kl(t)) in e ? Object.defineProperty(e, t, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = r, e;
}
var Cc = 1 << 24, Ke = 1024, Fe = 2048, ve = 4096, ui = 8192, Is = 16384, ci = 32768, Dn = 1 << 25, fn = 65536, Pc = 1 << 17, Nc = 1 << 18, rr = 1 << 19, xl = 1 << 20, At = 1 << 25, Ui = 1 << 21, fi = 1 << 22, Lt = 1 << 23, $l = 1 << 27, Wt = 1 << 26, jr = /* @__PURE__ */ Symbol("$state"), Ls = /* @__PURE__ */ Symbol("component"), Sl = /* @__PURE__ */ Symbol("legacy props"), El = /* @__PURE__ */ Symbol("proxy path"), Hn = /* @__PURE__ */ Symbol("attributes"), Jn = /* @__PURE__ */ Symbol("class"), Tl = /* @__PURE__ */ Symbol("style"), zr = /* @__PURE__ */ Symbol("text"), pr = /* @__PURE__ */ Symbol("form reset");
var Kn = new class extends Error {
  constructor(...t) {
    super(...t), q(this, "name", "StaleReactionError"), q(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), Ml = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var Al = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, mt = {}, ae = /* @__PURE__ */ Symbol("uninitialized");
function Cl() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function dn(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Pl() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var N = !1;
function $e(e) {
  N = e;
}
var W;
function me(e) {
  if (e === null)
    throw dn(), mt;
  return W = e;
}
function vn() {
  return me(/* @__PURE__ */ Ue(W));
}
function M(e) {
  if (N) {
    if (/* @__PURE__ */ Ue(W) !== null)
      throw dn(), mt;
    W = e;
  }
}
function Be(e = 1) {
  if (N) {
    for (var t = e, r = W; t--; ) r = /* @__PURE__ */ Ue(r);
    W = r;
  }
}
function Fr(e = !0) {
  for (var t = 0, r = W; ; ) {
    if (Ve(r) === 8) {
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
function di(e) {
  if (!e || Ve(e) !== 8)
    throw dn(), mt;
  return Dt(e) ?? "";
}
function qs(e) {
  return e === this.v;
}
function js(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function zs(e) {
  return !js(e, this.v);
}
function Ws(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function Nl(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Ol(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Rl() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Il(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Ll() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ql() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Bs() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function jl() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function zl() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Wl() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Bl() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var D = !1, vi = !1;
var Y = !1, Et = [];
function Ds() {
  var e = Et;
  Et = [], yl(e);
}
function wt(e) {
  if (Et.length === 0 && !gr) {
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
var Hl = ~(Fe | ve | Ke);
function de(e, t) {
  e.f = e.f & Hl | t;
}
function Er(e) {
  (e.f & 512) !== 0 || e.edges === null ? de(e, Ke) : de(e, ve);
}
var ie = null;
function Qt(e) {
  ie = e;
}
function Tr(e, t = !1, r) {
  ie = {
    p: ie,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: L,
    l: vi && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function Mr(e) {
  var t = ie, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) va(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, ie = t.p, hi(e);
}
function hi(e = {}) {
  return cn(e, Ls, { value: !0 }), e;
}
function Ar() {
  return !vi || ie !== null && ie.l === null;
}
var y = null;
function Hs(e) {
  y = e;
}
var Gr = 0, Wr = [];
function st(e) {
  var t = y;
  return y = e, Gr += 1, N && e !== null && ($e(!1), Wr.push(Gr)), t;
}
function at(e) {
  Wr[Wr.length - 1] === Gr && (Wr.pop(), $e(!0)), Gr -= 1, y = e;
}
function Js(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function _i(e, t) {
  Js(e, t), t.add(e);
}
function R(e, t, r) {
  Js(e, t), t.set(e, r);
}
function k(e, t, r) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : r;
  throw new TypeError("Private element is not present on this object");
}
function z(e, t, r) {
  return e.set(k(e, t), r), r;
}
function u(e, t) {
  return e.get(k(e, t));
}
function Jl(e, t, r, n) {
  var i = L, s = t.map(Ar() ? pi : Fs);
  if (!D) {
    n(s);
    return;
  }
  var a = e.filter((h) => !h.settled);
  if (a.length > 0) {
    var l = Kl(), o = Ks();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((h) => h.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        l(a[0].run.get_batch());
        try {
          v();
        } catch (h) {
          He(h, i);
        }
        Fn();
      }
    }).finally(o);
  } else v();
  function v() {
    if (!e.some((_) => _.failed)) {
      if (r.length === 0) {
        n(s);
        return;
      }
      var h = r.map((_) => /* @__PURE__ */ Ul(_)), c = null;
      gn(() => {
        for (var _ of h) if (Vl(_)) {
          g(_);
          return;
        }
        c !== null ? E.revalidate_branch(c) : c = be(() => {
          try {
            n([...s, ...h]);
          } catch (d) {
            He(d, i);
          }
        });
      }, fn);
    }
  }
}
function Kl() {
  var e = L, t = I, r = ie, n = E, i = Y ? y : null;
  if (0) var s;
  return function(l = n) {
    Ge(e), Se(t), Qt(r), Y && Hs(i), l !== null && (e.f & 16384) === 0 && xe(l).activate();
  };
}
var Fl = !1;
function Fn(e = !0) {
  Fl = !1, Ge(null), Se(null), Qt(null), Y && Hs(null), e && E?.deactivate();
}
var Gl = null;
function Ks() {
  var e = L, t = e.b, r = xe(E);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), xe(r).decrement(e);
  };
}
function xe(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function pi(e) {
  var t = 2 | Fe;
  return L !== null && (L.f |= rr), {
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
    parent: L,
    ac: null
  };
}
var je = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Ul(e, t, r, n) {
  var i = kr(ae);
  i.f |= fi;
  var s = /* @__PURE__ */ new Set(), a = Gl, l = a && E, o = a && [];
  function v(h = !1) {
    var c = o;
    if (c !== null) {
      o = h ? null : [], h && (l = null);
      for (const _ of c) _();
    }
  }
  return qo(() => {
    var h = L, c = Rs();
    try {
      var _ = e();
      if (_ === ae) return;
      var d = Promise.resolve(_), p = pe?.signal;
      d.then((m) => {
        Fn(), p?.aborted || c.resolve(m);
      }, (m) => {
        Fn(), !(p?.aborted || m === Kn && a === null) && c.reject(m === Kn ? je : m);
      });
    } catch (m) {
      c.reject(m);
    }
    var b = E, f = Ks();
    b.async_deriveds.get(h)?.reject(je), s.add(c), b.async_deriveds.set(h, c);
    const w = (m, $ = void 0) => {
      if (o !== null && $ !== je && (l ?? (l = b), xe(b) !== xe(l))) {
        o.push(() => {
          var B = (h.f & 16384) !== 0 || (b.linked ? b.async_deriveds.get(h) !== c : !xe(b).linked);
          w(m, B ? je : $);
        });
        return;
      }
      if (f(), s.delete(c), $) {
        if (o !== null && l !== null && (s.size > 0 || $ === je) && xe(l) === xe(b) && xe(b).async_deriveds.get(h) === c) {
          l = null, v();
          return;
        } else if ($ === je) return;
      }
      var x = i.equals(m) && !$ && (i.f & 8388608) === 0;
      xe(b).capture(i, $ ?? m, x, !!$), a !== null && (a.switch(b), a.continued.push(() => v(!0)), a = null), n?.($), n = void 0;
    };
    c.promise.then(w, (m) => w(null, m || "unknown"));
  }), $i(() => {
    n?.(je), n = void 0;
    for (const h of s) h.reject(je);
    o !== null && queueMicrotask(() => v(!0));
  }), i;
}
function Vl(e) {
  return (C?.get(e) ?? e).v === ae;
}
// @__NO_SIDE_EFFECTS__
function Ct(e) {
  const t = /* @__PURE__ */ pi(e);
  return D || ya(t), t;
}
// @__NO_SIDE_EFFECTS__
function Fs(e) {
  const t = /* @__PURE__ */ pi(e);
  return t.equals = zs, t;
}
function Yl(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) he(t[r]);
  }
}
function hn(e) {
  var t = L, r = e.parent;
  if (!Xe && r !== null && e.v !== ae && (r.f & 24576) !== 0)
    return Cl(), Er(e), e.v;
  Ge(r);
  var n = br;
  try {
    return Yl(e), Sa(e);
  } finally {
    Ge(t);
  }
}
function wr(e) {
  var t = e;
  if (yn(t)) {
    var r = re?.records, n = r?.get(t);
    n !== void 0 && nn(n.deps, n.dv) ? (r.delete(t), Ma(t, n)) : hn(t);
  }
}
function Ur(e) {
  var t = we, r = t.get(e);
  if (r !== void 0 || ge !== null && (e.f & 512) === 0 && (r = Ko(e), r !== void 0))
    return r;
  var n = $r, i = re, s = C.get(e), a = s ?? e, l = s === void 0 ? (e.f & Wt) !== 0 : s.assigned, o = i.get_record(e);
  return l && !Ai((o ?? e).deps, a.wv) ? r = a : o !== void 0 && nn(o.deps, o.dv) ? r = o : s === void 0 && !l && e.dv !== null && nn(e.deps, e.dv) ? r = e : (hn(e), r = i.records?.get(e) ?? e), (e.f & 512) !== 0 ? t.set(e, r) : ge !== null && Fo(e, r, n), r;
}
function Xl(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), Pi(t), t.fn !== null && (t.teardown = Mt), Ni(t), Ei(t));
}
function Gs(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && er(t);
}
var Us, ue = null, $t = null, E = null, Br = null, te = null;
function Gn(e) {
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
function Vs(e) {
  for (var t = te; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var C = null, we = null, re = null, Un = null, Dr = /* @__PURE__ */ new Set(), qt = /* @__PURE__ */ new Set(), gr = !1, yr = null, Vr = null, Ys = 0;
var bt = null, Tn = 0, Zl = 1, Yr = null, Vn = /* @__PURE__ */ new WeakMap(), Mn = /* @__PURE__ */ new WeakMap(), _e = /* @__PURE__ */ new WeakMap(), tt = /* @__PURE__ */ new WeakMap(), vr = /* @__PURE__ */ new WeakMap(), nt = /* @__PURE__ */ new WeakMap(), et = /* @__PURE__ */ new WeakMap(), Vt = /* @__PURE__ */ new WeakMap(), Ft = /* @__PURE__ */ new WeakMap(), An = /* @__PURE__ */ new WeakMap(), cr = /* @__PURE__ */ new WeakMap(), T = /* @__PURE__ */ new WeakSet(), lt = class Xs {
  constructor() {
    _i(this, T), q(this, "id", Zl++), q(this, "started", !1), q(this, "linked", !0), q(this, "prev", null), q(this, "next", null), q(this, "async_deriveds", /* @__PURE__ */ new Map()), q(this, "current", /* @__PURE__ */ new Map()), q(this, "previous", /* @__PURE__ */ new Map()), q(this, "records", null), q(this, "folded", []), R(this, Vn, /* @__PURE__ */ new Map()), R(this, Mn, /* @__PURE__ */ new Map()), R(this, _e, /* @__PURE__ */ new Map()), R(this, tt, []), R(this, vr, null), R(this, nt, /* @__PURE__ */ new Map()), R(this, et, []), R(this, Vt, /* @__PURE__ */ new Set()), R(this, Ft, /* @__PURE__ */ new Set()), q(this, "is_fork", !1), q(this, "merged", null), q(this, "merge_requests", /* @__PURE__ */ new Set()), R(this, An, !1), R(this, cr, !1), $t === null ? ue = $t = this : ($t.next = this, this.prev = $t), $t = this;
  }
  is_skipped(t) {
    for (var r = t; r !== null; r = r.parent) if (k(T, this, hr).call(this, r)) return !0;
    return !1;
  }
  is_blocked_by(t, r = null) {
    if (!D) return !1;
    for (var n = t; n !== null && n !== r; n = n.parent)
      if (k(T, this, hr).call(this, n) || (n.f & 16512) === 128 && n.b.is_pending) return !1;
    return n === r;
  }
  is_boundary_ready(t) {
    if (!D) return !0;
    for (var r = t; r !== null; r = r.parent) if ((r.f & 24576) !== 0 || k(T, this, hr).call(this, r)) return !1;
    for (var n = ue; n !== null; n = n.next)
      if (!(n !== this && !u(An, n))) {
        for (const i of u(_e, n).keys()) if (this.is_blocked_by(i, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    u(Vt, this).add(t), u(Ft, this).delete(t);
  }
  unskip_effect(t) {
    (u(Vt, this).delete(t) || !u(Ft, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((r) => u(Vt, r).has(t)))) && this.revalidate_branch(t), u(Ft, this).add(t);
  }
  unskip_new_effect(t) {
    u(Ft, this).add(t);
  }
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var n = r.f;
      (n & 24576) === 0 && !k(T, this, hr).call(this, r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, ve), this.revalidate_branch(r));
    }
  }
  capture(t, r, n, i = !1, s = null) {
    var a = this.previous.get(t), l = lo(this, t);
    a === void 0 && (a = l?.previous.get(t), a === void 0 && (t.v !== ae || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Lt) !== 0,
      assigned: (t.f & Wt) !== 0
    }), a !== void 0 && this.previous.set(t, a)), Xe ? Vs(t) : a !== void 0 && (te?.reverted_values.set(t, a), te?.derived_cache.clear());
    var o = {
      v: r,
      wv: n ? t.wv : Mi(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & fi) !== 0
    };
    this.current.set(t, o), Hr && (Pt ?? (Pt = /* @__PURE__ */ new Set())).add(t), C?.set(t, o), n && wn(), we?.delete(t), !this.is_fork && l !== null && l.previous.set(t, o), !this.is_fork && !n && l === null && oo(t, o), n || (bt = null, Tn = 0, this.mark(t, Fe, s), bt = null, ss && br.size > 0 && fo === 0 && vo());
  }
  deactivate() {
    E = Br = C = we = re = null;
  }
  flush() {
    var t = _n(this.previous);
    try {
      if (k(T, this, Yi).call(this), Dr.size > 0) for (const r of Dr)
        Dr.delete(r), r.linked && !u(cr, r) && k(T, r, Yi).call(r);
    } finally {
      Ys = 0, Un = null, yr = null, Vr = null, te = t.parent, this.deactivate();
    }
  }
  discard() {
    k(T, this, ea).call(this, u(Mn, this));
    for (const t of this.async_deriveds.values()) t.reject(je);
    k(T, this, Zr).call(this), u(vr, this)?.resolve();
  }
  commit_writes() {
    D && (z(An, this, !0), k(T, this, no).call(this), this.linked && this.prev !== null && k(T, this, io).call(this));
  }
  increment(t) {
    if (D) {
      var r = u(_e, this).get(t) ?? 0;
      u(_e, this).set(t, r + 1);
    }
  }
  decrement(t) {
    D && (u(tt, this).push(t), !u(cr, this) && (z(cr, this, !0), wt(() => {
      z(cr, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    u(Vn, this).set(t, pt?.size ? pt : null);
  }
  ondiscard(t) {
    u(Mn, this).set(t, pt?.size ? pt : null);
  }
  settled() {
    return (u(vr, this) ?? z(vr, this, Rs())).promise;
  }
  static ensure() {
    if (E === null) {
      const t = E = new Xs();
      Br === null && !gr && wt(() => {
        t.started || t.flush();
      });
    }
    return E;
  }
  activate() {
    if (E = this, re = this, Yr !== this.id && (Yr = null), !D) {
      C = we = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      C = we = null;
      return;
    }
    C = new Map(this.current), we = /* @__PURE__ */ new Map();
    for (let t = ue; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && k(T, t, Qs).call(t, this)) this.folded.push(t);
        else for (const [r, n] of t.previous) !C.has(r) && ((r.f & 2) !== 0 || !r.equals(n.v)) && C.set(r, n);
  }
  get_record(t) {
    for (var r = this.records?.get(t), n = this.folded.length; r === void 0 && n--; ) r = this.folded[n].records?.get(t);
    return r;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null) {
      var s = Ar(), a = i.length;
      if (Tn += a, Tn > 1e5 && bt === null && (bt = /* @__PURE__ */ new Set()), bt !== null) {
        if (bt.has(t)) return;
        bt.add(t);
      }
      for (var l = 0; l < a; l++) {
        var o = i[l], v = o.f;
        if (!(!s && o === L)) {
          var h = (v & Fe) === 0;
          if (ss && (v & 131072) !== 0)
            this.is_fork || (h && de(o, r), br.add(o));
          else if ((v & 2) !== 0) {
            h && de(o, r);
            var c = o;
            we?.delete(c), this.mark(c, ve, n);
          } else if (h) {
            var _ = o;
            (v & 16) !== 0 && Qe !== null && (de(_, r), Qe.add(_)), n !== null ? (de(_, r), n.push(_)) : this.schedule(_, r);
          }
        }
      }
    }
  }
  schedule(t, r) {
    if (Un = t, re !== null && re !== this && t !== I) {
      k(T, this, Xr).call(this, t, (t.f & 2097152) !== 0 ? r : ve);
      return;
    }
    if (Br !== this && I === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        k(T, this, Xr).call(this, t, ve);
        return;
      }
      r = ve;
    }
    k(T, this, ta).call(this, t, r);
  }
};
Us = lt;
function Vi() {
  if (!D) return !1;
  if (this.is_fork) return !0;
  for (const e of u(_e, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function hr(e) {
  return u(Vt, this).has(e) || (e.f & 33554432) !== 0 && !u(Ft, this).has(e);
}
function Ql() {
  var e = [];
  for (const i of u(et, this))
    if (!((i.f & 16384) !== 0 || (i.f & 6144) === 0)) {
      for (var t = i, r = !1; t.parent !== null; ) {
        t = t.parent;
        var n = t.f;
        if ((n & 96) !== 0) {
          if ((n & 1024) === 0) {
            r = !0;
            break;
          }
          t.f ^= Ke;
        }
      }
      r || e.push(t);
    }
  return z(et, this, []), e;
}
function Yi() {
  for (var e = this; e !== null; ) e = k(T, e, eo).call(e);
}
function eo() {
  if (E = Br = this, u(tt, this).length > 0) {
    for (const d of u(tt, this)) {
      var e = u(_e, this).get(d) ?? 0;
      e <= 1 ? u(_e, this).delete(d) : u(_e, this).set(d, e - 1);
    }
    u(tt, this).length = 0;
  }
  if (te?.derived_cache.clear(), D && this.started && Yr !== this.id && k(T, this, Zs).call(this, this.current.keys()), this.started = !0, Yr = this.id, u(nt, this).size > 0) {
    for (const [d, p] of u(nt, this)) k(T, this, ta).call(this, d, p);
    u(nt, this).clear();
  }
  this.activate();
  for (var t = yr = [], r = [], n = Vr = []; u(et, this).length > 0; ) {
    Ys++ > 1e3 && (k(T, this, Zr).call(this), so());
    for (const d of k(T, this, Ql).call(this)) try {
      k(T, this, to).call(this, d, t, r);
    } catch (p) {
      throw Yn(d, !0), k(T, this, Vi).call(this) || this.discard(), p;
    }
    if (u(et, this).length > 0) {
      for (const d of r) u(et, this).push(d);
      for (const d of t) u(et, this).push(d);
      r.length = 0, t.length = 0;
    }
  }
  if (E = null, n.length > 0) {
    var i = Us.ensure();
    for (const d of n) (d.f & 1024) === 0 && i.schedule(d, ve);
  }
  if (yr = null, Vr = null, this.merge_requests.size > 0) {
    const d = Array.from(this.merge_requests, xe).filter((p) => p !== this && p.linked && !p.is_fork).sort((p, b) => p.id - b.id);
    if (this.merge_requests.clear(), d.length > 0) {
      k(T, this, Jt).call(this, r), k(T, this, Jt).call(this, t);
      for (var s = this, a = d.length; a--; ) {
        var l = d[a];
        l !== s && (k(T, l, Xi).call(l, s), s = l);
      }
      return s;
    }
  }
  if (k(T, this, Vi).call(this)) {
    k(T, this, Jt).call(this, r), k(T, this, Jt).call(this, t);
    for (const d of u(Vt, this)) Yn(d);
    return n.length > 0 ? E : null;
  }
  const o = k(T, this, ro).call(this);
  if (o)
    return k(T, this, Jt).call(this, r), k(T, this, Jt).call(this, t), k(T, o, Xi).call(o, this), o;
  if (D && qt.size > 0)
    for (const d of qt) d.is_ready(this) && (d.reveal(), d.queue_effects(t));
  k(T, this, ra).call(this, !0), k(T, this, ea).call(this, u(Vn, this));
  var v = Hr, h = Pt;
  try {
    Hr = !0;
    var c = Qi(r);
    Y && Zi !== null && Zi(), Qi(t, c);
  } finally {
    Hr = v, Pt = h;
  }
  u(vr, this)?.resolve();
  var _ = E;
  if (u(_e, this).size === 0 && (u(et, this).length === 0 || _ !== null) && k(T, this, Zr).call(this), D && this.commit_writes(), _ !== null && te !== null)
    for (const [d, p] of te.reverted_values) _.previous.get(d)?.wv !== p.wv && te.reverted_values.delete(d);
  return _;
}
function Zs(e) {
  if (D) {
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
function to(e, t, r) {
  e.f ^= Ke;
  for (var n = e.first; n !== null; ) {
    var i = n.f, s = (i & 96) !== 0;
    if (!(s && (i & 1024) !== 0 || (i & 139264) !== 0 || k(T, this, hr).call(this, n)) && n.fn !== null) {
      s ? n.f ^= Ke : (i & 4) !== 0 ? t.push(n) : D && (i & 16777224) !== 0 ? r.push(n) : yn(n) && er(n);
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
function ro() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && k(T, this, Qs).call(this, e)) return e;
  return null;
}
function Qs(e) {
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
    (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(n, i), e.records?.delete(n), sn(n, t);
  }
  if (e.async_deriveds.clear(), u(_e, e).size > 0) {
    for (const [n, i] of u(_e, e)) u(_e, this).set(n, (u(_e, this).get(n) ?? 0) + i);
    u(_e, e).clear();
  }
  if (u(tt, e).length > 0) {
    for (const n of u(tt, e)) u(tt, this).push(n);
    u(tt, e).length = 0;
  }
  if (u(nt, e).size > 0) {
    for (const [n, i] of u(nt, e)) k(T, this, Xr).call(this, n, i);
    u(nt, e).clear();
  }
  const r = () => e.discard();
  this.oncommit(r), this.ondiscard(r), e.merged = this, k(T, e, Zr).call(e);
}
function Xr(e, t) {
  (t === 2048 || u(nt, this).get(e) !== 2048) && u(nt, this).set(e, t);
}
function Jt(e) {
  for (var t = 0; t < e.length; t += 1) {
    var r = e[t], n = r.f & (Fe | ve);
    n !== 0 && (k(T, this, Xr).call(this, r, r.dv === null ? ve : n), de(r, Ke));
  }
}
function no() {
  if (D) {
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
          n && e ? i.discard() : t.length > 0 && (k(T, i, Zs).call(i, t), Dr.add(i));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function ea(e) {
  bn(() => {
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
function ta(e, t) {
  (e.f & 2048) === 0 && de(e, t), u(et, this).push(e);
}
function ra(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [n, i] of t) {
      if ((n.f & 16386) === 0) {
        var r = (n.f & 4194304) !== 0 && Xn(i) && !Xn(n);
        if (e && !r && (Ma(n, i), (n.f & 4194304) !== 0))
          for (let s = ue; s !== null; s = s.next) s !== this && !s.records?.has(n) && s.async_deriveds.get(n)?.reject(je);
        Zo(n);
      }
      sn(n, i);
    }
  }
}
function io() {
  if (D) {
    var e = this.prev, t = ue;
    e.next = this.next, this.next === null ? $t = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = ue = this, this.id = t.id - 1;
  }
}
function Zr() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? ue = t : e.next = t, t === null ? $t = e : t.prev = e, this.linked = !1, k(T, this, ra).call(this);
  }
}
var Zi = null;
function gi(e) {
  var t = gr, r = re !== E ? re : null;
  gr = !0;
  try {
    var n;
    for (e && (gi(), n = e()); ; ) {
      if (Dl(), E === null) return n;
      E.flush();
    }
  } finally {
    gr = t, re = r;
  }
}
function so() {
  if (0) {
    var e;
    for (const r of E.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    Ll();
  } catch (r) {
    He(r, Un);
  }
}
var Hr = !1, Pt = null, Qe = null, pt = null;
function ao(e) {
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
    if ((i.f & 24576) === 0 && !E?.is_skipped(i) && !ao(i) && yn(i)) {
      Qe = /* @__PURE__ */ new Set();
      var s = xr;
      if (er(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && _a(i), Qe?.size > 0) {
        var a = te;
        t !== null && _n(t);
        var l = pt;
        pt = new Map(t);
        try {
          for (const v of Qe) {
            if ((v.f & 24576) !== 0 || E?.is_skipped(v)) continue;
            const h = [v];
            let c = v.parent;
            for (; c !== null; )
              Qe.has(c) && (Qe.delete(c), h.push(c)), c = c.parent;
            for (let _ = h.length - 1; _ >= 0; _--) {
              const d = h[_];
              (d.f & 24576) !== 0 || E?.is_skipped(d) || er(d);
            }
          }
        } finally {
          pt = l, Qe?.clear(), te = a;
        }
      }
      if (xr !== s && E !== null && Pt !== null) for (const v of Pt) {
        var o = E.current.get(v);
        o !== void 0 && o.wv > s && (t ?? (t = /* @__PURE__ */ new Map())).set(v, o);
      }
    }
    Pt?.clear();
  }
  return Qe = null, t;
}
function lo(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function oo(e, t) {
  wn(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Lt : e.f & ~Lt, (e.f & 2) !== 0 && (e.f |= Wt, Er(e));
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
    de(e, Ke);
    for (var r = e.first; r !== null; )
      Yn(r, t), r = r.next;
  }
}
function es(e, t) {
  return e.label = t, co(e.v, t), e;
}
function co(e, t) {
  var r;
  try {
    r = e?.[El];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var br = /* @__PURE__ */ new Set();
var fo = 0;
function kr(e, t) {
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
  const r = kr(e, t);
  return ya(r), r;
}
// @__NO_SIDE_EFFECTS__
function mi(e, t = !1, r = !0) {
  const n = kr(e);
  if (t || (n.equals = zs), vi && r && ie !== null && ie.l !== null) {
    var i;
    ((i = ie.l).s ?? (i.s = [])).push(n);
  }
  return n;
}
function Jr(e) {
  I !== null && (!Ce || (I.f & 131072) !== 0) && Ar() && (I.f & 4325394) !== 0 && (Oe === null || !Oe.has(e)) && Wl();
}
function P(e, t, r = !1) {
  return Jr(e), vt(e, t, r);
}
function vt(e, t, r = !1) {
  let n = r ? ht(t) : t;
  return Qr(e, n, Vr);
}
function Qr(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = C?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = lt.ensure();
    (e.f & 67110914) === 2050 && hn(e), s.capture(e, t, n, !1, r), Ar() && L !== null && (L.f & 1024) !== 0 && (L.f & 96) === 0 && (ke === null ? Ho([e]) : ke.push(e));
  } else Xe && Vs(e);
  return t;
}
function vo() {
  uo(ho);
}
function ho() {
  for (const e of br) {
    (e.f & 1024) !== 0 && de(e, ve);
    let t;
    try {
      t = yn(e);
    } catch {
      t = !0;
    }
    t && er(e);
  }
  br.clear();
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
  if (typeof e != "object" || e === null || jr in e || Ls in e) return e;
  const t = Os(e);
  if (t !== ml && t !== wl) return e;
  var r = /* @__PURE__ */ new Map(), n = Ns(e), i = /* @__PURE__ */ Q(0), s = null, a = Ot, l = (_) => {
    if (Ot === a) return _();
    var d = I, p = Ot;
    Se(null), os(a);
    var b = _();
    return Se(d), os(p), b;
  };
  n && r.set("length", /* @__PURE__ */ Q(e.length, s));
  var o = "";
  let v = !1;
  function h(_) {
    if (!v) {
      v = !0, o = _, es(i, `${o} version`);
      for (const [d, p] of r) es(p, po(o, d));
      v = !1;
    }
  }
  var c = (_, d) => l(() => {
    var p = d?.writable ? d.value : ae, b = /* @__PURE__ */ Q(p, s);
    try {
      b.v = ht(p);
    } catch {
    }
    return b;
  });
  return new Proxy(e, {
    defineProperty(_, d, p) {
      (!("value" in p) || p.configurable === !1 || p.enumerable === !1 || p.writable === !1) && jl(), Jr(i);
      var b = r.get(d);
      return b === void 0 ? l(() => {
        var f = /* @__PURE__ */ Q(p.value, s);
        return r.set(d, f), f;
      }) : vt(b, p.value, !0), !0;
    },
    deleteProperty(_, d) {
      Jr(i);
      var p = r.get(d);
      return p === void 0 && d in _ && (p = c(d, xt(_, d)), r.set(d, p)), p !== void 0 && (vt(p, ae), ts(i)), !0;
    },
    get(_, d, p) {
      if (d === jr) return e;
      var b = r.get(d), f = d in _;
      if (b === void 0 && (!f || xt(_, d)?.writable) && (b = l(() => {
        var m = ht(f ? _[d] : ae), $ = /* @__PURE__ */ Q(m, s);
        return $;
      }), r.set(d, b)), b !== void 0) {
        var w = g(b);
        return w === ae ? void 0 : w;
      }
      return Reflect.get(_, d, p);
    },
    getOwnPropertyDescriptor(_, d) {
      this.has?.(_, d);
      var p = Reflect.getOwnPropertyDescriptor(_, d), b = r.get(d);
      if (b !== void 0) {
        var f = g(b);
        if (f === ae) return;
        if (p && "value" in p) p.value = f;
        else return {
          enumerable: !0,
          configurable: !0,
          value: f,
          writable: !0
        };
      }
      return p;
    },
    has(_, d) {
      if (d === jr) return !0;
      var p = r.get(d), b = p === void 0 && Reflect.has(_, d);
      return p !== void 0 || (L !== null || I !== null) && (!b || xt(_, d)?.writable) ? (p === void 0 && (p = l(() => {
        var f = b ? ht(_[d]) : ae, w = /* @__PURE__ */ Q(f, s);
        return w;
      }), r.set(d, p)), g(p) !== ae) : b;
    },
    set(_, d, p, b) {
      Jr(i);
      var f = r.get(d), w = d in _;
      if (n && d === "length") for (var m = p; m < Cn(f); m += 1) {
        var $ = r.get(m + "");
        $ === void 0 && m in _ && ($ = c(m + "", xt(_, m)), r.set(m + "", $)), $ !== void 0 && vt($, ae);
      }
      var x = xt(_, d);
      if (f === void 0)
        (!w || x?.writable) && (f = c(d, x), vt(f, ht(p)), r.set(d, f));
      else {
        w = Cn(f) !== ae;
        var B = l(() => ht(p));
        vt(f, B);
      }
      if (x?.set && x.set.call(b, p), !w) {
        if (n && typeof d == "string") {
          var F = r.get("length"), j = Number(d);
          Number.isInteger(j) && j >= Cn(F) && vt(F, j + 1);
        }
        ts(i);
      }
      return !0;
    },
    ownKeys(_) {
      g(i);
      var d = Reflect.ownKeys(_).filter((f) => {
        var w = r.get(f);
        return w === void 0 || rs(w) !== ae;
      });
      for (var [p, b] of r) rs(b) !== ae && !(p in _) && d.push(p);
      return d;
    },
    setPrototypeOf() {
      zl();
    }
  });
}
function po(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : _o.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var ns, go;
var na = Bs, ia = Bs;
function mo() {
  if (ns === void 0) {
    ns = window, go = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    na = xt(t, "firstChild").get, ia = xt(t, "nextSibling").get, Gi(e) && (e[Jn] = void 0, e[Hn] = null, e[Tl] = void 0, e.__e = void 0), Gi(r) && (r[zr] = void 0);
  }
}
function en() {
  return y ? y.createText("") : document.createTextNode("");
}
function jt() {
  return y ? y.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function it(e) {
  return y ? y.getFirstChild(e) : na.call(e);
}
// @__NO_SIDE_EFFECTS__
function Ue(e) {
  return y ? y.getNextSibling(e) : ia.call(e);
}
function A(e, t) {
  if (!N) return /* @__PURE__ */ it(e);
  var r = /* @__PURE__ */ it(W);
  if (r === null) r = Re(W, en());
  else if (t && Ve(r) !== 3) {
    var n = en();
    return Bt(r, n), me(n), n;
  }
  return t && yi(r), me(r), r;
}
function pn(e, t = !1) {
  if (!N) {
    var r = /* @__PURE__ */ it(e);
    return yo(r) && Dt(r) === "" ? /* @__PURE__ */ Ue(r) : r;
  }
  if (t) {
    if (Ve(W) !== 3) {
      var n = en();
      return W && Bt(W, n), me(n), n;
    }
    yi(W);
  }
  return W;
}
function _t(e, t = !1) {
  if (!N) return /* @__PURE__ */ it(e);
  var r = A(e, t);
  return M(e), r;
}
function S(e, t = 1, r = !1) {
  let n = N ? W : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ Ue(n);
  if (!N) return n;
  if (r) {
    if (Ve(n) !== 3) {
      var s = en();
      return n === null ? i && bo(i, s) : Bt(n, s), me(s), s;
    }
    yi(n);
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
function sa() {
  return !D && pt === null ? !1 : (L.f & ci) !== 0;
}
function aa(e, t, r) {
  return y ? y.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function zt() {
  return y ? y.createFragment() : document.createDocumentFragment();
}
function wo(e = "") {
  return y ? y.createComment(e) : document.createComment(e);
}
function la(e, t, r = "") {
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
function yi(e) {
  if (y || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Ve(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function yo(e) {
  return y ? !!e && Ve(e) === 8 : e instanceof Comment;
}
function Ve(e) {
  if (e != null) {
    if (y) {
      const t = y.getNodeType(e);
      return Al[t];
    }
    return e.nodeType;
  }
}
function bi(e) {
  return y ? "" : e.nodeName;
}
function oa(e) {
  return y ? y.getLastChild(e) : e.lastChild;
}
function ua(e) {
  return y ? y.getParent(e) : e.parentNode;
}
function Re(e, t) {
  return y ? (y.insert(e, t, null), t) : e.appendChild(t);
}
function Bt(e, t) {
  if (y) {
    var r = y.getParent(e);
    y.insert(r, t, e);
    return;
  }
  e.before(t);
}
function bo(e, t) {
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
function ko(e, t) {
  return y ? (y.remove(t), t) : e.removeChild(t);
}
function xo(e, t) {
  if (y) {
    y.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Dt(e) {
  return y ? y.getText(e) : e.nodeValue;
}
function ca(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function $o(e, t) {
  if (y) {
    ca(y, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function So(e, t) {
  if (y) {
    ca(y, e, "checked", t);
    return;
  }
  e.checked = t;
}
function xi(e, t) {
  return y ? y.getAttribute(e, t) : e.getAttribute(t);
}
function fa(e, t) {
  if (y) {
    y.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function is(e, t) {
  return y ? y.hasAttribute(e, t) : e.hasAttribute(t);
}
function Eo(e, t) {
  y && Ws("innerHTML"), e.innerHTML = t;
}
function To(e, t) {
  return y && Ws("importNode"), document.importNode(e, t);
}
function da(e, t, r, n) {
  if (y) {
    y.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function Mo(e, t, r, n) {
  if (y) {
    y.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function Ao(e, t, r) {
  e.classList.toggle(t, r);
}
function Co(e) {
  var t = L;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  He(e, t);
}
function He(e, t) {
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
function Po(e) {
  L === null && (I === null && Il(e), Rl()), Xe && Ol(e);
}
function No(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Ye(e, t) {
  var r = L;
  r !== null && (r.f & 8192) !== 0 && (e |= ui);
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
    r: y
  }, i = n;
  if ((e & 4) !== 0)
    yr !== null ? yr.push(n) : lt.ensure().schedule(n, Fe);
  else if (t !== null) {
    try {
      er(n);
    } catch (a) {
      throw he(n), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= fn));
  }
  if (i !== null && (i.parent = r, r !== null && No(i, r), I !== null && (I.f & 2) !== 0 && (e & 64) === 0)) {
    var s = I;
    (s.effects ?? (s.effects = [])).push(i);
  }
  return n;
}
function Oo() {
  return I !== null && !Ce;
}
function $i(e) {
  const t = Ye(8, null);
  return de(t, Ke), t.teardown = e, t;
}
function gt(e) {
  Po("$effect");
  var t = L.f;
  if (!I && (t & 32) !== 0 && ie !== null && !ie.i) {
    var r = ie;
    (r.e ?? (r.e = [])).push(e);
  } else return va(e);
}
function va(e) {
  return Ye(4 | xl, e);
}
var ss = !1;
function Ro(e) {
  lt.ensure();
  const t = Ye(64 | rr, e);
  return () => {
    he(t);
  };
}
function Io(e) {
  lt.ensure();
  const t = Ye(64 | rr, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? nr(t, () => {
      he(t), n(void 0);
    }) : (he(t), n(void 0));
  });
}
function Lo(e) {
  return Ye(4, e);
}
function qo(e) {
  return Ye(fi | rr, e);
}
function Si(e, t = 0) {
  return Ye(8 | t, e);
}
function ze(e, t = [], r = [], n = []) {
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
function be(e) {
  return Ye(32 | rr, e);
}
function ha(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Xe, n = mn, i = te, s = I;
    ls(!0), Se(null);
    try {
      t.call(null);
    } catch (a) {
      He(a, e.parent);
    } finally {
      ls(r, n), Gn(i), Se(s);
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
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (zo(e.nodes.start, e.nodes.end), r = !0), e.f |= Dn, Ei(e, t && !r), Ni(e);
    var i = e.nodes && e.nodes.t;
    if (i !== null) for (const a of i) a.stop();
    ha(e);
  } finally {
    Y && at(n);
  }
  e.f ^= Dn, e.f |= Is;
  var s = e.parent;
  s !== null && s.first !== null && _a(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function zo(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Ue(e);
    ki(e), e = r;
  }
}
function _a(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function nr(e, t, r = !0) {
  var n = [];
  e.f |= 256, pa(e, n, !0);
  var i = () => {
    r && he(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var a = te, l = () => {
      if (!--s) {
        var v = te;
        try {
          a && (a.derived_cache.clear(), Gn(a)), i();
        } finally {
          a && Gn(v);
        }
      }
    };
    for (var o of n) o.out(l);
  } else i();
}
function pa(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= ui;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const l of n) (l.is_global || r) && t.push(l);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 64) === 0) {
        var a = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        pa(i, t, a ? r : !1);
      }
      i = s;
    }
  }
}
function tn(e) {
  e.f &= -257, ga(e, !0);
}
function ga(e, t) {
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= ui;
    var r = D && (e.f & 128) !== 0 && e.b?.is_pending;
    ((e.f & 1024) === 0 || r) && lt.ensure().schedule(e, ve);
    for (var n = e.first; n !== null; ) {
      var i = n.next, s = (n.f & 65536) !== 0 || (n.f & 32) !== 0;
      ga(n, s ? t : !1), n = i;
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
        var s = n === i ? null : /* @__PURE__ */ Ue(n);
        Re(t, n), n = s;
      }
    } finally {
      Y && at(r);
    }
  }
}
var Wo = null;
function Bo(e) {
  N && /* @__PURE__ */ it(e) !== null && wi(e);
}
var as = !1;
function ma() {
  as || (as = !0, da(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const t of e.target.elements) t[pr]?.();
    });
  }, { capture: !0 }));
}
function rn(e) {
  var t = I, r = L;
  Se(null), Ge(null);
  try {
    return e();
  } finally {
    Se(t), Ge(r);
  }
}
function Do(e, t, r, n = r) {
  e.addEventListener(t, () => rn(r));
  const i = e[pr];
  i ? e[pr] = () => {
    i(), n(!0);
  } : e[pr] = () => n(!0), ma();
}
var Xe = !1, mn = 0;
function ls(e, t = xr) {
  Xe = e, mn = t;
}
var wa = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, I = null, Ce = !1;
function Se(e) {
  I = e;
}
var L = null;
function Ge(e) {
  L = e;
}
var Oe = null;
function ya(e) {
  I !== null && (!D && (I.f & 2097152) !== 0 || (I.f & 2) !== 0) && (Oe ?? (Oe = /* @__PURE__ */ new Set())).add(e);
}
var ee = null, ye = 0, Nt = null, ke = null;
function Ho(e) {
  ke = e;
}
var xr = 1, Tt = 0, Ot = Tt;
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
function Ko(e) {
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
  return e || wn(), ++xr;
}
function ba(e) {
  return C === null ? (wr(e), e.wv) : (e.f & 2) !== 0 ? Ur(e).wv : (C.get(e) ?? e).wv;
}
function nn(e, t) {
  if (e !== null) {
    Je !== 0 && C !== null && (Je += t.length, Je > 1e5 && (ge ?? (ge = /* @__PURE__ */ new Map())));
    for (var r = 0; r < t.length; r++) if (ba(e[r]) !== t[r]) return !1;
  }
  return !0;
}
function Ai(e, t, r = null) {
  if (e !== null) for (var n = 0; n < e.length; n++) {
    var i = e[n];
    if ((i.f & 2) === 0) {
      if (ba(i) > t) return !0;
      continue;
    }
    var s = i;
    if (C === null ? wr(i) : s = Ur(i), s.wv > t) {
      if (s === i ? (i.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (r === null) r = /* @__PURE__ */ new Set();
      else if (r.has(s)) continue;
      if (Ai(s.deps, t, r)) return !0;
      r.add(s);
    }
  }
  return !1;
}
function ka(e) {
  return (e.f & 4194320) !== 0 && re?.get_record(e) || e;
}
function yn(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Ai(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var r = ka(e), n = r.deps, i = r.dv;
    if (i === null) return !0;
    if (C === null) {
      var s = Je !== 0, a = $r;
      if (s && (Je += i.length, Je > 1e5 && (ge ?? (ge = /* @__PURE__ */ new Map()), (t & 512) === 0 && ge.get(e) === null)))
        return !1;
      for (var l = 0, o = i.length; l < o; l++) {
        var v = n[l];
        if (wr(v), v.wv !== i[l]) return !0;
      }
      s && (t & 514) === 2 && a === $r && ge?.set(e, null);
    } else if (!nn(n, i)) return !0;
  }
  return (t & 512) !== 0 && de(e, Ke), !1;
}
function xa(e, t, r) {
  var n = e.reactions;
  if (n !== null && !(!D && Oe !== null && Oe.has(e)))
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if ((s.f & 2) !== 0) {
        var a = s;
        if (r ?? (r = /* @__PURE__ */ new Set()), r.has(a)) continue;
        r.add(a), xa(a, t, r);
      } else t === s && E.schedule(t, r === void 0 ? Fe : ve);
    }
}
var pe = null, Ie = !1;
function yt(e) {
  Ie && e && rn(() => e.abort(Kn));
}
function sn(e, t, r = !1) {
  if (!(!Ie || !t?.ac)) {
    for (var n = ue; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === re || Ci(E, n)))) return;
    yt(t.ac), t.ac = null;
  }
}
function Go(e, t) {
  var r = E, n = (t & 2) !== 0;
  if (!(n && Xe)) {
    var i = r === null || !r.is_fork;
    sn(e, re?.records?.get(e), !0), (n ? C === null || i && Xn(e) : i) && yt(e.ac);
    for (var s = ue; s !== null; s = s.next) Ci(r, s) && sn(e, s.records?.get(e), !0);
  }
}
function $a(e) {
  yt(e.ac), e.ac = pe;
}
function Xn({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function Ci(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (C === null || t.previous.size === 0 || e.folded.includes(t));
}
function Pi(e) {
  if (!Ie || (e.f & 134217728) === 0) return !1;
  e.f ^= $l, yt(e.ac), e.ac = null;
  for (var t = ue; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (yt(r.ac), r.ac = null);
  }
  return !0;
}
function Uo(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : re !== null && re === E;
}
function Sa(e) {
  const t = E;
  var r = ee, n = ye, i = Nt, s = ke, a = I, l = Oe, o = ie, v = Ce, h = Ot, c = e.f;
  ee = null, ye = 0, Nt = null, ke = null, I = (c & 96) === 0 ? e : null, Oe = null, Qt(e.ctx), Ce = !1, Ot = ++Tt;
  var _ = pe;
  pe = null, Ie && (c & 134217728) !== 0 && Go(e, c);
  try {
    e.f |= Ui;
    var d = e.fn, p = d();
    if (e.f |= ci, us(e, c, p, !1), Ar() && ke !== null && !Ce && (ee !== null || ye > 0) && (e.f & 6146) === 0) for (var b = 0; b < ke.length; b++) xa(ke[b], e);
    if (a !== null && a !== e) {
      if (Tt++, a.deps !== null) for (let m = 0; m < n; m += 1) a.deps[m].rv = Tt;
      if (r !== null) for (const m of r) m.rv = Tt;
      ke !== null && (s === null ? s = ke : s.push(...ke));
    }
    return p;
  } catch (m) {
    var f = m;
    try {
      f = Co(m);
    } finally {
      us(e, c, f, f === m);
    }
    return f;
  } finally {
    var w = pe?.signal;
    Ie && t !== null && w !== void 0 && w.addEventListener("abort", () => {
      if (E !== null) {
        const m = xe(t);
        m !== E && m.linked && !m.is_fork && E.merge_requests.add(m);
      }
    }), e.f ^= Ui, ee = r, ye = n, Nt = i, ke = s, I = a, Oe = l, Qt(o), Ce = v, Ot = h, pe = _;
  }
}
function us(e, t, r, n) {
  var i = e.deps, s = ye + (ee === null ? 0 : ee.length), a = e.dv;
  if ((e.f & 16384) !== 0) {
    yt(pe);
    return;
  }
  if (Ie && pe !== null && (e.f & 134217728) === 0 && (yt(pe), pe = null), (t & 2) !== 0 && Xe) {
    for (var l = 0, o = 0; o < s; o++) {
      var v = o < ye ? i[o] : ee[o - ye];
      l = Math.max(l, Oa(v));
    }
    wa = {
      v: r,
      wv: l,
      e: n,
      assigned: (t & Wt) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && C === null && ue !== null && ue.next !== null && Ta(e, t), ee === null && C === null && a !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var h = 0; h < s; h++) a[h] = i[h].wv;
    a.length !== s && (a.length = s), (t & 2) !== 0 && Ea(e, r, n), Ie && (e.ac || pe) && $a(e);
    return;
  }
  Vo(e, t, s, r, n);
}
function Ea(e, t, r) {
  var n = e.f & ~Wt;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Mi(!0), n = r ? n | Lt : n & ~Lt), e.f = n, Er(e);
}
function Vo(e, t, r, n, i) {
  var s = Uo(t);
  if (C !== null && (t & 2) !== 0) {
    var a = C.get(e);
    a !== void 0 && a.wv !== e.wv && (s = !0);
  }
  var l = e.deps, o = l;
  (ee !== null || ye !== l?.length) && (o = ye === 0 ? ee : l.slice(0, ye).concat(ee ?? []));
  for (var v = !s && C === null && e.dv !== null ? e.dv : [], h = 0; h < r; h++) {
    var c = o[h];
    v[h] = Yo(c), C !== null && (t & 2) !== 0 && (v[h] !== c.wv || (c.f & 1026) === 2) && (s = !0);
  }
  v.length !== r && (v.length = r), !s && C !== null && (t & 2) !== 0 && Ta(e, t);
  var _ = s || Aa(e), d = Oo() && (e.f & 512) !== 0, p = e.edges;
  if (s && p !== null) {
    if (ee !== null) {
      e.edges = p = p.slice();
      for (c of ee) if (!tr.call(p, c)) {
        var b;
        p.push(c), d && ((b = c).reactions ?? (b.reactions = [])).push(e);
      }
    }
  } else if (!_ && p === l) {
    if (p !== null) for (h = ye; h < p.length; h++) an(e, p[h]);
    if (d && ee !== null) {
      var f;
      for (c of ee) ((f = c).reactions ?? (f.reactions = [])).push(e);
    }
    e.edges = o;
  } else {
    var w = new Set(o);
    if (_) for (var m = ue; m !== null; m = m.next) for (c of m.records?.get(e)?.deps ?? []) w.add(c);
    var $ = _ ? Array.from(w) : o;
    for (c of p ?? []) w.delete(c) || an(e, c);
    if (d) {
      var x;
      for (c of w) ((x = c).reactions ?? (x.reactions = [])).push(e);
    }
    e.edges = $;
  }
  if (s) {
    var B = re;
    (B.records ?? (B.records = /* @__PURE__ */ new Map())).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: v,
      v: n,
      e: i,
      wv: Xo(e, B, n, i),
      ac: pe
    } : {
      deps: o,
      dv: v,
      ac: pe
    });
  } else
    e.deps = o, e.dv = v, Ie && (e.ac || pe) && $a(e), (t & 2) !== 0 && (Ea(e, n, i), re?.records?.delete(e));
}
function Ta(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = Ie ? e.ac : null, s = i !== null && E !== null && E.is_fork && !i.signal.aborted, a = ue; a !== null; a = a.next) if (a !== re && !a.records?.has(e) && (i === null || s || Ci(E, a))) {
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
function Yo(e) {
  if (C === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var t = we.get(e);
    return t !== void 0 ? t.wv : Nt?.get(e) ?? -1;
  }
  return (C.get(e) ?? e).wv;
}
function Xo(e, t, r, n) {
  if (!n) {
    var i = t.get_record(e);
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
  return Mi(!0);
}
function Ma(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | Lt : r.f & ~Lt) & ~Wt, Er(r);
  }
  Ie && yt(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function Aa(e) {
  for (var t = ue; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Zo(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Aa(e))) {
    for (var n of t) (r === null || !tr.call(r, n)) && an(e, n);
    e.edges = r;
  }
}
function Ca(e, t) {
  var r = e.reactions ?? (e.reactions = []);
  tr.call(r, t) || r.push(t);
}
function an(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = pl.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (ee === null || !tr.call(ee, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, we?.delete(s)), s.v !== ae && Er(s), Ie && Pi(s)) {
      wn(), de(s, Fe), s.dv = null;
      for (var a = ue; a !== null; a = a.next) a.records?.delete(s);
      we?.delete(s);
    }
    Xl(s), Ni(s);
  }
}
function Ni(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) an(e, t[r]);
}
function er(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    de(e, Ke);
    var r = L;
    L = e;
    var n = Y ? st(e.r) : null;
    if (0)
      var i, s;
    try {
      (t & 16777232) !== 0 ? jo(e) : Ei(e), ha(e);
      var a = Sa(e);
      if (e.teardown = typeof a == "function" ? a : null, e.wv = xr, 0)
        for (var l of e.edges) ;
    } finally {
      L = r, Y && at(n);
    }
  }
}
async function Qo() {
  if (D) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), gi();
}
function g(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  Wo?.add(e);
  var i = null;
  if (I !== null && !Ce && !(L !== null && (L.f & 16384) !== 0) && (Oe === null || !Oe.has(e))) {
    n = r && (e.f & 512) === 0 && (I.f & 512) !== 0;
    var s = I.deps;
    if ((I.f & 2097152) !== 0)
      e.rv < Tt && (e.rv = Tt, ee === null && s !== null && s[ye] === e ? ye++ : ee === null ? ee = [e] : ee.push(e));
    else {
      i = I;
      var a = I.edges;
      (a === null || !tr.call(a, e)) && (I.edges = a === null ? [e] : [...a, e]), Ca(e, I);
    }
  }
  if (0) {
    if (!Ce && re === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (tracing_mode_flag && !Ce && tracing_expressions !== null && I !== null && tracing_expressions.reaction === I && !e.trace) {
      if (l)
        var o, v;
    }
  }
  if (Xe) {
    var h = Na(e);
    if (h !== void 0) {
      if (h.e) throw h.v;
      return h.v;
    }
  }
  var c;
  if (r) {
    var _ = e, d = (_.f & ci) === 0;
    if (n && (_.f |= 512), (t & 512) === 0 && !d && Je === 0) {
      Je = 1;
      try {
        C === null ? wr(_) : c = Ur(_);
      } finally {
        Jo();
      }
    } else C === null ? wr(_) : c = Ur(_);
    if (c !== void 0 && (_.f & 512) === 0 && I !== null && !Ce && (I.f & 2097152) !== 0) {
      var p = (Nt ?? (Nt = /* @__PURE__ */ new Map())).get(_);
      Nt.set(_, p === void 0 || p === c.wv ? c.wv : -1);
    }
    n && !d && (Gs(_), Pa(_));
  } else C !== null && (c = C.get(e));
  if (i !== null && eu(i, e, c === void 0 ? e.wv : c.wv), c !== void 0 && c !== e) {
    if (c.e) throw c.v;
    return c.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function eu(e, t, r) {
  var n = ka(e), i = n.deps;
  n.dv !== null && (i === null || !tr.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function Pa(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Ca(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Gs(t), Pa(t));
}
function Na(e) {
  var t = e.wv > mn ? void 0 : te?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (te ?? _n()).derived_cache, i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? C?.get(r), a = s === void 0 ? (r.f & Wt) !== 0 : s.assigned, l = s === void 0 && !a ? r.dv : null, o = r.deps ?? [], v = a || l !== null, h = l?.length ?? o.length;
  s ?? (s = {
    v: r.v,
    wv: r.wv,
    e: (r.f & 8388608) !== 0,
    assigned: (r.f & 67108864) !== 0
  });
  for (var c = 0; v && c < h; c++) {
    var _ = Oa(o[c]);
    v = l === null ? _ <= s.wv : _ === l[c];
  }
  return v ? i = s : (hn(r), i = wa, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function Oa(e) {
  return (Na(e) ?? C?.get(e) ?? e).wv;
}
function bn(e) {
  var t = Ce;
  try {
    return Ce = !0, e();
  } finally {
    Ce = t;
  }
}
var tu = [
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
], Rc = [
  ...tu,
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
], ru = ["touchstart", "touchmove"];
function nu(e) {
  return ru.includes(e);
}
var iu = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], Ic = [
  ...iu,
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
], Yt = /* @__PURE__ */ Symbol("events"), Kr = /* @__PURE__ */ Symbol("propagation stopped at"), Ra = /* @__PURE__ */ new Set(), Zn = /* @__PURE__ */ new Set();
function su(e, t, r, n = {}) {
  var i = y != null;
  function s(...a) {
    if (i) return rn(() => r?.apply(this, a));
    var l = a[0];
    if (n.capture || Qn.call(t, l), n.capture || l[Kr] !== t) return rn(() => r?.call(this, l));
  }
  return da(t, e, s, n), s;
}
function au(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, a = su(e, t, r, s);
  y == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && $i(() => {
    Mo(t, e, a, s);
  });
}
function J(e, t, r) {
  (t[Yt] ?? (t[Yt] = {}))[e] = r;
}
function Cr(e) {
  for (var t = 0; t < e.length; t++) Ra.add(e[t]);
  for (var r of Zn) r(e);
}
var Ir = /* @__PURE__ */ new Map();
function lu(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var a = nu(s);
        for (const v of [e, document]) {
          var l = Ir.get(v);
          l === void 0 && (l = /* @__PURE__ */ new Map(), Ir.set(v, l));
          var o = l.get(s);
          o === void 0 ? (v.addEventListener(s, Qn, { passive: a }), l.set(s, 1)) : l.set(s, o + 1);
        }
      }
    }
  };
  return r(un(Ra)), Zn.add(r), () => {
    for (var n of t) for (const a of [e, document]) {
      var i = Ir.get(a), s = i.get(n);
      --s == 0 ? (a.removeEventListener(n, Qn), i.delete(n), i.size === 0 && Ir.delete(a)) : i.set(n, s);
    }
    Zn.delete(r);
  };
}
var Pn = null, Nn = !1;
function Qn(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[Kr] === t)) {
    r || delete e[Kr];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], a = s[0] || e.target;
    Pn = e, Nn || (Nn = !0, setTimeout(() => {
      Nn = !1, Pn = null;
    }));
    var l = 0, o = Pn === e && e[Yt];
    if (o) {
      var v = s.indexOf(o);
      if (v !== -1 && (t === document || t === window)) {
        e[Yt] = t;
        return;
      }
      var h = s.indexOf(t);
      if (h === -1) return;
      v <= h && (l = v);
    }
    if (a = s[l] || e.target, a !== t) {
      cn(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || n;
        }
      });
      var c = I, _ = L;
      Se(null), Ge(null);
      try {
        for (var d, p = []; a !== null && a !== t; ) {
          try {
            var b = a[Yt]?.[i];
            b != null && (!a.disabled || e.target === a) && b.call(a, e);
          } catch (f) {
            d ? p.push(f) : d = f;
          }
          if (e.cancelBubble) {
            r || (e[Kr] = t);
            break;
          }
          l++, a = l < s.length ? s[l] : null;
        }
        if (d) {
          for (let f of p) queueMicrotask(() => {
            throw f;
          });
          throw d;
        }
      } finally {
        a = null, e[Yt] = t, delete e.currentTarget, Se(c), Ge(_);
      }
    }
  }
}
var ou = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function uu(e) {
  return ou?.createHTML(e) ?? e;
}
function cu(e) {
  var t = aa("template");
  return Eo(t, uu(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Zt(e, t) {
  var r = L;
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
    if (N)
      return Zt(W, null), W;
    n === void 0 && (n = cu(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ it(n)));
    var s = To(n, !0);
    return r ? Zt(/* @__PURE__ */ it(s), oa(s)) : Zt(s, s), s;
  };
}
function Ia() {
  if (N)
    return Zt(W, null), W;
  var e = zt(), t = wo(""), r = jt();
  return Re(e, t), Re(e, r), Zt(t, r), e;
}
function U(e, t) {
  if (N) {
    var r = L;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = W), vn();
    return;
  }
  e !== null && Bt(e, t);
}
var fu = fn | rr, La = !1, De = /* @__PURE__ */ new WeakMap(), ei = /* @__PURE__ */ new WeakMap(), rt = /* @__PURE__ */ new WeakMap(), Sr = /* @__PURE__ */ new WeakMap(), oe = /* @__PURE__ */ new WeakMap(), Pe = /* @__PURE__ */ new WeakMap(), Ae = /* @__PURE__ */ new WeakMap(), Ne = /* @__PURE__ */ new WeakMap(), Xt = /* @__PURE__ */ new WeakMap(), Lr = /* @__PURE__ */ new WeakMap(), qr = /* @__PURE__ */ new WeakMap(), ne = /* @__PURE__ */ new WeakSet(), du = class {
  constructor(e, t, r, n) {
    _i(this, ne), q(this, "parent", void 0), q(this, "is_pending", !1), q(this, "transform_error", void 0), R(this, De, void 0), R(this, ei, N ? W : null), R(this, rt, void 0), R(this, Sr, void 0), R(this, oe, void 0), R(this, Pe, null), R(this, Ae, null), R(this, Ne, null), R(this, Xt, null), q(this, "local_pending_count", 0), R(this, Lr, !1), R(this, qr, []), q(this, "effect_pending", null), q(this, "effect_pending_subscriber", null), z(De, this, e), z(rt, this, t), z(Sr, this, (i) => {
      var s = L;
      s.b = this, s.f |= 128, r(i);
    }), this.parent = L.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), z(oe, this, gn(() => {
      if (N) {
        const i = di(u(ei, this));
        vn();
        const s = D && i === "[!";
        if (i.startsWith("[?")) {
          const a = JSON.parse(i.slice(2));
          k(ne, this, hu).call(this, a);
        } else s ? k(ne, this, _u).call(this) : k(ne, this, vu).call(this);
      } else k(ne, this, ja).call(this);
      if (D && t.pending) return () => {
        qt.delete(this);
      };
    }, fu)), N && z(De, this, W);
  }
  defer_effect(e) {
    u(qr, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(u(Pe, this));
  }
  reveal() {
    if (this.is_pending = !1, D && qt.delete(this), u(Ae, this) && nr(u(Ae, this), () => {
      z(Ae, this, null);
    }), u(Xt, this)) {
      var e = Y ? st(u(oe, this).r) : null;
      try {
        Bt(u(De, this), u(Xt, this)), z(Xt, this, null);
      } finally {
        Y && at(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of u(qr, this))
      de(t, Fe), e.push(t);
    u(qr, this).length = 0;
  }
  update_effect_pending(e) {
    D && (this.local_pending_count += e, !(!this.effect_pending || u(Lr, this)) && (z(Lr, this, !0), wt(() => {
      z(Lr, this, !1), this.effect_pending && Qr(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === mt || !La || !u(rt, this).onerror && !u(rt, this).failed) throw e;
    D && E?.is_fork ? (u(Pe, this) && E.skip_effect(u(Pe, this)), u(Ae, this) && E.skip_effect(u(Ae, this)), u(Ne, this) && E.skip_effect(u(Ne, this)), E.oncommit(() => {
      k(ne, this, Rt).call(this) || k(ne, this, cs).call(this, e);
    })) : k(ne, this, cs).call(this, e);
  }
};
function vu() {
  var e = N;
  try {
    z(Pe, this, be(() => u(Sr, this).call(this, u(De, this))));
  } catch (t) {
    e && $e(!0), this.error(t);
  }
}
function hu(e) {
  const t = u(rt, this).failed, { reset: r, invoke_onerror: n } = k(ne, this, qa).call(this, e);
  wt(n), t && z(Ne, this, be(() => {
    t(u(De, this), () => e, () => r);
  }));
}
function qa(e) {
  var t = !1, r = !1;
  const n = () => {
    if (!k(ne, this, Rt).call(this)) {
      if (t) {
        Pl();
        return;
      }
      t = !0, r && Bl(), u(Ne, this) !== null && nr(u(Ne, this), () => {
        z(Ne, this, null);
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
          r = !0, u(rt, this).onerror?.(e, n), r = !1;
        } catch (s) {
          He(s, u(oe, this) && u(oe, this).parent);
        }
    }
  };
}
function Rt() {
  return (u(oe, this).f & (Is | Dn)) !== 0;
}
function _u() {
  const e = u(rt, this).pending;
  !D || !e || (this.is_pending = !0, z(Ae, this, be(() => e(u(De, this)))), wt(() => {
    if (!k(ne, this, Rt).call(this)) {
      var t = Y ? st(u(oe, this).r) : null, r = z(Xt, this, zt()), n = jt();
      Re(r, n);
      try {
        z(Pe, this, k(ne, this, Oi).call(this, () => be(() => u(Sr, this).call(this, n))));
        var i = lt.ensure();
        !D || this.is_ready(i) ? this.reveal() : qt.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (a) {
          He(a, u(oe, this).parent);
        }
      } finally {
        Y && at(t);
      }
    }
  }));
}
function ja() {
  try {
    this.local_pending_count = 0, z(Pe, this, be(() => {
      u(Sr, this).call(this, u(De, this));
    }));
    const r = D ? u(rt, this).pending : void 0;
    var e = lt.ensure();
    if (r && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = z(Xt, this, zt());
      Ti(u(Pe, this), t), z(Ae, this, be(() => r(u(De, this)))), qt.add(this);
    }
  } catch (r) {
    this.error(r);
  }
}
function Oi(e) {
  var t = L, r = I, n = ie;
  Ge(u(oe, this)), Se(u(oe, this)), Qt(u(oe, this).ctx);
  var i = Y ? st(u(oe, this).r) : null;
  try {
    return lt.ensure(), e();
  } finally {
    Ge(t), Se(r), Qt(n), Y && at(i);
  }
}
function cs(e) {
  if (!La) return;
  D && this.is_pending && (this.is_pending = !1, qt.delete(this)), u(Pe, this) && (he(u(Pe, this)), z(Pe, this, null)), u(Ae, this) && (he(u(Ae, this)), z(Ae, this, null)), u(Ne, this) && (he(u(Ne, this)), z(Ne, this, null)), N && (me(u(ei, this)), Be(), me(Fr()));
  let t = u(rt, this).failed;
  const r = (n) => {
    if (k(ne, this, Rt).call(this)) return;
    const { reset: i, invoke_onerror: s } = k(ne, this, qa).call(this, n);
    s(), t && !k(ne, this, Rt).call(this) && z(Ne, this, k(ne, this, Oi).call(this, () => {
      try {
        return be(() => {
          var a = L;
          a.b = this, a.f |= 128, t(u(De, this), () => n, () => i);
        });
      } catch (a) {
        return He(a, u(oe, this).parent), null;
      }
    }));
  };
  wt(() => {
    if (!k(ne, this, Rt).call(this)) {
      var n;
      try {
        n = this.transform_error(e);
      } catch (i) {
        He(i, u(oe, this) && u(oe, this).parent);
        return;
      }
      n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => He(i, u(oe, this) && u(oe, this).parent)) : r(n);
    }
  });
}
var fs = !0;
function Te(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[zr] ?? (e[zr] = Dt(e))) && (e[zr] = r, xo(e, `${r}`));
}
function ir(e, t) {
  return za(e, t);
}
function pu(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = N, i = W;
  try {
    for (var s = /* @__PURE__ */ it(r); s && (Ve(s) !== 8 || Dt(s) !== "["); ) s = /* @__PURE__ */ Ue(s);
    if (!s) throw mt;
    $e(!0), me(s);
    const a = za(e, {
      ...t,
      anchor: s
    });
    return D && E !== null && E.commit_writes(), $e(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((l) => l.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== mt && console.warn("Failed to hydrate: ", a), t.recover === !1 && ql(), wi(r), $e(!1), ir(e, t);
  } finally {
    $e(n), me(i);
  }
}
function za(e, t) {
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
  var v = void 0, h = Io(() => {
    var c = r ?? Re(t, jt());
    new du(c, { pending: () => {
    } }, (d) => {
      Tr({});
      var p = ie;
      if (s && (p.c = s), i && (n.$$events = i), N && Zt(d, null), fs = a, v = e(d, n) || hi(), fs = !0, N && (L.nodes.end = W, W === null || Ve(W) !== 8 || Dt(W) !== "]"))
        throw dn(), mt;
      Mr();
    }, l);
    var _ = o ? null : lu(t);
    return () => {
      if (_?.(), c !== r) {
        var d = ua(c);
        d && ko(d, c);
      }
    };
  });
  return ti.set(v, h), v;
}
var ti = /* @__PURE__ */ new WeakMap();
function gu(e, t) {
  const r = ti.get(e);
  return r ? (ti.delete(e), r(t)) : Promise.resolve();
}
var ft = /* @__PURE__ */ new WeakMap(), dt = /* @__PURE__ */ new WeakMap(), Ze = /* @__PURE__ */ new WeakMap(), fr = /* @__PURE__ */ new WeakMap(), On = /* @__PURE__ */ new WeakMap(), Rn = /* @__PURE__ */ new WeakMap(), In = /* @__PURE__ */ new WeakMap(), Ln = /* @__PURE__ */ new WeakMap(), mu = class {
  constructor(e, t = !0) {
    q(this, "anchor", void 0), R(this, ft, /* @__PURE__ */ new Map()), R(this, dt, /* @__PURE__ */ new Map()), R(this, Ze, /* @__PURE__ */ new Map()), R(this, fr, /* @__PURE__ */ new Set()), R(this, On, !0), R(this, Rn, null), R(this, In, (r) => {
      if (u(ft, this).has(r)) {
        var n = Y ? st(u(Rn, this)) : null;
        try {
          var i = u(ft, this).get(r), s = u(dt, this).get(i);
          if (s)
            tn(s), u(fr, this).delete(i);
          else {
            var a = u(Ze, this).get(i);
            a && (tn(a.effect), u(dt, this).set(i, a.effect), u(Ze, this).delete(i), ki(oa(a.fragment)), Bt(this.anchor, a.fragment), s = a.effect, s.f &= ~At);
          }
          u(Ln, this).call(this, r);
          for (const [l, o] of u(dt, this)) {
            if (l === i || u(fr, this).has(l)) continue;
            const v = () => {
              if (Array.from(u(ft, this).values()).includes(l)) {
                var h = zt();
                Ti(o, h), Re(h, jt()), u(Ze, this).set(l, {
                  effect: o,
                  fragment: h
                });
              } else he(o);
              u(fr, this).delete(l), u(dt, this).delete(l);
            };
            u(On, this) || !s ? (u(fr, this).add(l), nr(o, v, !1)) : v();
          }
        } finally {
          Y && at(n);
        }
      }
    }), R(this, Ln, (r) => {
      for (const i of u(ft, this).keys()) (i === r || !i.linked) && u(ft, this).delete(i);
      const n = Array.from(u(ft, this).values());
      for (const [i, s] of u(Ze, this)) n.includes(i) || (he(s.effect), u(Ze, this).delete(i));
    }), this.anchor = e, z(On, this, t), z(Rn, this, y);
  }
  ensure(e, t) {
    var r = E, n = sa();
    if (t && !u(dt, this).has(e) && !u(Ze, this).has(e))
      if (n) {
        var i = zt(), s = jt();
        Re(i, s);
        var a = be(() => t(s));
        a.f |= At, r.unskip_new_effect(a), u(Ze, this).set(e, {
          effect: a,
          fragment: i
        });
      } else u(dt, this).set(e, be(() => t(this.anchor)));
    if (u(ft, this).set(r, e), n) {
      for (const [l, o] of u(dt, this)) l === e ? r.unskip_effect(o) : r.skip_effect(o);
      for (const [l, o] of u(Ze, this)) l === e ? r.unskip_effect(o.effect) : r.skip_effect(o.effect);
      r.oncommit(u(In, this)), r.ondiscard(u(Ln, this));
    } else
      N && (this.anchor = W), u(In, this).call(this, r);
  }
};
function We(e, t, r = !1) {
  var n;
  N && (n = W, vn());
  var i = new mu(e), s = r ? fn : 0;
  function a(l, o) {
    if (N) {
      var v = di(n);
      if (l !== parseInt(v.substring(1))) {
        var h = Fr();
        me(h), i.anchor = h, $e(!1), i.ensure(l, o), $e(!0);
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
function wu(e, t, r) {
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
function yu(e, t) {
  return t;
}
function bu(e, t, r) {
  for (var n = [], i = t.length, s, a = 0; a < i; a++) {
    let h = t[a];
    nr(h, () => {
      if (s) {
        if (s.pending.delete(h), s.done.add(h), s.pending.size === 0) {
          var c = e.outrogroups;
          ri(e, un(s.done)), c.delete(s), c.size === 0 && (e.outrogroups = null);
        }
      } else n.push(h);
    }, !1);
  }
  if (n.length === i) {
    var l = r !== null && e.pending.size === 0;
    if (l) {
      var o = r, v = ua(o);
      wi(v), Re(v, o), e.items.clear();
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
      const a = zt();
      Ti(s, a), s !== e.effect.last && (Me(e, s.prev, s.next), Me(e, e.effect.last, s), Me(e, s, null));
    } else he(t[i], r);
  }
}
function ku(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var hs = /* @__PURE__ */ new WeakMap(), _s = {};
function ps() {
  var e = hs.get(y ?? _s);
  if (e) return e;
  var t = jt();
  if (y) {
    var r = zt();
    Re(r, t);
  }
  return hs.set(y ?? _s, t), t;
}
function ni(e, t, r, n, i, s = null) {
  var a = e, l = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, v = y;
  if (o) {
    var h = e;
    a = N ? me(/* @__PURE__ */ it(h)) : Re(h, jt());
  }
  N && vn();
  var c = null, _ = /* @__PURE__ */ Fs(() => {
    var $ = r();
    return Ns($) ? $ : $ == null ? [] : un($);
  }), d = /* @__PURE__ */ new Map(), p = !0;
  function b($) {
    if ((m.effect.f & 16384) === 0) {
      var x = Y ? st(v) : null;
      try {
        m.pending.delete($);
        var B = g(_);
        m.fallback = c, xu(m, B, a, t, n), c !== null && (B.length === 0 ? (c.f & 33554432) === 0 ? tn(c) : (c.f ^= At, _r(c, null, a)) : nr(c, () => {
          c = null;
        }));
      } finally {
        Y && at(x);
      }
      w();
    }
  }
  function f($) {
    m.pending.delete($), (m.effect.f & 16384) === 0 && w();
  }
  function w() {
    for (var $, x = m.effect.last; x !== null; ) {
      var B = x.prev;
      if ((x.f & 32) !== 0 && x !== c) {
        if ((x.f & 33554432) === 0) break;
        $ ?? ($ = Wa(m)), !$.has(x) && !ku(m, x) && he(x);
      }
      x = B;
    }
  }
  var m = {
    effect: gn(() => {
      var $ = g(_), x = $.length;
      let B = !1;
      N && di(a) === "[!" != (x === 0) && (a = Fr(), me(a), $e(!1), B = !0);
      for (var F = /* @__PURE__ */ new Set(), j = E, H = sa(), G = 0; G < x; G += 1) {
        N && Ve(W) === 8 && Dt(W) === "]" && (a = W, B = !0, $e(!1));
        var ce = $[G], X = n(ce, G);
        if (0)
          var Ee;
        var Z = p ? null : l.get(X);
        Z ? (Z.v && Qr(Z.v, ce), Z.i && Qr(Z.i, G), H && j.unskip_effect(Z.e)) : (Z = $u(l, p ? a : ps(), ce, X, G, i, t, r), p || (Z.e.f |= At, H && j.unskip_new_effect(Z.e)), l.set(X, Z)), F.add(X);
      }
      if (x === 0 && s && !c && (p ? c = be(() => s(a)) : (c = be(() => s(ps())), c.f |= At, H && j.unskip_new_effect(c))), H && c !== null && (x === 0 ? j.unskip_effect(c) : j.skip_effect(c)), x > F.size && Nl("", "", ""), N && x > 0 && me(Fr()), !p)
        if (d.set(j, F), H) {
          for (const [ot, ut] of l) F.has(ot) || j.skip_effect(ut.e);
          j.oncommit(b), j.ondiscard(f);
        } else b(j);
      B && $e(!0), g(_);
    }),
    flags: t,
    items: l,
    pending: d,
    outrogroups: null,
    fallback: c
  };
  p = !1, N && (a = W);
}
function dr(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function xu(e, t, r, n, i) {
  var s = (n & 8) !== 0, a = t.length, l = e.items, o = dr(e.effect.first), v, h = null, c, _ = [], d = [], p, b, f, w;
  if (s) for (w = 0; w < a; w += 1)
    p = t[w], b = i(p, w), f = l.get(b).e, (f.f & 33554432) === 0 && (f.nodes?.a?.measure(), (c ?? (c = /* @__PURE__ */ new Set())).add(f));
  for (w = 0; w < a; w += 1) {
    if (p = t[w], b = i(p, w), f = l.get(b).e, e.outrogroups !== null) for (const X of e.outrogroups)
      X.pending.delete(f), X.done.delete(f);
    if ((f.f & 8192) !== 0 && (tn(f), s && (f.nodes?.a?.unfix(), (c ?? (c = /* @__PURE__ */ new Set())).delete(f))), (f.f & 33554432) !== 0)
      if (f.f ^= At, f === o) _r(f, null, r);
      else {
        var m = h ? h.next : o;
        f === e.effect.last && (e.effect.last = f.prev), f.prev && (f.prev.next = f.next), f.next && (f.next.prev = f.prev), Me(e, h, f), Me(e, f, m), _r(f, m, r), h = f, _ = [], d = [], o = dr(h.next);
        continue;
      }
    if (f !== o) {
      if (v !== void 0 && v.has(f)) {
        if (_.length < d.length) {
          var $ = d[0], x;
          h = $.prev;
          var B = _[0], F = _[_.length - 1];
          for (x = 0; x < _.length; x += 1) _r(_[x], $, r);
          for (x = 0; x < d.length; x += 1) v.delete(d[x]);
          Me(e, B.prev, F.next), Me(e, h, B), Me(e, F, $), o = $, h = F, w -= 1, _ = [], d = [];
        } else
          v.delete(f), _r(f, o, r), Me(e, f.prev, f.next), Me(e, f, h === null ? e.effect.first : h.next), Me(e, h, f), h = f;
        continue;
      }
      for (_ = [], d = []; o !== null && o !== f; )
        (v ?? (v = /* @__PURE__ */ new Set())).add(o), d.push(o), o = dr(o.next);
      if (o === null) continue;
    }
    (f.f & 33554432) === 0 && _.push(f), h = f, o = dr(f.next);
  }
  if (e.outrogroups !== null) {
    for (const X of e.outrogroups) X.pending.size === 0 && (ri(e, un(X.done)), e.outrogroups?.delete(X));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || v !== void 0) {
    var j = [];
    if (v !== void 0)
      for (f of v) (f.f & 8192) === 0 && j.push(f);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && j.push(o), o = dr(o.next);
    var H = j.length;
    if (H > 0) {
      var G = (n & 4) !== 0 && a === 0 ? r : null;
      if (s) {
        for (w = 0; w < H; w += 1) {
          var ce = j[w].nodes?.a;
          ce?.measure(), ce?.capture_size();
        }
        for (w = 0; w < H; w += 1) j[w].nodes?.a?.set_position();
        for (w = 0; w < H; w += 1) j[w].nodes?.a?.set_transform();
      }
      bu(e, j, G);
    }
  }
  s && wt(() => {
    if (c !== void 0)
      for (f of c) f.nodes?.a?.apply();
  });
}
function $u(e, t, r, n, i, s, a, l) {
  var o = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ mi(r, !1, !1) : kr(r) : null, v = (a & 2) !== 0 ? kr(i) : null;
  return {
    v: o,
    i: v,
    e: be(() => (s(t, o ?? r, v ?? i, l), () => {
      e.delete(n);
    }))
  };
}
function _r(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : r; n !== null; ) {
      var a = /* @__PURE__ */ Ue(n);
      if (Bt(s, n), n === i) return;
      n = a;
    }
}
function Me(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function St(e, t, r, n, i, s) {
  var a = e[Jn];
  if (N || a !== r || a === void 0 || Y && y !== null) {
    var l = wu(r, n, s);
    (!N || l !== xi(e, "class")) && (l == null ? fa(e, "class") : t ? e.className = l : la(e, "class", l)), e[Jn] = r;
  } else if (s && i !== s) for (var o in s) {
    var v = !!s[o];
    (i == null || v !== !!i[o]) && Ao(e, o, v);
  }
  return s;
}
var Su = /* @__PURE__ */ Symbol("is custom element"), Eu = /* @__PURE__ */ Symbol("is html"), Tu = Ml ? "link" : "LINK";
function ln(e) {
  if (N) {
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
    e[pr] = r, wt(r), ma();
  }
}
function gs(e, t) {
  var r = Ri(e);
  r.value === (r.value = t ?? void 0) || y == null && typeof t == "string" && e.value === t || $o(e, t);
}
function Mu(e, t) {
  var r = Ri(e);
  r.checked !== (r.checked = t ?? void 0) && So(e, t);
}
function It(e, t, r, n) {
  var i = Ri(e);
  if (N && (i[t] = xi(e, t), t === "src" || t === "srcset" || t === "href" && bi(e) === Tu)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? fa(e, t) : typeof r != "string" && Cu(e).has(t) ? e[t] = r : N && (typeof r == "number" || typeof r == "boolean") && s === String(r) || la(e, t, r));
}
function Ri(e) {
  return e[Hn] ?? (e[Hn] = {
    [Su]: bi(e).includes("-"),
    [Eu]: y == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  });
}
var ms = /* @__PURE__ */ new Map(), Au = /* @__PURE__ */ new Set();
function Cu(e) {
  if (y) return Au;
  var t = xi(e, "is"), r = t || bi(e), n = ms.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && ms.set(r, n);
  for (var i, s = e, a = Element.prototype; a !== s; ) {
    i = gl(s);
    for (var l in i) i[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && n.add(l);
    s = Os(s);
  }
  return n;
}
function Ba(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  Do(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = qn(e) ? jn(s) : s, r(s), E !== null && n.add(E), await Qo(), s !== (s = t())) {
      var a = e.selectionStart, l = e.selectionEnd, o = e.value.length;
      if (e.value = s ?? "", l !== null) {
        var v = e.value.length;
        a === l && l === o && v > o ? (e.selectionStart = v, e.selectionEnd = v) : (e.selectionStart = a, e.selectionEnd = Math.min(l, v));
      }
    }
  }), (N && e.defaultValue !== e.value || bn(t) == null && e.value) && (r(qn(e) ? jn(e.value) : e.value), E !== null && n.add(E)), Si(() => {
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
var Da, Gt = /* @__PURE__ */ new WeakMap(), on = /* @__PURE__ */ new WeakMap(), zn = /* @__PURE__ */ new WeakMap(), ws = /* @__PURE__ */ new WeakSet(), Ha = class {
  constructor(e) {
    _i(this, ws), R(this, Gt, /* @__PURE__ */ new WeakMap()), R(this, on, void 0), R(this, zn, void 0), z(zn, this, e);
  }
  observe(e, t) {
    var r = u(Gt, this).get(e) || /* @__PURE__ */ new Set();
    return r.add(t), u(Gt, this).set(e, r), k(ws, this, Pu).call(this).observe(e, u(zn, this)), () => {
      var n = u(Gt, this).get(e);
      n.delete(t), n.size === 0 && (u(Gt, this).delete(e), u(on, this).unobserve(e));
    };
  }
};
Da = Ha;
function Pu() {
  return u(on, this) ?? z(on, this, new ResizeObserver((e) => {
    for (var t of e) {
      Da.entries.set(t.target, t);
      for (var r of u(Gt, this).get(t.target) || []) r(t);
    }
  }));
}
q(Ha, "entries", /* @__PURE__ */ new WeakMap());
function Wn(e, t) {
  return e === t || e?.[jr] === t;
}
function kn(e = hi(), t, r, n) {
  var i = ie.r, s = L;
  return Lo(() => {
    var a, l;
    return Si(() => {
      a = l, l = n?.() || [], bn(() => {
        Wn(r(...l), e) || (t(e, ...l), a && Wn(r(...a), e) && t(null, ...a));
      });
    }), () => {
      let o = s;
      for (; o !== i && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const v = () => {
        l && Wn(r(...l), e) && t(null, ...l);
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
  const n = bn(() => e.subscribe(t, r));
  return n.unsubscribe ? () => n.unsubscribe() : n;
}
var Kt = [];
function Nu(e, t = Mt) {
  let r = null;
  const n = /* @__PURE__ */ new Set();
  function i(l) {
    if (js(e, l) && (e = l, r)) {
      const o = !Kt.length;
      for (const v of n)
        v[1](), Kt.push(v, e);
      if (o) {
        for (let v = 0; v < Kt.length; v += 2) Kt[v][0](Kt[v + 1]);
        Kt.length = 0;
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
function Ou(e) {
  let t;
  return Ja(e, (r) => t = r)(), t;
}
var ii = /* @__PURE__ */ Symbol("unmounted");
function Ru(e, t, r) {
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
  return e && ii in r ? Ou(e) : g(n.source);
}
function Iu() {
  const e = {};
  function t() {
    $i(() => {
      for (var r in e) e[r].unsubscribe();
      cn(e, ii, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function Lu(e) {
  return new qu(e);
}
var kt = /* @__PURE__ */ new WeakMap(), qe = /* @__PURE__ */ new WeakMap(), qu = class {
  constructor(e) {
    R(this, kt, void 0), R(this, qe, void 0);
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
        return a === Sl ? !0 : (g(t.get(a) ?? r(a, Reflect.get(s, a))), Reflect.has(s, a));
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
    z(qe, this, e.hydrate ? pu(e.component, i) : ir(e.component, i)), !D && (!e?.props?.$$host || e.sync === !1) && gi(), z(kt, this, n.$$events);
    for (const s of Object.keys(u(qe, this)))
      s === "$set" || s === "$destroy" || s === "$on" || cn(this, s, {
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
      gu(u(qe, this));
    };
  }
  $set(e) {
    u(qe, this).$set(e);
  }
  $on(e, t) {
    u(kt, this)[e] = u(kt, this)[e] || [];
    const r = (...n) => t.call(this, ...n);
    return u(kt, this)[e].push(r), () => {
      u(kt, this)[e] = u(kt, this)[e].filter((n) => n !== r);
    };
  }
  $destroy() {
    u(qe, this).$destroy();
  }
}, ju;
typeof HTMLElement == "function" && (ju = class extends HTMLElement {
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
          const s = aa("slot");
          n !== "default" && (s.name = n), U(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = zu(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = Bn(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = Lu({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = Ro(() => {
        Si(() => {
          this.$$r = !0;
          for (const n of Fi(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = Bn(n, this.$$d[n], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Bn(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return Fi(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Bn(e, t, r, n) {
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
function zu(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
mo();
if (typeof window < "u") {
  var ys, bs;
  ((ys = (bs = globalThis).__svelte ?? (bs.__svelte = {})).v ?? (ys.v = /* @__PURE__ */ new Set())).add("5");
}
var ks = (e) => document.querySelector(e)?.click(), Wu = (e) => {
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
function Bu(e) {
  const t = e.trim().toLowerCase();
  return t ? xs.filter((r) => `${r.title} ${r.keywords ?? ""}`.toLowerCase().includes(t)) : xs;
}
var Du = /* @__PURE__ */ se('<span class="cp-hint svelte-43etrz"> </span>'), Hu = /* @__PURE__ */ se('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), Ju = /* @__PURE__ */ se('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), Ku = /* @__PURE__ */ se('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function Fu(e, t) {
  Tr(t, !0);
  let r = /* @__PURE__ */ Q(!1), n = /* @__PURE__ */ Q(""), i = /* @__PURE__ */ Q(0), s = /* @__PURE__ */ Q(void 0);
  const a = /* @__PURE__ */ Ct(() => Bu(g(n)));
  function l() {
    P(r, !0), P(n, ""), P(i, 0), queueMicrotask(() => g(s)?.focus());
  }
  function o() {
    P(r, !1);
  }
  function v(p) {
    const b = g(a)[p];
    if (b) {
      o();
      try {
        b.run();
      } catch (f) {
        console.warn("[CommandPalette] command failed:", f);
      }
    }
  }
  function h(p) {
    if ((p.ctrlKey || p.metaKey) && (p.key === "k" || p.key === "K")) {
      p.preventDefault(), g(r) ? o() : l();
      return;
    }
    g(r) && (p.key === "Escape" ? (p.preventDefault(), o()) : p.key === "ArrowDown" ? (p.preventDefault(), P(i, (g(i) + 1) % Math.max(g(a).length, 1))) : p.key === "ArrowUp" ? (p.preventDefault(), P(i, (g(i) - 1 + Math.max(g(a).length, 1)) % Math.max(g(a).length, 1))) : p.key === "Enter" && (p.preventDefault(), v(g(i))));
  }
  gt(() => (window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h)));
  var c = Ia(), _ = pn(c), d = (p) => {
    var b = Ku(), f = A(b), w = S(f, 2), m = A(w);
    ln(m), kn(m, (x) => P(s, x), () => g(s));
    var $ = S(m, 2);
    ni($, 23, () => g(a), (x) => x.id, (x, B, F) => {
      var j = Hu(), H = A(j);
      let G;
      var ce = A(H), X = _t(ce, !0), Ee = S(ce, 2), Z = (ot) => {
        var ut = Du(), Pr = _t(ut, !0);
        ze(() => Te(Pr, g(B).keywords)), U(ot, ut);
      };
      We(Ee, (ot) => {
        g(B).keywords && ot(Z);
      }), M(H), M(j), ze(() => {
        G = St(H, 1, "cp-item svelte-43etrz", null, G, { active: g(F) === g(i) }), It(H, "aria-selected", g(F) === g(i)), Te(X, g(B).title);
      }), au("mouseenter", H, () => P(i, g(F), !0)), J("click", H, () => v(g(F))), U(x, j);
    }, (x) => {
      var B = Ju();
      U(x, B);
    }), M($), Be(2), M(w), M(b), J("click", f, o), J("input", m, () => P(i, 0)), Ba(m, () => g(n), (x) => P(n, x)), U(p, b);
  };
  We(_, (p) => {
    g(r) && p(d);
  }), U(e, c), Mr();
}
Cr(["click", "input"]);
var Ii = Nu([]), Gu = 0;
function $s(e, t, r) {
  return new Promise((n) => {
    Ii.update((i) => [...i, {
      id: ++Gu,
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
var Vu = /* @__PURE__ */ se('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), Yu = /* @__PURE__ */ se('<div class="cm-overlay svelte-t7iaem" role="dialog" aria-modal="true"><button class="cm-backdrop svelte-t7iaem" aria-label="Đóng"></button> <div class="cm-box svelte-t7iaem" role="document" tabindex="-1"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div></div>');
function Xu(e, t) {
  Tr(t, !0);
  const r = () => Ru(Ii, "$confirmQueue", n), [n, i] = Iu();
  let s = /* @__PURE__ */ Q(""), a = /* @__PURE__ */ Q(void 0);
  const l = /* @__PURE__ */ Ct(() => r()[0] ?? null), o = /* @__PURE__ */ Ct(() => g(l)?.type === "prompt");
  gt(() => {
    g(l) && g(l).type === "prompt" && (P(s, g(l).defaultValue ?? "", !0), queueMicrotask(() => {
      g(a)?.focus(), g(a)?.select();
    }));
  });
  function v(f) {
    Uu(f), P(s, "");
  }
  function h() {
    g(l) && v(g(o) ? g(s) : !0);
  }
  function c() {
    g(l) && v(g(o) ? null : !1);
  }
  function _(f) {
    f.key === "Enter" ? (f.preventDefault(), h()) : f.key === "Escape" && (f.preventDefault(), c());
  }
  var d = Ia(), p = pn(d), b = (f) => {
    var w = Yu(), m = A(w), $ = S(m, 2), x = A($), B = _t(x, !0), F = S(x, 2), j = (X) => {
      var Ee = Vu();
      ln(Ee), kn(Ee, (Z) => P(a, Z), () => g(a)), Ba(Ee, () => g(s), (Z) => P(s, Z)), U(X, Ee);
    };
    We(F, (X) => {
      g(o) && X(j);
    });
    var H = S(F, 2), G = A(H), ce = S(G, 2);
    M(H), M($), M(w), ze(() => {
      It(w, "aria-label", g(l).message), Te(B, g(l).message);
    }), J("click", m, c), J("keydown", $, _), J("click", G, c), J("click", ce, h), U(f, w);
  };
  We(p, (f) => {
    g(l) && f(b);
  }), U(e, d), Mr(), i();
}
Cr(["click", "keydown"]);
var Zu = /* @__PURE__ */ se("<!> <!> <!>", 1);
function Qu(e) {
  var t = Zu(), r = pn(t);
  var n = S(r, 2);
  Fu(n, {});
  var i = S(n, 2);
  Xu(i, {}), U(e, t);
}
var Li = "jarvis_agent_traces", qi = [
  Li,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var ec = 2592e6, tc = /* @__PURE__ */ new Set([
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
]), rc = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function Ut(e) {
  let t = String(e ?? "");
  for (const r of rc)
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
function nc(e) {
  return tc.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function si(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return Ut(e);
  if (Array.isArray(e)) return e.map((r) => si(r, t + 1));
  if (e && typeof e == "object") {
    const r = {};
    for (const [n, i] of Object.entries(e))
      nc(n) || (r[n] = si(i, t + 1));
    return r;
  }
  return e;
}
function ic(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: Ut(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = Ut(String(e.tool))), e.result != null && (t.result = Ut(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = si(e.args)), e.model != null && (t.model = Ut(String(e.model))), e.sessionId != null && (t.sessionId = Ut(String(e.sessionId))), t;
}
function sc(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ka(e, t = Date.now()) {
  const r = t - ec, n = e.filter(sc).map(ic).filter(Boolean).filter((i) => !Number.isFinite(i.ts) || i.ts >= r);
  return n.length <= 100 ? n : n.slice(n.length - 100);
}
function ac() {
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
    const i = Ka(n);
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
function lc(e) {
  const t = ji(), r = Ka(Array.isArray(e) ? e : []);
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
function oc() {
  const e = ji();
  if (e) for (const t of qi) try {
    e.removeItem(t);
  } catch {
  }
  return [];
}
var ai = 280, li = 560, Fa = 360, Ss = "jarvis_side_panel_width", Es = "jarvis_side_panel_open", oi = /* @__PURE__ */ new Set();
function uc(e, t, r, n) {
  try {
    const i = Number(localStorage.getItem(e));
    if (Number.isFinite(i) && i >= r && i <= n) return i;
  } catch {
  }
  return t;
}
function cc(e, t) {
  try {
    const r = localStorage.getItem(e);
    return r === null ? t : r === "true";
  } catch {
    return t;
  }
}
function fc() {
  const e = ht({
    rightPanelOpen: cc(Es, !1),
    rightPanelWidth: uc(Ss, Fa, ai, li),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: ac()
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
      localStorage.setItem(Ss, String(e.rightPanelWidth)), localStorage.setItem(Es, String(e.rightPanelOpen));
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
        lc(e.agentTrace);
      } catch {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        oc();
      } catch {
      }
      t();
    }
  };
}
var V = fc();
function Ga(e) {
  return oi.add(e), () => oi.delete(e);
}
function dc() {
  return { ...V.state };
}
var vc = {
  min: ai,
  max: li,
  default: Fa
}, hc = /* @__PURE__ */ se("<span>Dừng</span> 🛑", 1), _c = /* @__PURE__ */ se('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), pc = /* @__PURE__ */ se('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function gc(e, t) {
  Tr(t, !0);
  let r = /* @__PURE__ */ Q(null), n = /* @__PURE__ */ Ct(() => V.state.composerSending);
  function i() {
    const f = g(r);
    f && (f.style.height = "auto", f.style.height = Math.min(f.scrollHeight, 150) + "px");
  }
  function s() {
    const f = g(r);
    if (f) {
      try {
        localStorage.setItem("jarvis_draft", f.value);
      } catch {
      }
      i(), window.updateTokenCount?.();
    }
  }
  function a(f) {
    const w = g(r);
    if (w && f.key === "Enter") {
      const m = w.value.trim();
      if (m.startsWith("/") && window.executeChatSlashCommand?.(m)) {
        f.preventDefault(), w.value = "", w.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch {
        }
        window.updateTokenCount?.();
        return;
      }
      (f.ctrlKey || f.metaKey) && (f.preventDefault(), o());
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
    const f = (w) => {
      const m = w.detail;
      typeof m != "string" || !g(r) || (g(r).value = m, g(r).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", f), () => window.removeEventListener("jarvis:composer-set-text", f);
  }), gt(() => {
    const f = () => {
      if (g(r)) {
        g(r).value = "", g(r).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch {
        }
        window.updateTokenCount?.();
      }
    };
    return window.addEventListener("jarvis:composer-clear", f), () => window.removeEventListener("jarvis:composer-clear", f);
  });
  var v = pc(), h = A(v);
  kn(h, (f) => P(r, f), () => g(r));
  var c = S(h, 2);
  let _;
  var d = A(c), p = (f) => {
    var w = hc();
    Be(), U(f, w);
  }, b = (f) => {
    var w = _c();
    Be(2), U(f, w);
  };
  We(d, (f) => {
    g(n) ? f(p) : f(b, -1);
  }), M(c), M(v), ze(() => _ = St(c, 1, "svelte-1wgvafh", null, _, { "send-danger": g(n) })), J("input", h, s), J("keydown", h, a), J("click", c, l), U(e, v), Mr();
}
Cr([
  "input",
  "keydown",
  "click"
]);
var mc = /* @__PURE__ */ se('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú">🗑️</button></div></div>', 1), Ts = /* @__PURE__ */ se("<li><code> </code> </li>"), wc = /* @__PURE__ */ se('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), yc = /* @__PURE__ */ se('<div class="agent-result"> </div>'), bc = /* @__PURE__ */ se('<button class="link-btn">xoá</button>'), kc = /* @__PURE__ */ se('<li class="muted">Chưa có bước nào.</li>'), xc = /* @__PURE__ */ se(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), $c = /* @__PURE__ */ se('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button></div> <button class="icon-btn panel-close" title="Đóng panel">×</button></div> <!></div>');
function Sc(e, t) {
  Tr(t, !0);
  const r = "jarvis_side_notes";
  let n = /* @__PURE__ */ Q(""), i = /* @__PURE__ */ Q(!1), s = /* @__PURE__ */ Q(null), a = /* @__PURE__ */ Q(ht([])), l = /* @__PURE__ */ Q("(12*8+5)/2"), o = /* @__PURE__ */ Q(0), v = /* @__PURE__ */ Q(""), h = /* @__PURE__ */ Q(!1);
  const c = /* @__PURE__ */ Ct(() => V.state.panelTab), _ = /* @__PURE__ */ Ct(() => V.state.agentTrace);
  gt(() => {
    const O = () => {
      try {
        P(h, !!window.JarvisAgentChat?.isEnabled?.());
      } catch {
        P(h, !1);
      }
    };
    return O(), window.addEventListener("jarvis:agent-mode", O), () => window.removeEventListener("jarvis:agent-mode", O);
  });
  function d(O) {
    const fe = O.currentTarget.checked;
    window.JarvisAgentChat?.setEnabled?.(fe), P(h, !!window.JarvisAgentChat?.isEnabled?.());
  }
  gt(() => {
    try {
      P(n, localStorage.getItem(r) || "", !0);
    } catch {
    }
  });
  const p = /* @__PURE__ */ Ct(() => g(n).trim() ? g(n).trim().split(/\s+/).length : 0);
  function b(O) {
    P(n, O.currentTarget.value, !0);
    try {
      localStorage.setItem(r, g(n));
    } catch {
    }
  }
  function f() {
    const O = g(n).trim();
    O && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: O }));
  }
  function w() {
    P(n, "");
    try {
      localStorage.removeItem(r);
    } catch {
    }
  }
  function m() {
    const O = window.JarvisAgent;
    if (!O) {
      P(a, [], !0), P(o, 0);
      return;
    }
    try {
      P(a, O.listTools?.() || [], !0), P(o, (O.mcpServers?.() || []).length, !0);
    } catch {
      P(a, [], !0), P(o, 0);
    }
  }
  gt(() => {
    g(c) === "agent" && m();
  });
  async function $() {
    const O = window.JarvisAgent;
    if (!O) {
      P(v, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    P(v, "…");
    const fe = await O.runTool("calculate", { expression: g(l) });
    P(v, fe.ok ? `= ${fe.result.value}` : `Lỗi: ${fe.error}`, !0), V.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: g(l) },
      result: g(v),
      ok: !!fe.ok
    });
  }
  function x() {
    V.clearAgentTrace();
  }
  function B(O) {
    O.preventDefault(), P(i, !0), O.currentTarget.setPointerCapture(O.pointerId);
  }
  function F(O) {
    if (!g(i) || !g(s)) return;
    const fe = g(s).parentElement;
    fe && V.setRightPanelWidth(fe.getBoundingClientRect().right - O.clientX);
  }
  function j(O) {
    P(i, !1), O.currentTarget.releasePointerCapture?.(O.pointerId);
  }
  var H = $c();
  St(H, 1, "side-panel", null, {}, { open });
  var G = A(H);
  let ce;
  var X = S(G, 2), Ee = A(X), Z = A(Ee);
  let ot;
  var ut = S(Z, 2);
  let Pr;
  M(Ee);
  var tl = S(Ee, 2);
  M(X);
  var rl = S(X, 2), nl = (O) => {
    var fe = mc(), ct = pn(fe);
    Bo(ct);
    var sr = S(ct, 2), Ht = A(sr), ar = _t(Ht), lr = S(Ht, 2), Nr = A(lr), Or = S(Nr, 2);
    M(lr), M(sr), ze(() => {
      gs(ct, g(n)), Te(ar, `${g(p) ?? ""} từ`);
    }), J("input", ct, b), J("click", Nr, f), J("click", Or, w), U(O, fe);
  }, il = (O) => {
    var fe = xc(), ct = A(fe), sr = A(ct), Ht = A(sr);
    ln(Ht), Be(2), M(sr), Be(2), M(ct);
    var ar = S(ct, 2), lr = A(ar), Nr = _t(lr), Or = S(lr, 2), Bi = A(Or);
    ni(Bi, 17, () => g(a), (K) => K.name, (K, le) => {
      var Le = Ts(), ur = A(Le), Rr = _t(ur, !0), En = S(ur);
      M(Le), ze(() => {
        Te(Rr, g(le).name), Te(En, ` — ${g(le).description ?? ""}`);
      }), U(K, Le);
    });
    var sl = S(Bi, 2), al = (K) => {
      var le = wc();
      U(K, le);
    };
    We(sl, (K) => {
      g(a).length === 0 && K(al);
    }), M(Or), M(ar);
    var xn = S(ar, 2), $n = S(A(xn), 2), or = A($n);
    ln(or);
    var ll = S(or, 2);
    M($n);
    var ol = S($n, 2), ul = (K) => {
      var le = yc(), Le = _t(le, !0);
      ze(() => Te(Le, g(v))), U(K, le);
    };
    We(ol, (K) => {
      g(v) && K(ul);
    }), M(xn);
    var Di = S(xn, 2), Sn = A(Di), Hi = A(Sn), cl = S(Hi), fl = (K) => {
      var le = bc();
      J("click", le, x), U(K, le);
    };
    We(cl, (K) => {
      g(_).length && K(fl);
    }), M(Sn);
    var Ji = S(Sn, 2), Ki = A(Ji);
    ni(Ki, 17, () => g(_), yu, (K, le) => {
      var Le = Ts();
      let ur;
      var Rr = A(Le), En = _t(Rr, !0), hl = S(Rr);
      M(Le), ze((_l) => {
        ur = St(Le, 1, "", null, ur, { err: g(le).ok === !1 }), Te(En, g(le).tool || g(le).step), Te(hl, ` → ${_l ?? ""}`);
      }, [() => String(g(le).result).slice(0, 120)]), U(K, Le);
    });
    var dl = S(Ki, 2), vl = (K) => {
      var le = kc();
      U(K, le);
    };
    We(dl, (K) => {
      g(_).length === 0 && K(vl);
    }), M(Ji), M(Di), M(fe), ze(() => {
      Mu(Ht, g(h)), Te(Nr, `Tool đã đăng ký (${g(a).length ?? ""}) · MCP server: ${g(o) ?? ""}`), gs(or, g(l)), Te(Hi, `Trace (${g(_).length ?? ""}) `);
    }), J("change", Ht, d), J("input", or, (K) => P(l, K.currentTarget.value, !0)), J("keydown", or, (K) => K.key === "Enter" && $()), J("click", ll, $), U(O, fe);
  };
  We(rl, (O) => {
    g(c) === "notes" ? O(nl) : O(il, -1);
  }), M(H), kn(H, (O) => P(s, O), () => g(s)), ze(() => {
    ce = St(G, 1, "panel-resize-handle", null, ce, { dragging: g(i) }), It(G, "title", `Kéo để đổi cỡ panel (hẹp nhất ${vc.min ?? ""}px)`), ot = St(Z, 1, "panel-tab", null, ot, { active: g(c) === "notes" }), It(Z, "aria-selected", g(c) === "notes"), Pr = St(ut, 1, "panel-tab", null, Pr, { active: g(c) === "agent" }), It(ut, "aria-selected", g(c) === "agent");
  }), J("pointerdown", G, B), J("pointermove", G, F), J("pointerup", G, j), J("click", Z, () => V.setPanelTab("notes")), J("click", ut, () => V.setPanelTab("agent")), J("click", tl, () => V.setRightPanelOpen(!1)), U(e, H), Mr();
}
Cr([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "change",
  "keydown"
]);
var Ec = /* @__PURE__ */ se(`<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><svg class="icon icon-sm search-icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg> <input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/></div> <div class="sidebar-search-actions" style="display: flex; gap: 6px; margin-top: 6px; align-items: center"><button id="sidebar-search-btn" class="btn" style="flex: 1; font-size: 0.8rem; padding: 6px 8px">🔍 Tìm sâu</button> <span id="sidebar-search-count" style="font-size: 0.75rem; color: var(--text-muted); min-width: 24px; text-align: right"></span></div></div> <div class="sidebar-section" style="flex: 1"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"></select> <div style="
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
function Tc(e) {
  var t = Ec(), r = S(A(t), 2), n = S(A(r), 2), i = S(A(n), 6), s = S(A(i), 4), a = A(s), l = A(a);
  l.value = l.__value = "tavily";
  var o = S(l);
  o.value = o.__value = "serper", M(a), M(s), Be(12), M(i);
  var v = S(i, 2), h = S(v, 4), c = S(A(h), 2), _ = A(c);
  _.value = _.__value = "stream";
  var d = S(_);
  d.value = d.__value = "interactions", M(c), M(h);
  var p = S(h, 2), b = S(A(p), 2), f = A(b);
  f.value = f.__value = "minimal";
  var w = S(f);
  w.value = w.__value = "low";
  var m = S(w);
  m.value = m.__value = "medium";
  var $ = S(m);
  $.value = $.__value = "high", M(b), M(p);
  var x = S(p, 2), B = S(A(x), 2), F = A(B);
  F.value = F.__value = "auto", M(B), Be(2), M(x), Be(6), M(n), M(r);
  var j = S(r, 2), H = S(A(j), 2), G = A(H), ce = S(G, 2);
  Be(2), M(H), M(j), M(t), J("click", v, () => window.openKnowledgeModal?.()), J("click", G, () => window.openCloudSyncModal?.()), J("click", ce, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), U(e, t);
}
Cr(["click"]);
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
function Mc(e) {
  const t = [], r = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let n;
  for (; n = r.exec(e); ) t.push(n[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function Va(e) {
  const t = Mc(String(e));
  let r = 0;
  const n = () => t[r], i = () => t[r++];
  function s() {
    const c = n();
    if (c === "(") {
      i();
      const d = v();
      if (i() !== ")") throw new Error("Thiếu đóng ngoặc");
      return d;
    }
    if (c === void 0 || !/^[0-9.]+$/.test(c)) throw new Error(`Token lạ: ${c}`);
    i();
    const _ = Number(c);
    if (!Number.isFinite(_)) throw new Error("Số không hợp lệ");
    return _;
  }
  function a() {
    return n() === "-" ? (i(), -a()) : n() === "+" ? (i(), a()) : l();
  }
  function l() {
    const c = s();
    return n() === "^" ? (i(), Math.pow(c, a())) : c;
  }
  function o() {
    let c = a();
    for (; n() === "*" || n() === "/" || n() === "%"; ) {
      const _ = i(), d = a();
      _ === "*" ? c *= d : _ === "/" ? c /= d : c %= d;
    }
    return c;
  }
  function v() {
    let c = o();
    for (; n() === "+" || n() === "-"; ) {
      const _ = i(), d = o();
      c = _ === "+" ? c + d : c - d;
    }
    return c;
  }
  const h = v();
  if (r < t.length) throw new Error("Biểu thức còn dư");
  return h;
}
function Ya(e = {}) {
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
      value: Va(r)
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
  createDefaultRegistry: Ya,
  safeCalc: Va
});
function zi(e = []) {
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
function Xa(e) {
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
async function Za(e = {}) {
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
  const o = typeof n.list == "function" ? n.list() : [], v = a || zi(o), h = [];
  let c = [
    ...l,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), _ = 0;
  for (let d = 1; d <= Math.max(1, i); d++) {
    const p = `${v}

${c}`;
    let b;
    try {
      b = await r(p);
    } catch (x) {
      return h.push({
        step: d,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${x?.message || x}`
      }), s?.(h[h.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: h
      };
    }
    const f = Xa(b);
    if (!f) {
      if (_++, c += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, _ >= 2) return {
        done: !1,
        answer: "LLM không trả JSON hợp lệ sau khi nhắc nhở",
        steps: h,
        rawReply: b
      };
      continue;
    }
    if (f.action === "final" || f.action !== "tool" && f.answer) {
      const x = f.answer ?? "";
      return h.push({
        step: d,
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
    const w = f.name;
    if (!w) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: h
    };
    const m = await n.execute(w, f.arguments || {});
    _ = m.ok ? 0 : _ + 1;
    const $ = {
      step: d,
      tool: w,
      args: f.arguments || {},
      ok: !!m.ok,
      result: m.ok ? m.result : m.error
    };
    if (h.push($), s?.($, { goal: t }), c += `
Kết quả công cụ [${w}]: ${JSON.stringify(m).slice(0, 4e3)}`, _ >= 3) return {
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
  buildSystemPrompt: zi,
  extractJsonAction: Xa,
  runAgent: Za
});
var Qa = "jarvis_mcp_servers";
function Wi() {
  try {
    const e = localStorage.getItem(Qa), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((r) => r && r.url) : [];
  } catch {
    return [];
  }
}
function el(e) {
  try {
    return localStorage.setItem(Qa, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch {
    return !1;
  }
}
function Ac(e = {}) {
  const { getClient: t } = e, r = Wi();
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
  loadMcpServers: Wi,
  saveMcpServers: el,
  createMcpHandlers: Ac
});
function Ms(e) {
  const t = e ?? document.getElementById("svelte-root");
  return t ? ir(Qu, { target: t }) : null;
}
function As(e) {
  const t = e ?? document.getElementById("composer-root");
  return t ? ir(gc, { target: t }) : null;
}
function Cs(e) {
  const t = e ?? document.getElementById("sidebar-root");
  return t ? ir(Tc, { target: t }) : null;
}
function Ps(e) {
  const t = e ?? document.getElementById("side-panel-root");
  if (!t) return null;
  const r = ir(Sc, { target: t }), n = () => {
    t.style.setProperty("--panel-width", V.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", V.state.rightPanelOpen), t.setAttribute("aria-hidden", V.state.rightPanelOpen ? "false" : "true");
  };
  return n(), Ga(n), r;
}
if (typeof window < "u") {
  let r = function() {
    const n = document.getElementById("btn-toggle-side-panel");
    if (!n) return;
    const i = () => {
      const s = V.state.rightPanelOpen;
      n.setAttribute("aria-pressed", s ? "true" : "false"), n.classList.toggle("active", s);
    };
    n.addEventListener("click", () => V.toggleRightPanel()), Ga(i), i();
  };
  window.appConfirm = (n) => $s("confirm", String(n ?? "")).then((i) => i === !0), window.appPrompt = (n, i) => $s("prompt", String(n ?? ""), i).then((s) => typeof s == "string" ? s : null), window.JarvisUI = {
    toggleRightPanel: () => V.toggleRightPanel(),
    setRightPanelOpen: (n) => V.setRightPanelOpen(n),
    setRightPanelWidth: (n) => V.setRightPanelWidth(n),
    setPanelTab: (n) => V.setPanelTab(n),
    setComposerSending: (n) => V.setComposerSending(n),
    pushAgentTrace: (n) => V.pushAgentTrace(n),
    clearAgentTrace: () => V.clearAgentTrace(),
    getSnapshot: () => dc()
  }, window.mountJarvisIsland = Ms, window.mountJarvisComposer = As, window.mountJarvisSidePanel = Ps, window.mountJarvisSidebar = Cs;
  const e = Ya({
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
    runAgent: (n) => Za({
      registry: e,
      ...n
    }),
    systemPrompt: () => zi(e.list()),
    mcpServers: () => Wi(),
    setMcpServers: (n) => el(n)
  };
  const t = () => {
    document.getElementById("svelte-root") && Ms(), document.getElementById("sidebar-root") && Cs(), document.getElementById("composer-root") && As(), document.getElementById("side-panel-root") && Ps(), r();
  };
  document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  As as mountJarvisComposer,
  Ms as mountJarvisIsland,
  Ps as mountJarvisSidePanel,
  Cs as mountJarvisSidebar
};
