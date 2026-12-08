var qi = Array.isArray, Zs = Array.prototype.indexOf, qt = Array.prototype.includes, qr = Array.from, ni = Object.keys, Lr = Object.defineProperty, at = Object.getOwnPropertyDescriptor, ea = Object.getOwnPropertyDescriptors, ta = Object.prototype, ra = Array.prototype, Li = Object.getPrototypeOf, ii = Object.isExtensible, vt = () => {
};
function na(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Ii() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
function Vt(e) {
  "@babel/helpers - typeof";
  return Vt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Vt(e);
}
function ia(e, t) {
  if (Vt(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t || "default");
    if (Vt(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function sa(e) {
  var t = ia(e, "string");
  return Vt(t) == "symbol" ? t : t + "";
}
function R(e, t, r) {
  return (t = sa(t)) in e ? Object.defineProperty(e, t, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = r, e;
}
var Io = 1 << 24, Ne = 1024, Re = 2048, Z = 4096, An = 8192, Wi = 16384, On = 32768, vn = 1 << 25, Ir = 65536, Wo = 1 << 17, zo = 1 << 18, Lt = 1 << 19, aa = 1 << 20, dt = 1 << 25, si = 1 << 21, Nn = 1 << 22, gt = 1 << 23, la = 1 << 27, kt = 1 << 26, or = /* @__PURE__ */ Symbol("$state"), zi = /* @__PURE__ */ Symbol("component"), oa = /* @__PURE__ */ Symbol("legacy props"), fa = /* @__PURE__ */ Symbol("proxy path"), dn = /* @__PURE__ */ Symbol("attributes"), hn = /* @__PURE__ */ Symbol("class"), ua = /* @__PURE__ */ Symbol("style"), fr = /* @__PURE__ */ Symbol("text"), Ut = /* @__PURE__ */ Symbol("form reset");
var _n = new class extends Error {
  constructor(...t) {
    super(...t), R(this, "name", "StaleReactionError"), R(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), ca = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var va = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Xe = {}, K = /* @__PURE__ */ Symbol("uninitialized");
function da() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Wr(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function ha() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var O = !1;
function ve(e) {
  O = e;
}
var P;
function se(e) {
  if (e === null)
    throw Wr(), Xe;
  return P = e;
}
function zr() {
  return se(/* @__PURE__ */ Pe(P));
}
function xe(e) {
  if (O) {
    if (/* @__PURE__ */ Pe(P) !== null)
      throw Wr(), Xe;
    P = e;
  }
}
function Di(e = 1) {
  if (O) {
    for (var t = e, r = P; t--; ) r = /* @__PURE__ */ Pe(r);
    P = r;
  }
}
function pr(e = !0) {
  for (var t = 0, r = P; ; ) {
    if (qe(r) === 8) {
      var n = St(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ Pe(r);
    e && Fn(r), r = i;
  }
}
function Rn(e) {
  if (!e || qe(e) !== 8)
    throw Wr(), Xe;
  return St(e) ?? "";
}
function ji(e) {
  return e === this.v;
}
function Fi(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Bi(e) {
  return !Fi(e, this.v);
}
function Hi(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function _a(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function pa(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function wa() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ga(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function ma() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ya() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Ui() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function ba() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function ka() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function $a() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Sa() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var q = !1, Cn = !1;
var W = !1, ft = [];
function Ki() {
  var e = ft;
  ft = [], na(e);
}
function Ze(e) {
  if (ft.length === 0 && !Kt) {
    var t = ft;
    queueMicrotask(() => {
      t === ft && Ki();
    });
  }
  ft.push(e);
}
function Ea() {
  for (; ft.length > 0; ) Ki();
}
var xa = ~(Re | Z | Ne);
function X(e, t) {
  e.f = e.f & xa | t;
}
function rr(e) {
  (e.f & 512) !== 0 || e.edges === null ? X(e, Ne) : X(e, Z);
}
var H = null;
function Ct(e) {
  H = e;
}
function Dr(e, t = !1, r) {
  H = {
    p: H,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: N,
    l: Cn && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function jr(e) {
  var t = H, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) ws(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, H = t.p, Pn(e);
}
function Pn(e = {}) {
  return Lr(e, zi, { value: !0 }), e;
}
function nr() {
  return !Cn || H !== null && H.l === null;
}
var w = null;
function Vi(e) {
  w = e;
}
var wr = 0, ur = [];
function Ue(e) {
  var t = w;
  return w = e, wr += 1, O && e !== null && (ve(!1), ur.push(wr)), t;
}
function Ke(e) {
  ur[ur.length - 1] === wr && (ur.pop(), ve(!0)), wr -= 1, w = e;
}
function Yi(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function qn(e, t) {
  Yi(e, t), t.add(e);
}
function T(e, t, r) {
  Yi(e, t), t.set(e, r);
}
function y(e, t, r) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : r;
  throw new TypeError("Private element is not present on this object");
}
function C(e, t, r) {
  return e.set(y(e, t), r), r;
}
function o(e, t) {
  return e.get(y(e, t));
}
function Ma(e, t, r, n) {
  var i = N, s = t.map(nr() ? Ln : Qi);
  if (!q) {
    n(s);
    return;
  }
  var a = e.filter((p) => !p.settled);
  if (a.length > 0) {
    var l = Ta(), f = Gi();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((p) => p.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        l(a[0].run.get_batch());
        try {
          d();
        } catch (p) {
          Ae(p, i);
        }
        pn();
      }
    }).finally(f);
  } else d();
  function d() {
    if (!e.some((h) => h.failed)) {
      if (r.length === 0) {
        n(s);
        return;
      }
      var p = r.map((h) => /* @__PURE__ */ Na(h)), c = null;
      Hr(() => {
        for (var h of p) if (Ra(h)) {
          k(h);
          return;
        }
        c !== null ? E.revalidate_branch(c) : c = fe(() => {
          try {
            n([...s, ...p]);
          } catch (u) {
            Ae(u, i);
          }
        });
      }, Ir);
    }
  }
}
function Ta() {
  var e = N, t = A, r = H, n = E, i = W ? w : null;
  if (0) var s;
  return function(l = n) {
    Ce(e), de(t), Ct(r), W && Vi(i), l !== null && (e.f & 16384) === 0 && ce(l).activate();
  };
}
var Aa = !1;
function pn(e = !0) {
  Aa = !1, Ce(null), de(null), Ct(null), W && Vi(null), e && E?.deactivate();
}
var Oa = null;
function Gi() {
  var e = N, t = e.b, r = ce(E);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), ce(r).decrement(e);
  };
}
function ce(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function Ln(e) {
  var t = 2 | Re;
  return N !== null && (N.f |= Lt), {
    ctx: H,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: ji,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: K,
    wv: 0,
    parent: N,
    ac: null
  };
}
var Ee = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Na(e, t, r, n) {
  var i = Jt(K);
  i.f |= Nn;
  var s = /* @__PURE__ */ new Set(), a = Oa, l = a && E, f = a && [];
  function d(p = !1) {
    var c = f;
    if (c !== null) {
      f = p ? null : [], p && (l = null);
      for (const h of c) h();
    }
  }
  return wl(() => {
    var p = N, c = Ii();
    try {
      var h = e();
      if (h === K) return;
      var u = Promise.resolve(h), v = ne?.signal;
      u.then((g) => {
        pn(), v?.aborted || c.resolve(g);
      }, (g) => {
        pn(), !(v?.aborted || g === _n && a === null) && c.reject(g === _n ? Ee : g);
      });
    } catch (g) {
      c.reject(g);
    }
    var m = E, _ = Gi();
    m.async_deriveds.get(p)?.reject(Ee), s.add(c), m.async_deriveds.set(p, c);
    const b = (g, S = void 0) => {
      if (f !== null && S !== Ee && (l ?? (l = m), ce(m) !== ce(l))) {
        f.push(() => {
          var I = (p.f & 16384) !== 0 || (m.linked ? m.async_deriveds.get(p) !== c : !ce(m).linked);
          b(g, I ? Ee : S);
        });
        return;
      }
      if (_(), s.delete(c), S) {
        if (f !== null && l !== null && (s.size > 0 || S === Ee) && ce(l) === ce(m) && ce(m).async_deriveds.get(p) === c) {
          l = null, d();
          return;
        } else if (S === Ee) return;
      }
      var $ = i.equals(g) && !S && (i.f & 8388608) === 0;
      ce(m).capture(i, S ?? g, $, !!S), a !== null && (a.switch(m), a.continued.push(() => d(!0)), a = null), n?.(S), n = void 0;
    };
    c.promise.then(b, (g) => b(null, g || "unknown"));
  }), Hn(() => {
    n?.(Ee), n = void 0;
    for (const p of s) p.reject(Ee);
    f !== null && queueMicrotask(() => d(!0));
  }), i;
}
function Ra(e) {
  return (M?.get(e) ?? e).v === K;
}
// @__NO_SIDE_EFFECTS__
function wn(e) {
  const t = /* @__PURE__ */ Ln(e);
  return q || Ss(t), t;
}
// @__NO_SIDE_EFFECTS__
function Qi(e) {
  const t = /* @__PURE__ */ Ln(e);
  return t.equals = Bi, t;
}
function Ca(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) ee(t[r]);
  }
}
function Fr(e) {
  var t = N, r = e.parent;
  if (!Ie && r !== null && e.v !== K && (r.f & 24576) !== 0)
    return da(), rr(e), e.v;
  Ce(r);
  var n = Qt;
  try {
    return Ca(e), As(e);
  } finally {
    Ce(t);
  }
}
function Yt(e) {
  var t = e;
  if (Vr(t)) {
    var r = j?.records, n = r?.get(t);
    n !== void 0 && Ar(n.deps, n.dv) ? (r.delete(t), Rs(t, n)) : Fr(t);
  }
}
function gr(e) {
  var t = ae, r = t.get(e);
  if (r !== void 0 || ie !== null && (e.f & 512) === 0 && (r = Sl(e), r !== void 0))
    return r;
  var n = Zt, i = j, s = M.get(e), a = s ?? e, l = s === void 0 ? (e.f & kt) !== 0 : s.assigned, f = i.get_record(e);
  return l && !Qn((f ?? e).deps, a.wv) ? r = a : f !== void 0 && Ar(f.deps, f.dv) ? r = f : s === void 0 && !l && e.dv !== null && Ar(e.deps, e.dv) ? r = e : (Fr(e), r = i.records?.get(e) ?? e), (e.f & 512) !== 0 ? t.set(e, r) : ie !== null && El(e, r, n), r;
}
function Pa(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), Xn(t), t.fn !== null && (t.teardown = vt), Zn(t), Vn(t));
}
function Ji(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && Pt(t);
}
var Xi, Q = null, lt = null, E = null, cr = null, D = null;
function gn(e) {
  D = e;
}
function Br(e) {
  var t = D = {
    reverted_values: new Map(D?.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: D
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function Zi(e) {
  for (var t = D; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var M = null, ae = null, j = null, mn = null, vr = /* @__PURE__ */ new Set(), mt = /* @__PURE__ */ new Set(), Kt = !1, Gt = null, mr = null, es = 0;
var it = null, Gr = 0, qa = 1, yr = null, yn = /* @__PURE__ */ new WeakMap(), Qr = /* @__PURE__ */ new WeakMap(), re = /* @__PURE__ */ new WeakMap(), je = /* @__PURE__ */ new WeakMap(), Ft = /* @__PURE__ */ new WeakMap(), He = /* @__PURE__ */ new WeakMap(), De = /* @__PURE__ */ new WeakMap(), At = /* @__PURE__ */ new WeakMap(), Mt = /* @__PURE__ */ new WeakMap(), Jr = /* @__PURE__ */ new WeakMap(), zt = /* @__PURE__ */ new WeakMap(), x = /* @__PURE__ */ new WeakSet(), Ve = class ts {
  constructor() {
    qn(this, x), R(this, "id", qa++), R(this, "started", !1), R(this, "linked", !0), R(this, "prev", null), R(this, "next", null), R(this, "async_deriveds", /* @__PURE__ */ new Map()), R(this, "current", /* @__PURE__ */ new Map()), R(this, "previous", /* @__PURE__ */ new Map()), R(this, "records", null), R(this, "folded", []), T(this, yn, /* @__PURE__ */ new Map()), T(this, Qr, /* @__PURE__ */ new Map()), T(this, re, /* @__PURE__ */ new Map()), T(this, je, []), T(this, Ft, null), T(this, He, /* @__PURE__ */ new Map()), T(this, De, []), T(this, At, /* @__PURE__ */ new Set()), T(this, Mt, /* @__PURE__ */ new Set()), R(this, "is_fork", !1), R(this, "merged", null), R(this, "merge_requests", /* @__PURE__ */ new Set()), T(this, Jr, !1), T(this, zt, !1), lt === null ? Q = lt = this : (lt.next = this, this.prev = lt), lt = this;
  }
  is_skipped(t) {
    for (var r = t; r !== null; r = r.parent) if (y(x, this, Bt).call(this, r)) return !0;
    return !1;
  }
  is_blocked_by(t, r = null) {
    if (!q) return !1;
    for (var n = t; n !== null && n !== r; n = n.parent)
      if (y(x, this, Bt).call(this, n) || (n.f & 16512) === 128 && n.b.is_pending) return !1;
    return n === r;
  }
  is_boundary_ready(t) {
    if (!q) return !0;
    for (var r = t; r !== null; r = r.parent) if ((r.f & 24576) !== 0 || y(x, this, Bt).call(this, r)) return !1;
    for (var n = Q; n !== null; n = n.next)
      if (!(n !== this && !o(Jr, n))) {
        for (const i of o(re, n).keys()) if (this.is_blocked_by(i, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    o(At, this).add(t), o(Mt, this).delete(t);
  }
  unskip_effect(t) {
    (o(At, this).delete(t) || !o(Mt, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((r) => o(At, r).has(t)))) && this.revalidate_branch(t), o(Mt, this).add(t);
  }
  unskip_new_effect(t) {
    o(Mt, this).add(t);
  }
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var n = r.f;
      (n & 24576) === 0 && !y(x, this, Bt).call(this, r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, Z), this.revalidate_branch(r));
    }
  }
  capture(t, r, n, i = !1, s = null) {
    var a = this.previous.get(t), l = Ha(this, t);
    a === void 0 && (a = l?.previous.get(t), a === void 0 && (t.v !== K || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & gt) !== 0,
      assigned: (t.f & kt) !== 0
    }), a !== void 0 && this.previous.set(t, a)), Ie ? Zi(t) : a !== void 0 && (D?.reverted_values.set(t, a), D?.derived_cache.clear());
    var f = {
      v: r,
      wv: n ? t.wv : Gn(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & Nn) !== 0
    };
    this.current.set(t, f), dr && (ht ?? (ht = /* @__PURE__ */ new Set())).add(t), M?.set(t, f), n && Kr(), ae?.delete(t), !this.is_fork && l !== null && l.previous.set(t, f), !this.is_fork && !n && l === null && Ua(t, f), n || (it = null, Gr = 0, this.mark(t, Re, s), it = null, pi && Qt.size > 0 && Ya === 0 && Ga());
  }
  deactivate() {
    E = cr = M = ae = j = null;
  }
  flush() {
    var t = Br(this.previous);
    try {
      if (y(x, this, li).call(this), vr.size > 0) for (const r of vr)
        vr.delete(r), r.linked && !o(zt, r) && y(x, r, li).call(r);
    } finally {
      es = 0, mn = null, Gt = null, mr = null, D = t.parent, this.deactivate();
    }
  }
  discard() {
    y(x, this, is).call(this, o(Qr, this));
    for (const t of this.async_deriveds.values()) t.reject(Ee);
    y(x, this, kr).call(this), o(Ft, this)?.resolve();
  }
  commit_writes() {
    q && (C(Jr, this, !0), y(x, this, Da).call(this), this.linked && this.prev !== null && y(x, this, ja).call(this));
  }
  increment(t) {
    if (q) {
      var r = o(re, this).get(t) ?? 0;
      o(re, this).set(t, r + 1);
    }
  }
  decrement(t) {
    q && (o(je, this).push(t), !o(zt, this) && (C(zt, this, !0), Ze(() => {
      C(zt, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    o(yn, this).set(t, Je?.size ? Je : null);
  }
  ondiscard(t) {
    o(Qr, this).set(t, Je?.size ? Je : null);
  }
  settled() {
    return (o(Ft, this) ?? C(Ft, this, Ii())).promise;
  }
  static ensure() {
    if (E === null) {
      const t = E = new ts();
      cr === null && !Kt && Ze(() => {
        t.started || t.flush();
      });
    }
    return E;
  }
  activate() {
    if (E = this, j = this, yr !== this.id && (yr = null), !q) {
      M = ae = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      M = ae = null;
      return;
    }
    M = new Map(this.current), ae = /* @__PURE__ */ new Map();
    for (let t = Q; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && y(x, t, ns).call(t, this)) this.folded.push(t);
        else for (const [r, n] of t.previous) !M.has(r) && ((r.f & 2) !== 0 || !r.equals(n.v)) && M.set(r, n);
  }
  get_record(t) {
    for (var r = this.records?.get(t), n = this.folded.length; r === void 0 && n--; ) r = this.folded[n].records?.get(t);
    return r;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null) {
      var s = nr(), a = i.length;
      if (Gr += a, Gr > 1e5 && it === null && (it = /* @__PURE__ */ new Set()), it !== null) {
        if (it.has(t)) return;
        it.add(t);
      }
      for (var l = 0; l < a; l++) {
        var f = i[l], d = f.f;
        if (!(!s && f === N)) {
          var p = (d & Re) === 0;
          if (pi && (d & 131072) !== 0)
            this.is_fork || (p && X(f, r), Qt.add(f));
          else if ((d & 2) !== 0) {
            p && X(f, r);
            var c = f;
            ae?.delete(c), this.mark(c, Z, n);
          } else if (p) {
            var h = f;
            (d & 16) !== 0 && ze !== null && (X(h, r), ze.add(h)), n !== null ? (X(h, r), n.push(h)) : this.schedule(h, r);
          }
        }
      }
    }
  }
  schedule(t, r) {
    if (mn = t, j !== null && j !== this && t !== A) {
      y(x, this, br).call(this, t, (t.f & 2097152) !== 0 ? r : Z);
      return;
    }
    if (cr !== this && A === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        y(x, this, br).call(this, t, Z);
        return;
      }
      r = Z;
    }
    y(x, this, ss).call(this, t, r);
  }
};
Xi = Ve;
function ai() {
  if (!q) return !1;
  if (this.is_fork) return !0;
  for (const e of o(re, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function Bt(e) {
  return o(At, this).has(e) || (e.f & 33554432) !== 0 && !o(Mt, this).has(e);
}
function La() {
  var e = [];
  for (const i of o(De, this))
    if (!((i.f & 16384) !== 0 || (i.f & 6144) === 0)) {
      for (var t = i, r = !1; t.parent !== null; ) {
        t = t.parent;
        var n = t.f;
        if ((n & 96) !== 0) {
          if ((n & 1024) === 0) {
            r = !0;
            break;
          }
          t.f ^= Ne;
        }
      }
      r || e.push(t);
    }
  return C(De, this, []), e;
}
function li() {
  for (var e = this; e !== null; ) e = y(x, e, Ia).call(e);
}
function Ia() {
  if (E = cr = this, o(je, this).length > 0) {
    for (const u of o(je, this)) {
      var e = o(re, this).get(u) ?? 0;
      e <= 1 ? o(re, this).delete(u) : o(re, this).set(u, e - 1);
    }
    o(je, this).length = 0;
  }
  if (D?.derived_cache.clear(), q && this.started && yr !== this.id && y(x, this, rs).call(this, this.current.keys()), this.started = !0, yr = this.id, o(He, this).size > 0) {
    for (const [u, v] of o(He, this)) y(x, this, ss).call(this, u, v);
    o(He, this).clear();
  }
  this.activate();
  for (var t = Gt = [], r = [], n = mr = []; o(De, this).length > 0; ) {
    es++ > 1e3 && (y(x, this, kr).call(this), Fa());
    for (const u of y(x, this, La).call(this)) try {
      y(x, this, Wa).call(this, u, t, r);
    } catch (v) {
      throw bn(u, !0), y(x, this, ai).call(this) || this.discard(), v;
    }
    if (o(De, this).length > 0) {
      for (const u of r) o(De, this).push(u);
      for (const u of t) o(De, this).push(u);
      r.length = 0, t.length = 0;
    }
  }
  if (E = null, n.length > 0) {
    var i = Xi.ensure();
    for (const u of n) (u.f & 1024) === 0 && i.schedule(u, Z);
  }
  if (Gt = null, mr = null, this.merge_requests.size > 0) {
    const u = Array.from(this.merge_requests, ce).filter((v) => v !== this && v.linked && !v.is_fork).sort((v, m) => v.id - m.id);
    if (this.merge_requests.clear(), u.length > 0) {
      y(x, this, Et).call(this, r), y(x, this, Et).call(this, t);
      for (var s = this, a = u.length; a--; ) {
        var l = u[a];
        l !== s && (y(x, l, oi).call(l, s), s = l);
      }
      return s;
    }
  }
  if (y(x, this, ai).call(this)) {
    y(x, this, Et).call(this, r), y(x, this, Et).call(this, t);
    for (const u of o(At, this)) bn(u);
    return n.length > 0 ? E : null;
  }
  const f = y(x, this, za).call(this);
  if (f)
    return y(x, this, Et).call(this, r), y(x, this, Et).call(this, t), y(x, f, oi).call(f, this), f;
  if (q && mt.size > 0)
    for (const u of mt) u.is_ready(this) && (u.reveal(), u.queue_effects(t));
  y(x, this, as).call(this, !0), y(x, this, is).call(this, o(yn, this));
  var d = dr, p = ht;
  try {
    dr = !0;
    var c = ui(r);
    W && fi !== null && fi(), ui(t, c);
  } finally {
    dr = d, ht = p;
  }
  o(Ft, this)?.resolve();
  var h = E;
  if (o(re, this).size === 0 && (o(De, this).length === 0 || h !== null) && y(x, this, kr).call(this), q && this.commit_writes(), h !== null && D !== null)
    for (const [u, v] of D.reverted_values) h.previous.get(u)?.wv !== v.wv && D.reverted_values.delete(u);
  return h;
}
function rs(e) {
  if (q) {
    var t = new Set(e), r = /* @__PURE__ */ new Set();
    for (const a of t) {
      var n = a.reactions;
      if (n !== null)
        for (const l of n) {
          var i = l.f;
          if ((i & 2) !== 0) {
            (i & 1024) !== 0 && X(l, Z), t.add(l);
            continue;
          }
          var s = l;
          r.has(s) || (r.add(s), (i & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, Z));
        }
    }
  }
}
function Wa(e, t, r) {
  e.f ^= Ne;
  for (var n = e.first; n !== null; ) {
    var i = n.f, s = (i & 96) !== 0;
    if (!(s && (i & 1024) !== 0 || (i & 139264) !== 0 || y(x, this, Bt).call(this, n)) && n.fn !== null) {
      s ? n.f ^= Ne : (i & 4) !== 0 ? t.push(n) : q && (i & 16777224) !== 0 ? r.push(n) : Vr(n) && Pt(n);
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
function za() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && y(x, this, ns).call(this, e)) return e;
  return null;
}
function ns(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function oi(e) {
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
    (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(n, i), e.records?.delete(n), Or(n, t);
  }
  if (e.async_deriveds.clear(), o(re, e).size > 0) {
    for (const [n, i] of o(re, e)) o(re, this).set(n, (o(re, this).get(n) ?? 0) + i);
    o(re, e).clear();
  }
  if (o(je, e).length > 0) {
    for (const n of o(je, e)) o(je, this).push(n);
    o(je, e).length = 0;
  }
  if (o(He, e).size > 0) {
    for (const [n, i] of o(He, e)) y(x, this, br).call(this, n, i);
    o(He, e).clear();
  }
  const r = () => e.discard();
  this.oncommit(r), this.ondiscard(r), e.merged = this, y(x, e, kr).call(e);
}
function br(e, t) {
  (t === 2048 || o(He, this).get(e) !== 2048) && o(He, this).set(e, t);
}
function Et(e) {
  for (var t = 0; t < e.length; t += 1) {
    var r = e[t], n = r.f & (Re | Z);
    n !== 0 && (y(x, this, br).call(this, r, r.dv === null ? Z : n), X(r, Ne));
  }
}
function Da() {
  if (q) {
    for (let i = Q; i !== null; i = i.next)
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
          n && e ? i.discard() : t.length > 0 && (y(x, i, rs).call(i, t), vr.add(i));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function is(e) {
  Yr(() => {
    for (const [r, n] of e) {
      if (n === null) {
        r(this);
        continue;
      }
      var t = Br();
      for (const [i, s] of n) t.reverted_values.has(i) && t.reverted_values.set(i, s);
      try {
        r(this);
      } finally {
        D = t.parent;
      }
    }
  }), e.clear();
}
function ss(e, t) {
  (e.f & 2048) === 0 && X(e, t), o(De, this).push(e);
}
function as(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [n, i] of t) {
      if ((n.f & 16386) === 0) {
        var r = (n.f & 4194304) !== 0 && kn(i) && !kn(n);
        if (e && !r && (Rs(n, i), (n.f & 4194304) !== 0))
          for (let s = Q; s !== null; s = s.next) s !== this && !s.records?.has(n) && s.async_deriveds.get(n)?.reject(Ee);
        Nl(n);
      }
      Or(n, i);
    }
  }
}
function ja() {
  if (q) {
    var e = this.prev, t = Q;
    e.next = this.next, this.next === null ? lt = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = Q = this, this.id = t.id - 1;
  }
}
function kr() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? Q = t : e.next = t, t === null ? lt = e : t.prev = e, this.linked = !1, y(x, this, as).call(this);
  }
}
var fi = null;
function In(e) {
  var t = Kt, r = j !== E ? j : null;
  Kt = !0;
  try {
    var n;
    for (e && (In(), n = e()); ; ) {
      if (Ea(), E === null) return n;
      E.flush();
    }
  } finally {
    Kt = t, j = r;
  }
}
function Fa() {
  if (0) {
    var e;
    for (const r of E.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    ma();
  } catch (r) {
    Ae(r, mn);
  }
}
var dr = !1, ht = null, ze = null, Je = null;
function Ba(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function ui(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !E?.is_skipped(i) && !Ba(i) && Vr(i)) {
      ze = /* @__PURE__ */ new Set();
      var s = Xt;
      if (Pt(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && ms(i), ze?.size > 0) {
        var a = D;
        t !== null && Br(t);
        var l = Je;
        Je = new Map(t);
        try {
          for (const d of ze) {
            if ((d.f & 24576) !== 0 || E?.is_skipped(d)) continue;
            const p = [d];
            let c = d.parent;
            for (; c !== null; )
              ze.has(c) && (ze.delete(c), p.push(c)), c = c.parent;
            for (let h = p.length - 1; h >= 0; h--) {
              const u = p[h];
              (u.f & 24576) !== 0 || E?.is_skipped(u) || Pt(u);
            }
          }
        } finally {
          Je = l, ze?.clear(), D = a;
        }
      }
      if (Xt !== s && E !== null && ht !== null) for (const d of ht) {
        var f = E.current.get(d);
        f !== void 0 && f.wv > s && (t ?? (t = /* @__PURE__ */ new Map())).set(d, f);
      }
    }
    ht?.clear();
  }
  return ze = null, t;
}
function Ha(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function Ua(e, t) {
  Kr(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | gt : e.f & ~gt, (e.f & 2) !== 0 && (e.f |= kt, rr(e));
}
function Ka(e) {
  var t = M, r = ae, n = j;
  M = ae = j = null;
  try {
    e();
  } finally {
    M = t, ae = r, j = n;
  }
}
function bn(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    X(e, Ne);
    for (var r = e.first; r !== null; )
      bn(r, t), r = r.next;
  }
}
function ci(e, t) {
  return e.label = t, Va(e.v, t), e;
}
function Va(e, t) {
  var r;
  try {
    r = e?.[fa];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var Qt = /* @__PURE__ */ new Set();
var Ya = 0;
function Jt(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: ji,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function le(e, t) {
  const r = Jt(e, t);
  return Ss(r), r;
}
// @__NO_SIDE_EFFECTS__
function Wn(e, t = !1, r = !0) {
  const n = Jt(e);
  if (t || (n.equals = Bi), Cn && r && H !== null && H.l !== null) {
    var i;
    ((i = H.l).s ?? (i.s = [])).push(n);
  }
  return n;
}
function hr(e) {
  A !== null && (!ge || (A.f & 131072) !== 0) && nr() && (A.f & 4325394) !== 0 && (be === null || !be.has(e)) && $a();
}
function Y(e, t, r = !1) {
  return hr(e), Qe(e, t, r);
}
function Qe(e, t, r = !1) {
  let n = r ? ot(t) : t;
  return $r(e, n, mr);
}
function $r(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = M?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = Ve.ensure();
    (e.f & 67110914) === 2050 && Fr(e), s.capture(e, t, n, !1, r), nr() && N !== null && (N.f & 1024) !== 0 && (N.f & 96) === 0 && (ue === null ? kl([e]) : ue.push(e));
  } else Ie && Zi(e);
  return t;
}
function Ga() {
  Ka(Qa);
}
function Qa() {
  for (const e of Qt) {
    (e.f & 1024) !== 0 && X(e, Z);
    let t;
    try {
      t = Vr(e);
    } catch {
      t = !0;
    }
    t && Pt(e);
  }
  Qt.clear();
}
function vi(e) {
  Qe(e, e.v + 1);
}
var Ja = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function Xr(e) {
  return (M?.get(e) ?? e).v;
}
function di(e) {
  return ((Ie && e.wv <= Ur ? D?.reverted_values.get(e) : void 0) ?? M?.get(e) ?? e).v;
}
function ot(e) {
  if (typeof e != "object" || e === null || or in e || zi in e) return e;
  const t = Li(e);
  if (t !== ta && t !== ra) return e;
  var r = /* @__PURE__ */ new Map(), n = qi(e), i = /* @__PURE__ */ le(0), s = null, a = pt, l = (h) => {
    if (pt === a) return h();
    var u = A, v = pt;
    de(null), mi(a);
    var m = h();
    return de(u), mi(v), m;
  };
  n && r.set("length", /* @__PURE__ */ le(e.length, s));
  var f = "";
  let d = !1;
  function p(h) {
    if (!d) {
      d = !0, f = h, ci(i, `${f} version`);
      for (const [u, v] of r) ci(v, Xa(f, u));
      d = !1;
    }
  }
  var c = (h, u) => l(() => {
    var v = u?.writable ? u.value : K, m = /* @__PURE__ */ le(v, s);
    try {
      m.v = ot(v);
    } catch {
    }
    return m;
  });
  return new Proxy(e, {
    defineProperty(h, u, v) {
      (!("value" in v) || v.configurable === !1 || v.enumerable === !1 || v.writable === !1) && ba(), hr(i);
      var m = r.get(u);
      return m === void 0 ? l(() => {
        var _ = /* @__PURE__ */ le(v.value, s);
        return r.set(u, _), _;
      }) : Qe(m, v.value, !0), !0;
    },
    deleteProperty(h, u) {
      hr(i);
      var v = r.get(u);
      return v === void 0 && u in h && (v = c(u, at(h, u)), r.set(u, v)), v !== void 0 && (Qe(v, K), vi(i)), !0;
    },
    get(h, u, v) {
      if (u === or) return e;
      var m = r.get(u), _ = u in h;
      if (m === void 0 && (!_ || at(h, u)?.writable) && (m = l(() => {
        var g = ot(_ ? h[u] : K), S = /* @__PURE__ */ le(g, s);
        return S;
      }), r.set(u, m)), m !== void 0) {
        var b = k(m);
        return b === K ? void 0 : b;
      }
      return Reflect.get(h, u, v);
    },
    getOwnPropertyDescriptor(h, u) {
      this.has?.(h, u);
      var v = Reflect.getOwnPropertyDescriptor(h, u), m = r.get(u);
      if (m !== void 0) {
        var _ = k(m);
        if (_ === K) return;
        if (v && "value" in v) v.value = _;
        else return {
          enumerable: !0,
          configurable: !0,
          value: _,
          writable: !0
        };
      }
      return v;
    },
    has(h, u) {
      if (u === or) return !0;
      var v = r.get(u), m = v === void 0 && Reflect.has(h, u);
      return v !== void 0 || (N !== null || A !== null) && (!m || at(h, u)?.writable) ? (v === void 0 && (v = l(() => {
        var _ = m ? ot(h[u]) : K, b = /* @__PURE__ */ le(_, s);
        return b;
      }), r.set(u, v)), k(v) !== K) : m;
    },
    set(h, u, v, m) {
      hr(i);
      var _ = r.get(u), b = u in h;
      if (n && u === "length") for (var g = v; g < Xr(_); g += 1) {
        var S = r.get(g + "");
        S === void 0 && g in h && (S = c(g + "", at(h, g)), r.set(g + "", S)), S !== void 0 && Qe(S, K);
      }
      var $ = at(h, u);
      if (_ === void 0)
        (!b || $?.writable) && (_ = c(u, $), Qe(_, ot(v)), r.set(u, _));
      else {
        b = Xr(_) !== K;
        var I = l(() => ot(v));
        Qe(_, I);
      }
      if ($?.set && $.set.call(m, v), !b) {
        if (n && typeof u == "string") {
          var U = r.get("length"), L = Number(u);
          Number.isInteger(L) && L >= Xr(U) && Qe(U, L + 1);
        }
        vi(i);
      }
      return !0;
    },
    ownKeys(h) {
      k(i);
      var u = Reflect.ownKeys(h).filter((_) => {
        var b = r.get(_);
        return b === void 0 || di(b) !== K;
      });
      for (var [v, m] of r) di(m) !== K && !(v in h) && u.push(v);
      return u;
    },
    setPrototypeOf() {
      ka();
    }
  });
}
function Xa(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : Ja.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var hi, Za;
var ls = Ui, os = Ui;
function el() {
  if (hi === void 0) {
    hi = window, Za = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    ls = at(t, "firstChild").get, os = at(t, "nextSibling").get, ii(e) && (e[hn] = void 0, e[dn] = null, e[ua] = void 0, e.__e = void 0), ii(r) && (r[fr] = void 0);
  }
}
function Sr() {
  return w ? w.createText("") : document.createTextNode("");
}
function yt() {
  return w ? w.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function et(e) {
  return w ? w.getFirstChild(e) : ls.call(e);
}
// @__NO_SIDE_EFFECTS__
function Pe(e) {
  return w ? w.getNextSibling(e) : os.call(e);
}
function Fe(e, t) {
  if (!O) return /* @__PURE__ */ et(e);
  var r = /* @__PURE__ */ et(P);
  if (r === null) r = ke(P, Sr());
  else if (t && qe(r) !== 3) {
    var n = Sr();
    return $t(r, n), se(n), n;
  }
  return t && Dn(r), se(r), r;
}
function zn(e, t = !1) {
  if (!O) {
    var r = /* @__PURE__ */ et(e);
    return rl(r) && St(r) === "" ? /* @__PURE__ */ Pe(r) : r;
  }
  if (t) {
    if (qe(P) !== 3) {
      var n = Sr();
      return P && $t(P, n), se(n), n;
    }
    Dn(P);
  }
  return P;
}
function Er(e, t = !1) {
  if (!O) return /* @__PURE__ */ et(e);
  var r = Fe(e, t);
  return xe(e), r;
}
function Me(e, t = 1, r = !1) {
  let n = O ? P : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ Pe(n);
  if (!O) return n;
  if (r) {
    if (qe(n) !== 3) {
      var s = Sr();
      return n === null ? i && nl(i, s) : $t(n, s), se(s), s;
    }
    Dn(n);
  }
  return se(n), n;
}
function fs(e) {
  if (w) {
    for (var t = w.getFirstChild(e); t !== null; ) {
      var r = w.getNextSibling(t);
      w.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function us() {
  return !q && Je === null ? !1 : (N.f & On) !== 0;
}
function cs(e, t, r) {
  return w ? w.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function bt() {
  return w ? w.createFragment() : document.createDocumentFragment();
}
function tl(e = "") {
  return w ? w.createComment(e) : document.createComment(e);
}
function vs(e, t, r = "") {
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
function Dn(e) {
  if (w || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && qe(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function rl(e) {
  return w ? !!e && qe(e) === 8 : e instanceof Comment;
}
function qe(e) {
  if (e != null) {
    if (w) {
      const t = w.getNodeType(e);
      return va[t];
    }
    return e.nodeType;
  }
}
function jn(e) {
  return w ? "" : e.nodeName;
}
function ds(e) {
  return w ? w.getLastChild(e) : e.lastChild;
}
function hs(e) {
  return w ? w.getParent(e) : e.parentNode;
}
function ke(e, t) {
  return w ? (w.insert(e, t, null), t) : e.appendChild(t);
}
function $t(e, t) {
  if (w) {
    var r = w.getParent(e);
    w.insert(r, t, e);
    return;
  }
  e.before(t);
}
function nl(e, t) {
  if (w) {
    var r = w.getParent(e), n = w.getNextSibling(e);
    w.insert(r, t, n);
    return;
  }
  e.after(t);
}
function Fn(e) {
  if (w) {
    w.remove(e);
    return;
  }
  e.remove();
}
function il(e, t) {
  return w ? (w.remove(t), t) : e.removeChild(t);
}
function sl(e, t) {
  if (w) {
    w.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function St(e) {
  return w ? w.getText(e) : e.nodeValue;
}
function Bn(e, t) {
  return w ? w.getAttribute(e, t) : e.getAttribute(t);
}
function _s(e, t) {
  if (w) {
    w.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function _i(e, t) {
  return w ? w.hasAttribute(e, t) : e.hasAttribute(t);
}
function al(e, t) {
  w && Hi("innerHTML"), e.innerHTML = t;
}
function ll(e, t) {
  return w && Hi("importNode"), document.importNode(e, t);
}
function ps(e, t, r, n) {
  if (w) {
    w.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function ol(e, t, r, n) {
  if (w) {
    w.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function fl(e, t, r) {
  e.classList.toggle(t, r);
}
function ul(e) {
  var t = N;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Ae(e, t);
}
function Ae(e, t) {
  if (e === Xe) throw e;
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
function cl(e) {
  N === null && (A === null && ga(e), wa()), Ie && pa(e);
}
function vl(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Le(e, t) {
  var r = N;
  r !== null && (r.f & 8192) !== 0 && (e |= An);
  var n = {
    ctx: H,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Re | 512,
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
    Gt !== null ? Gt.push(n) : Ve.ensure().schedule(n, Re);
  else if (t !== null) {
    try {
      Pt(n);
    } catch (a) {
      throw ee(n), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= Ir));
  }
  if (i !== null && (i.parent = r, r !== null && vl(i, r), A !== null && (A.f & 2) !== 0 && (e & 64) === 0)) {
    var s = A;
    (s.effects ?? (s.effects = [])).push(i);
  }
  return n;
}
function dl() {
  return A !== null && !ge;
}
function Hn(e) {
  const t = Le(8, null);
  return X(t, Ne), t.teardown = e, t;
}
function Un(e) {
  cl("$effect");
  var t = N.f;
  if (!A && (t & 32) !== 0 && H !== null && !H.i) {
    var r = H;
    (r.e ?? (r.e = [])).push(e);
  } else return ws(e);
}
function ws(e) {
  return Le(4 | aa, e);
}
var pi = !1;
function hl(e) {
  Ve.ensure();
  const t = Le(64 | Lt, e);
  return () => {
    ee(t);
  };
}
function _l(e) {
  Ve.ensure();
  const t = Le(64 | Lt, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? It(t, () => {
      ee(t), n(void 0);
    }) : (ee(t), n(void 0));
  });
}
function pl(e) {
  return Le(4, e);
}
function wl(e) {
  return Le(Nn | Lt, e);
}
function Kn(e, t = 0) {
  return Le(8 | t, e);
}
function xr(e, t = [], r = [], n = []) {
  Ma(n, t, r, (i) => {
    Le(8, () => {
      e(...i.map(k));
    });
  });
}
function Hr(e, t = 0) {
  var r = Le(16 | t, e);
  return r;
}
function fe(e) {
  return Le(32 | Lt, e);
}
function gs(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Ie, n = Ur, i = D, s = A;
    gi(!0), de(null);
    try {
      t.call(null);
    } catch (a) {
      Ae(a, e.parent);
    } finally {
      gi(r, n), gn(i), de(s);
    }
  }
}
function Vn(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    Xn(r);
    var n = r.next;
    (r.f & 64) !== 0 ? r.parent = null : ee(r, t), r = n;
  }
}
function gl(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 32) === 0 && ee(t), t = r;
  }
}
function ee(e, t = !0) {
  var r = !1, n = W ? Ue(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (ml(e.nodes.start, e.nodes.end), r = !0), e.f |= vn, Vn(e, t && !r), Zn(e);
    var i = e.nodes && e.nodes.t;
    if (i !== null) for (const a of i) a.stop();
    gs(e);
  } finally {
    W && Ke(n);
  }
  e.f ^= vn, e.f |= Wi;
  var s = e.parent;
  s !== null && s.first !== null && ms(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function ml(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Pe(e);
    Fn(e), e = r;
  }
}
function ms(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function It(e, t, r = !0) {
  var n = [];
  e.f |= 256, ys(e, n, !0);
  var i = () => {
    r && ee(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var a = D, l = () => {
      if (!--s) {
        var d = D;
        try {
          a && (a.derived_cache.clear(), gn(a)), i();
        } finally {
          a && gn(d);
        }
      }
    };
    for (var f of n) f.out(l);
  } else i();
}
function ys(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= An;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const l of n) (l.is_global || r) && t.push(l);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 64) === 0) {
        var a = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        ys(i, t, a ? r : !1);
      }
      i = s;
    }
  }
}
function Mr(e) {
  e.f &= -257, bs(e, !0);
}
function bs(e, t) {
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= An;
    var r = q && (e.f & 128) !== 0 && e.b?.is_pending;
    ((e.f & 1024) === 0 || r) && Ve.ensure().schedule(e, Z);
    for (var n = e.first; n !== null; ) {
      var i = n.next, s = (n.f & 65536) !== 0 || (n.f & 32) !== 0;
      bs(n, s ? t : !1), n = i;
    }
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const l of a) (l.is_global || t) && l.in();
  }
}
function Yn(e, t) {
  if (e.nodes) {
    var r = W ? Ue(e.r) : null;
    try {
      for (var n = e.nodes.start, i = e.nodes.end; n !== null; ) {
        var s = n === i ? null : /* @__PURE__ */ Pe(n);
        ke(t, n), n = s;
      }
    } finally {
      W && Ke(r);
    }
  }
}
var yl = null, wi = !1;
function ks() {
  wi || (wi = !0, ps(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const t of e.target.elements) t[Ut]?.();
    });
  }, { capture: !0 }));
}
function Tr(e) {
  var t = A, r = N;
  de(null), Ce(null);
  try {
    return e();
  } finally {
    de(t), Ce(r);
  }
}
function bl(e, t, r, n = r) {
  e.addEventListener(t, () => Tr(r));
  const i = e[Ut];
  i ? e[Ut] = () => {
    i(), n(!0);
  } : e[Ut] = () => n(!0), ks();
}
var Ie = !1, Ur = 0;
function gi(e, t = Xt) {
  Ie = e, Ur = t;
}
var $s = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, A = null, ge = !1;
function de(e) {
  A = e;
}
var N = null;
function Ce(e) {
  N = e;
}
var be = null;
function Ss(e) {
  A !== null && (!q && (A.f & 2097152) !== 0 || (A.f & 2) !== 0) && (be ?? (be = /* @__PURE__ */ new Set())).add(e);
}
var z = null, oe = 0, _t = null, ue = null;
function kl(e) {
  ue = e;
}
var Xt = 1, ut = 0, pt = ut;
function mi(e) {
  pt = e;
}
var Oe = 0, ie = null, Zt = 0;
function Kr() {
  Oe !== 0 && (ie?.clear(), Zt++);
}
function $l() {
  Oe = 0, ie = null;
}
function Sl(e) {
  if (ie !== null) {
    var t = ie.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function El(e, t, r) {
  ie !== null && r === Zt && ie.set(e, {
    entry: t,
    wv: t.wv
  });
}
function Gn(e = !1) {
  return e || Kr(), ++Xt;
}
function Es(e) {
  return M === null ? (Yt(e), e.wv) : (e.f & 2) !== 0 ? gr(e).wv : (M.get(e) ?? e).wv;
}
function Ar(e, t) {
  if (e !== null) {
    Oe !== 0 && M !== null && (Oe += t.length, Oe > 1e5 && (ie ?? (ie = /* @__PURE__ */ new Map())));
    for (var r = 0; r < t.length; r++) if (Es(e[r]) !== t[r]) return !1;
  }
  return !0;
}
function Qn(e, t, r = null) {
  if (e !== null) for (var n = 0; n < e.length; n++) {
    var i = e[n];
    if ((i.f & 2) === 0) {
      if (Es(i) > t) return !0;
      continue;
    }
    var s = i;
    if (M === null ? Yt(i) : s = gr(i), s.wv > t) {
      if (s === i ? (i.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (r === null) r = /* @__PURE__ */ new Set();
      else if (r.has(s)) continue;
      if (Qn(s.deps, t, r)) return !0;
      r.add(s);
    }
  }
  return !1;
}
function xs(e) {
  return (e.f & 4194320) !== 0 && j?.get_record(e) || e;
}
function Vr(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Qn(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var r = xs(e), n = r.deps, i = r.dv;
    if (i === null) return !0;
    if (M === null) {
      var s = Oe !== 0, a = Zt;
      if (s && (Oe += i.length, Oe > 1e5 && (ie ?? (ie = /* @__PURE__ */ new Map()), (t & 512) === 0 && ie.get(e) === null)))
        return !1;
      for (var l = 0, f = i.length; l < f; l++) {
        var d = n[l];
        if (Yt(d), d.wv !== i[l]) return !0;
      }
      s && (t & 514) === 2 && a === Zt && ie?.set(e, null);
    } else if (!Ar(n, i)) return !0;
  }
  return (t & 512) !== 0 && X(e, Ne), !1;
}
function Ms(e, t, r) {
  var n = e.reactions;
  if (n !== null && !(!q && be !== null && be.has(e)))
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if ((s.f & 2) !== 0) {
        var a = s;
        if (r ?? (r = /* @__PURE__ */ new Set()), r.has(a)) continue;
        r.add(a), Ms(a, t, r);
      } else t === s && E.schedule(t, r === void 0 ? Re : Z);
    }
}
var ne = null, $e = !1;
function tt(e) {
  $e && e && Tr(() => e.abort(_n));
}
function Or(e, t, r = !1) {
  if (!(!$e || !t?.ac)) {
    for (var n = Q; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === j || Jn(E, n)))) return;
    tt(t.ac), t.ac = null;
  }
}
function xl(e, t) {
  var r = E, n = (t & 2) !== 0;
  if (!(n && Ie)) {
    var i = r === null || !r.is_fork;
    Or(e, j?.records?.get(e), !0), (n ? M === null || i && kn(e) : i) && tt(e.ac);
    for (var s = Q; s !== null; s = s.next) Jn(r, s) && Or(e, s.records?.get(e), !0);
  }
}
function Ts(e) {
  tt(e.ac), e.ac = ne;
}
function kn({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function Jn(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (M === null || t.previous.size === 0 || e.folded.includes(t));
}
function Xn(e) {
  if (!$e || (e.f & 134217728) === 0) return !1;
  e.f ^= la, tt(e.ac), e.ac = null;
  for (var t = Q; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (tt(r.ac), r.ac = null);
  }
  return !0;
}
function Ml(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : j !== null && j === E;
}
function As(e) {
  const t = E;
  var r = z, n = oe, i = _t, s = ue, a = A, l = be, f = H, d = ge, p = pt, c = e.f;
  z = null, oe = 0, _t = null, ue = null, A = (c & 96) === 0 ? e : null, be = null, Ct(e.ctx), ge = !1, pt = ++ut;
  var h = ne;
  ne = null, $e && (c & 134217728) !== 0 && xl(e, c);
  try {
    e.f |= si;
    var u = e.fn, v = u();
    if (e.f |= On, yi(e, c, v, !1), nr() && ue !== null && !ge && (z !== null || oe > 0) && (e.f & 6146) === 0) for (var m = 0; m < ue.length; m++) Ms(ue[m], e);
    if (a !== null && a !== e) {
      if (ut++, a.deps !== null) for (let g = 0; g < n; g += 1) a.deps[g].rv = ut;
      if (r !== null) for (const g of r) g.rv = ut;
      ue !== null && (s === null ? s = ue : s.push(...ue));
    }
    return v;
  } catch (g) {
    var _ = g;
    try {
      _ = ul(g);
    } finally {
      yi(e, c, _, _ === g);
    }
    return _;
  } finally {
    var b = ne?.signal;
    $e && t !== null && b !== void 0 && b.addEventListener("abort", () => {
      if (E !== null) {
        const g = ce(t);
        g !== E && g.linked && !g.is_fork && E.merge_requests.add(g);
      }
    }), e.f ^= si, z = r, oe = n, _t = i, ue = s, A = a, be = l, Ct(f), ge = d, pt = p, ne = h;
  }
}
function yi(e, t, r, n) {
  var i = e.deps, s = oe + (z === null ? 0 : z.length), a = e.dv;
  if ((e.f & 16384) !== 0) {
    tt(ne);
    return;
  }
  if ($e && ne !== null && (e.f & 134217728) === 0 && (tt(ne), ne = null), (t & 2) !== 0 && Ie) {
    for (var l = 0, f = 0; f < s; f++) {
      var d = f < oe ? i[f] : z[f - oe];
      l = Math.max(l, Is(d));
    }
    $s = {
      v: r,
      wv: l,
      e: n,
      assigned: (t & kt) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && M === null && Q !== null && Q.next !== null && Ns(e, t), z === null && M === null && a !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var p = 0; p < s; p++) a[p] = i[p].wv;
    a.length !== s && (a.length = s), (t & 2) !== 0 && Os(e, r, n), $e && (e.ac || ne) && Ts(e);
    return;
  }
  Tl(e, t, s, r, n);
}
function Os(e, t, r) {
  var n = e.f & ~kt;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Gn(!0), n = r ? n | gt : n & ~gt), e.f = n, rr(e);
}
function Tl(e, t, r, n, i) {
  var s = Ml(t);
  if (M !== null && (t & 2) !== 0) {
    var a = M.get(e);
    a !== void 0 && a.wv !== e.wv && (s = !0);
  }
  var l = e.deps, f = l;
  (z !== null || oe !== l?.length) && (f = oe === 0 ? z : l.slice(0, oe).concat(z ?? []));
  for (var d = !s && M === null && e.dv !== null ? e.dv : [], p = 0; p < r; p++) {
    var c = f[p];
    d[p] = Al(c), M !== null && (t & 2) !== 0 && (d[p] !== c.wv || (c.f & 1026) === 2) && (s = !0);
  }
  d.length !== r && (d.length = r), !s && M !== null && (t & 2) !== 0 && Ns(e, t);
  var h = s || Cs(e), u = dl() && (e.f & 512) !== 0, v = e.edges;
  if (s && v !== null) {
    if (z !== null) {
      e.edges = v = v.slice();
      for (c of z) if (!qt.call(v, c)) {
        var m;
        v.push(c), u && ((m = c).reactions ?? (m.reactions = [])).push(e);
      }
    }
  } else if (!h && v === l) {
    if (v !== null) for (p = oe; p < v.length; p++) Nr(e, v[p]);
    if (u && z !== null) {
      var _;
      for (c of z) ((_ = c).reactions ?? (_.reactions = [])).push(e);
    }
    e.edges = f;
  } else {
    var b = new Set(f);
    if (h) for (var g = Q; g !== null; g = g.next) for (c of g.records?.get(e)?.deps ?? []) b.add(c);
    var S = h ? Array.from(b) : f;
    for (c of v ?? []) b.delete(c) || Nr(e, c);
    if (u) {
      var $;
      for (c of b) (($ = c).reactions ?? ($.reactions = [])).push(e);
    }
    e.edges = S;
  }
  if (s) {
    var I = j;
    (I.records ?? (I.records = /* @__PURE__ */ new Map())).set(e, (t & 2) !== 0 ? {
      deps: f,
      dv: d,
      v: n,
      e: i,
      wv: Ol(e, I, n, i),
      ac: ne
    } : {
      deps: f,
      dv: d,
      ac: ne
    });
  } else
    e.deps = f, e.dv = d, $e && (e.ac || ne) && Ts(e), (t & 2) !== 0 && (Os(e, n, i), j?.records?.delete(e));
}
function Ns(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = $e ? e.ac : null, s = i !== null && E !== null && E.is_fork && !i.signal.aborted, a = Q; a !== null; a = a.next) if (a !== j && !a.records?.has(e) && (i === null || s || Jn(E, a))) {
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
function Al(e) {
  if (M === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var t = ae.get(e);
    return t !== void 0 ? t.wv : _t?.get(e) ?? -1;
  }
  return (M.get(e) ?? e).wv;
}
function Ol(e, t, r, n) {
  if (!n) {
    var i = t.get_record(e);
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
  return Gn(!0);
}
function Rs(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | gt : r.f & ~gt) & ~kt, rr(r);
  }
  $e && tt(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function Cs(e) {
  for (var t = Q; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Nl(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Cs(e))) {
    for (var n of t) (r === null || !qt.call(r, n)) && Nr(e, n);
    e.edges = r;
  }
}
function Ps(e, t) {
  var r = e.reactions ?? (e.reactions = []);
  qt.call(r, t) || r.push(t);
}
function Nr(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Zs.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (z === null || !qt.call(z, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, ae?.delete(s)), s.v !== K && rr(s), $e && Xn(s)) {
      Kr(), X(s, Re), s.dv = null;
      for (var a = Q; a !== null; a = a.next) a.records?.delete(s);
      ae?.delete(s);
    }
    Pa(s), Zn(s);
  }
}
function Zn(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) Nr(e, t[r]);
}
function Pt(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    X(e, Ne);
    var r = N;
    N = e;
    var n = W ? Ue(e.r) : null;
    if (0)
      var i, s;
    try {
      (t & 16777232) !== 0 ? gl(e) : Vn(e), gs(e);
      var a = As(e);
      if (e.teardown = typeof a == "function" ? a : null, e.wv = Xt, 0)
        for (var l of e.edges) ;
    } finally {
      N = r, W && Ke(n);
    }
  }
}
async function Rl() {
  if (q) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), In();
}
function k(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  yl?.add(e);
  var i = null;
  if (A !== null && !ge && !(N !== null && (N.f & 16384) !== 0) && (be === null || !be.has(e))) {
    n = r && (e.f & 512) === 0 && (A.f & 512) !== 0;
    var s = A.deps;
    if ((A.f & 2097152) !== 0)
      e.rv < ut && (e.rv = ut, z === null && s !== null && s[oe] === e ? oe++ : z === null ? z = [e] : z.push(e));
    else {
      i = A;
      var a = A.edges;
      (a === null || !qt.call(a, e)) && (A.edges = a === null ? [e] : [...a, e]), Ps(e, A);
    }
  }
  if (0) {
    if (!ge && j === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (tracing_mode_flag && !ge && tracing_expressions !== null && A !== null && tracing_expressions.reaction === A && !e.trace) {
      if (l)
        var f, d;
    }
  }
  if (Ie) {
    var p = Ls(e);
    if (p !== void 0) {
      if (p.e) throw p.v;
      return p.v;
    }
  }
  var c;
  if (r) {
    var h = e, u = (h.f & On) === 0;
    if (n && (h.f |= 512), (t & 512) === 0 && !u && Oe === 0) {
      Oe = 1;
      try {
        M === null ? Yt(h) : c = gr(h);
      } finally {
        $l();
      }
    } else M === null ? Yt(h) : c = gr(h);
    if (c !== void 0 && (h.f & 512) === 0 && A !== null && !ge && (A.f & 2097152) !== 0) {
      var v = (_t ?? (_t = /* @__PURE__ */ new Map())).get(h);
      _t.set(h, v === void 0 || v === c.wv ? c.wv : -1);
    }
    n && !u && (Ji(h), qs(h));
  } else M !== null && (c = M.get(e));
  if (i !== null && Cl(i, e, c === void 0 ? e.wv : c.wv), c !== void 0 && c !== e) {
    if (c.e) throw c.v;
    return c.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Cl(e, t, r) {
  var n = xs(e), i = n.deps;
  n.dv !== null && (i === null || !qt.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function qs(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Ps(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Ji(t), qs(t));
}
function Ls(e) {
  var t = e.wv > Ur ? void 0 : D?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (D ?? Br()).derived_cache, i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? M?.get(r), a = s === void 0 ? (r.f & kt) !== 0 : s.assigned, l = s === void 0 && !a ? r.dv : null, f = r.deps ?? [], d = a || l !== null, p = l?.length ?? f.length;
  s ?? (s = {
    v: r.v,
    wv: r.wv,
    e: (r.f & 8388608) !== 0,
    assigned: (r.f & 67108864) !== 0
  });
  for (var c = 0; d && c < p; c++) {
    var h = Is(f[c]);
    d = l === null ? h <= s.wv : h === l[c];
  }
  return d ? i = s : (Fr(r), i = $s, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function Is(e) {
  return (Ls(e) ?? M?.get(e) ?? e).wv;
}
function Yr(e) {
  var t = ge;
  try {
    return ge = !0, e();
  } finally {
    ge = t;
  }
}
var Pl = [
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
], jo = [
  ...Pl,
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
], ql = ["touchstart", "touchmove"];
function Ll(e) {
  return ql.includes(e);
}
var Il = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], Fo = [
  ...Il,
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
], Ot = /* @__PURE__ */ Symbol("events"), _r = /* @__PURE__ */ Symbol("propagation stopped at"), Ws = /* @__PURE__ */ new Set(), $n = /* @__PURE__ */ new Set();
function Wl(e, t, r, n = {}) {
  var i = w != null;
  function s(...a) {
    if (i) return Tr(() => r?.apply(this, a));
    var l = a[0];
    if (n.capture || Sn.call(t, l), n.capture || l[_r] !== t) return Tr(() => r?.call(this, l));
  }
  return ps(t, e, s, n), s;
}
function zl(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, a = Wl(e, t, r, s);
  w == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Hn(() => {
    ol(t, e, a, s);
  });
}
function ct(e, t, r) {
  (t[Ot] ?? (t[Ot] = {}))[e] = r;
}
function zs(e) {
  for (var t = 0; t < e.length; t++) Ws.add(e[t]);
  for (var r of $n) r(e);
}
var sr = /* @__PURE__ */ new Map();
function Dl(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var a = Ll(s);
        for (const d of [e, document]) {
          var l = sr.get(d);
          l === void 0 && (l = /* @__PURE__ */ new Map(), sr.set(d, l));
          var f = l.get(s);
          f === void 0 ? (d.addEventListener(s, Sn, { passive: a }), l.set(s, 1)) : l.set(s, f + 1);
        }
      }
    }
  };
  return r(qr(Ws)), $n.add(r), () => {
    for (var n of t) for (const a of [e, document]) {
      var i = sr.get(a), s = i.get(n);
      --s == 0 ? (a.removeEventListener(n, Sn), i.delete(n), i.size === 0 && sr.delete(a)) : i.set(n, s);
    }
    $n.delete(r);
  };
}
var Zr = null, en = !1;
function Sn(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[_r] === t)) {
    r || delete e[_r];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], a = s[0] || e.target;
    Zr = e, en || (en = !0, setTimeout(() => {
      en = !1, Zr = null;
    }));
    var l = 0, f = Zr === e && e[Ot];
    if (f) {
      var d = s.indexOf(f);
      if (d !== -1 && (t === document || t === window)) {
        e[Ot] = t;
        return;
      }
      var p = s.indexOf(t);
      if (p === -1) return;
      d <= p && (l = d);
    }
    if (a = s[l] || e.target, a !== t) {
      Lr(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || n;
        }
      });
      var c = A, h = N;
      de(null), Ce(null);
      try {
        for (var u, v = []; a !== null && a !== t; ) {
          try {
            var m = a[Ot]?.[i];
            m != null && (!a.disabled || e.target === a) && m.call(a, e);
          } catch (_) {
            u ? v.push(_) : u = _;
          }
          if (e.cancelBubble) {
            r || (e[_r] = t);
            break;
          }
          l++, a = l < s.length ? s[l] : null;
        }
        if (u) {
          for (let _ of v) queueMicrotask(() => {
            throw _;
          });
          throw u;
        }
      } finally {
        a = null, e[Ot] = t, delete e.currentTarget, de(c), Ce(h);
      }
    }
  }
}
var jl = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Fl(e) {
  return jl?.createHTML(e) ?? e;
}
function Bl(e) {
  var t = cs("template");
  return al(t, Fl(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Rt(e, t) {
  var r = N;
  r.nodes === null && (r.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function rt(e, t) {
  var r = (t & 1) !== 0, n, i = !e.startsWith("<!>");
  return () => {
    if (O)
      return Rt(P, null), P;
    n === void 0 && (n = Bl(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ et(n)));
    var s = ll(n, !0);
    return r ? Rt(/* @__PURE__ */ et(s), ds(s)) : Rt(s, s), s;
  };
}
function Ds() {
  if (O)
    return Rt(P, null), P;
  var e = bt(), t = tl(""), r = yt();
  return ke(e, t), ke(e, r), Rt(t, r), e;
}
function we(e, t) {
  if (O) {
    var r = N;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = P), zr();
    return;
  }
  e !== null && $t(e, t);
}
var Hl = Ir | Lt, js = !1, Te = /* @__PURE__ */ new WeakMap(), En = /* @__PURE__ */ new WeakMap(), Be = /* @__PURE__ */ new WeakMap(), er = /* @__PURE__ */ new WeakMap(), G = /* @__PURE__ */ new WeakMap(), me = /* @__PURE__ */ new WeakMap(), pe = /* @__PURE__ */ new WeakMap(), ye = /* @__PURE__ */ new WeakMap(), Nt = /* @__PURE__ */ new WeakMap(), ar = /* @__PURE__ */ new WeakMap(), lr = /* @__PURE__ */ new WeakMap(), B = /* @__PURE__ */ new WeakSet(), Ul = class {
  constructor(e, t, r, n) {
    qn(this, B), R(this, "parent", void 0), R(this, "is_pending", !1), R(this, "transform_error", void 0), T(this, Te, void 0), T(this, En, O ? P : null), T(this, Be, void 0), T(this, er, void 0), T(this, G, void 0), T(this, me, null), T(this, pe, null), T(this, ye, null), T(this, Nt, null), R(this, "local_pending_count", 0), T(this, ar, !1), T(this, lr, []), R(this, "effect_pending", null), R(this, "effect_pending_subscriber", null), C(Te, this, e), C(Be, this, t), C(er, this, (i) => {
      var s = N;
      s.b = this, s.f |= 128, r(i);
    }), this.parent = N.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), C(G, this, Hr(() => {
      if (O) {
        const i = Rn(o(En, this));
        zr();
        const s = q && i === "[!";
        if (i.startsWith("[?")) {
          const a = JSON.parse(i.slice(2));
          y(B, this, Vl).call(this, a);
        } else s ? y(B, this, Yl).call(this) : y(B, this, Kl).call(this);
      } else y(B, this, Bs).call(this);
      if (q && t.pending) return () => {
        mt.delete(this);
      };
    }, Hl)), O && C(Te, this, P);
  }
  defer_effect(e) {
    o(lr, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(o(me, this));
  }
  reveal() {
    if (this.is_pending = !1, q && mt.delete(this), o(pe, this) && It(o(pe, this), () => {
      C(pe, this, null);
    }), o(Nt, this)) {
      var e = W ? Ue(o(G, this).r) : null;
      try {
        $t(o(Te, this), o(Nt, this)), C(Nt, this, null);
      } finally {
        W && Ke(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of o(lr, this))
      X(t, Re), e.push(t);
    o(lr, this).length = 0;
  }
  update_effect_pending(e) {
    q && (this.local_pending_count += e, !(!this.effect_pending || o(ar, this)) && (C(ar, this, !0), Ze(() => {
      C(ar, this, !1), this.effect_pending && $r(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === Xe || !js || !o(Be, this).onerror && !o(Be, this).failed) throw e;
    q && E?.is_fork ? (o(me, this) && E.skip_effect(o(me, this)), o(pe, this) && E.skip_effect(o(pe, this)), o(ye, this) && E.skip_effect(o(ye, this)), E.oncommit(() => {
      y(B, this, wt).call(this) || y(B, this, bi).call(this, e);
    })) : y(B, this, bi).call(this, e);
  }
};
function Kl() {
  var e = O;
  try {
    C(me, this, fe(() => o(er, this).call(this, o(Te, this))));
  } catch (t) {
    e && ve(!0), this.error(t);
  }
}
function Vl(e) {
  const t = o(Be, this).failed, { reset: r, invoke_onerror: n } = y(B, this, Fs).call(this, e);
  Ze(n), t && C(ye, this, fe(() => {
    t(o(Te, this), () => e, () => r);
  }));
}
function Fs(e) {
  var t = !1, r = !1;
  const n = () => {
    if (!y(B, this, wt).call(this)) {
      if (t) {
        ha();
        return;
      }
      t = !0, r && Sa(), o(ye, this) !== null && It(o(ye, this), () => {
        C(ye, this, null);
      }), y(B, this, ei).call(this, () => {
        y(B, this, Bs).call(this);
      });
    }
  };
  return {
    reset: n,
    invoke_onerror: () => {
      if (!y(B, this, wt).call(this))
        try {
          r = !0, o(Be, this).onerror?.(e, n), r = !1;
        } catch (s) {
          Ae(s, o(G, this) && o(G, this).parent);
        }
    }
  };
}
function wt() {
  return (o(G, this).f & (Wi | vn)) !== 0;
}
function Yl() {
  const e = o(Be, this).pending;
  !q || !e || (this.is_pending = !0, C(pe, this, fe(() => e(o(Te, this)))), Ze(() => {
    if (!y(B, this, wt).call(this)) {
      var t = W ? Ue(o(G, this).r) : null, r = C(Nt, this, bt()), n = yt();
      ke(r, n);
      try {
        C(me, this, y(B, this, ei).call(this, () => fe(() => o(er, this).call(this, n))));
        var i = Ve.ensure();
        !q || this.is_ready(i) ? this.reveal() : mt.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (a) {
          Ae(a, o(G, this).parent);
        }
      } finally {
        W && Ke(t);
      }
    }
  }));
}
function Bs() {
  try {
    this.local_pending_count = 0, C(me, this, fe(() => {
      o(er, this).call(this, o(Te, this));
    }));
    const r = q ? o(Be, this).pending : void 0;
    var e = Ve.ensure();
    if (r && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = C(Nt, this, bt());
      Yn(o(me, this), t), C(pe, this, fe(() => r(o(Te, this)))), mt.add(this);
    }
  } catch (r) {
    this.error(r);
  }
}
function ei(e) {
  var t = N, r = A, n = H;
  Ce(o(G, this)), de(o(G, this)), Ct(o(G, this).ctx);
  var i = W ? Ue(o(G, this).r) : null;
  try {
    return Ve.ensure(), e();
  } finally {
    Ce(t), de(r), Ct(n), W && Ke(i);
  }
}
function bi(e) {
  if (!js) return;
  q && this.is_pending && (this.is_pending = !1, mt.delete(this)), o(me, this) && (ee(o(me, this)), C(me, this, null)), o(pe, this) && (ee(o(pe, this)), C(pe, this, null)), o(ye, this) && (ee(o(ye, this)), C(ye, this, null)), O && (se(o(En, this)), Di(), se(pr()));
  let t = o(Be, this).failed;
  const r = (n) => {
    if (y(B, this, wt).call(this)) return;
    const { reset: i, invoke_onerror: s } = y(B, this, Fs).call(this, n);
    s(), t && !y(B, this, wt).call(this) && C(ye, this, y(B, this, ei).call(this, () => {
      try {
        return fe(() => {
          var a = N;
          a.b = this, a.f |= 128, t(o(Te, this), () => n, () => i);
        });
      } catch (a) {
        return Ae(a, o(G, this).parent), null;
      }
    }));
  };
  Ze(() => {
    if (!y(B, this, wt).call(this)) {
      var n;
      try {
        n = this.transform_error(e);
      } catch (i) {
        Ae(i, o(G, this) && o(G, this).parent);
        return;
      }
      n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => Ae(i, o(G, this) && o(G, this).parent)) : r(n);
    }
  });
}
var ki = !0;
function Rr(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[fr] ?? (e[fr] = St(e))) && (e[fr] = r, sl(e, `${r}`));
}
function ti(e, t) {
  return Hs(e, t);
}
function Gl(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = O, i = P;
  try {
    for (var s = /* @__PURE__ */ et(r); s && (qe(s) !== 8 || St(s) !== "["); ) s = /* @__PURE__ */ Pe(s);
    if (!s) throw Xe;
    ve(!0), se(s);
    const a = Hs(e, {
      ...t,
      anchor: s
    });
    return q && E !== null && E.commit_writes(), ve(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((l) => l.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== Xe && console.warn("Failed to hydrate: ", a), t.recover === !1 && ya(), fs(r), ve(!1), ti(e, t);
  } finally {
    ve(n), se(i);
  }
}
function Hs(e, t) {
  if (W && t.renderer) {
    var r = Ue(t.renderer);
    try {
      return $i(e, t);
    } finally {
      Ke(r);
    }
  }
  return $i(e, t);
}
function $i(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: a = !0, transformError: l, renderer: f }) {
  var d = void 0, p = _l(() => {
    var c = r ?? ke(t, yt());
    new Ul(c, { pending: () => {
    } }, (u) => {
      Dr({});
      var v = H;
      if (s && (v.c = s), i && (n.$$events = i), O && Rt(u, null), ki = a, d = e(u, n) || Pn(), ki = !0, O && (N.nodes.end = P, P === null || qe(P) !== 8 || St(P) !== "]"))
        throw Wr(), Xe;
      jr();
    }, l);
    var h = f ? null : Dl(t);
    return () => {
      if (h?.(), c !== r) {
        var u = hs(c);
        u && il(u, c);
      }
    };
  });
  return xn.set(d, p), d;
}
var xn = /* @__PURE__ */ new WeakMap();
function Ql(e, t) {
  const r = xn.get(e);
  return r ? (xn.delete(e), r(t)) : Promise.resolve();
}
var Ye = /* @__PURE__ */ new WeakMap(), Ge = /* @__PURE__ */ new WeakMap(), We = /* @__PURE__ */ new WeakMap(), Dt = /* @__PURE__ */ new WeakMap(), tn = /* @__PURE__ */ new WeakMap(), rn = /* @__PURE__ */ new WeakMap(), nn = /* @__PURE__ */ new WeakMap(), sn = /* @__PURE__ */ new WeakMap(), Jl = class {
  constructor(e, t = !0) {
    R(this, "anchor", void 0), T(this, Ye, /* @__PURE__ */ new Map()), T(this, Ge, /* @__PURE__ */ new Map()), T(this, We, /* @__PURE__ */ new Map()), T(this, Dt, /* @__PURE__ */ new Set()), T(this, tn, !0), T(this, rn, null), T(this, nn, (r) => {
      if (o(Ye, this).has(r)) {
        var n = W ? Ue(o(rn, this)) : null;
        try {
          var i = o(Ye, this).get(r), s = o(Ge, this).get(i);
          if (s)
            Mr(s), o(Dt, this).delete(i);
          else {
            var a = o(We, this).get(i);
            a && (Mr(a.effect), o(Ge, this).set(i, a.effect), o(We, this).delete(i), Fn(ds(a.fragment)), $t(this.anchor, a.fragment), s = a.effect, s.f &= ~dt);
          }
          o(sn, this).call(this, r);
          for (const [l, f] of o(Ge, this)) {
            if (l === i || o(Dt, this).has(l)) continue;
            const d = () => {
              if (Array.from(o(Ye, this).values()).includes(l)) {
                var p = bt();
                Yn(f, p), ke(p, yt()), o(We, this).set(l, {
                  effect: f,
                  fragment: p
                });
              } else ee(f);
              o(Dt, this).delete(l), o(Ge, this).delete(l);
            };
            o(tn, this) || !s ? (o(Dt, this).add(l), It(f, d, !1)) : d();
          }
        } finally {
          W && Ke(n);
        }
      }
    }), T(this, sn, (r) => {
      for (const i of o(Ye, this).keys()) (i === r || !i.linked) && o(Ye, this).delete(i);
      const n = Array.from(o(Ye, this).values());
      for (const [i, s] of o(We, this)) n.includes(i) || (ee(s.effect), o(We, this).delete(i));
    }), this.anchor = e, C(tn, this, t), C(rn, this, w);
  }
  ensure(e, t) {
    var r = E, n = us();
    if (t && !o(Ge, this).has(e) && !o(We, this).has(e))
      if (n) {
        var i = bt(), s = yt();
        ke(i, s);
        var a = fe(() => t(s));
        a.f |= dt, r.unskip_new_effect(a), o(We, this).set(e, {
          effect: a,
          fragment: i
        });
      } else o(Ge, this).set(e, fe(() => t(this.anchor)));
    if (o(Ye, this).set(r, e), n) {
      for (const [l, f] of o(Ge, this)) l === e ? r.unskip_effect(f) : r.skip_effect(f);
      for (const [l, f] of o(We, this)) l === e ? r.unskip_effect(f.effect) : r.skip_effect(f.effect);
      r.oncommit(o(nn, this)), r.ondiscard(o(sn, this));
    } else
      O && (this.anchor = P), o(nn, this).call(this, r);
  }
};
function Cr(e, t, r = !1) {
  var n;
  O && (n = P, zr());
  var i = new Jl(e), s = r ? Ir : 0;
  function a(l, f) {
    if (O) {
      var d = Rn(n);
      if (l !== parseInt(d.substring(1))) {
        var p = pr();
        se(p), i.anchor = p, ve(!1), i.ensure(l, f), ve(!0);
        return;
      }
    }
    i.ensure(l, f);
  }
  Hr(() => {
    var l = !1;
    t((f, d = 0) => {
      l = !0, a(d, f);
    }), l || a(-1, null);
  }, s);
}
var Si = [...` 	
\r\f \v\uFEFF`];
function Xl(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r) {
    for (var i of Object.keys(r)) if (r[i]) n = n ? n + " " + i : i;
    else if (n.length)
      for (var s = i.length, a = 0; (a = n.indexOf(i, a)) >= 0; ) {
        var l = a + s;
        (a === 0 || Si.includes(n[a - 1])) && (l === n.length || Si.includes(n[l])) ? n = (a === 0 ? "" : n.substring(0, a)) + n.substring(l + 1) : a = l;
      }
  }
  return n === "" ? null : n;
}
function Zl(e, t, r) {
  for (var n = [], i = t.length, s, a = 0; a < i; a++) {
    let p = t[a];
    It(p, () => {
      if (s) {
        if (s.pending.delete(p), s.done.add(p), s.pending.size === 0) {
          var c = e.outrogroups;
          Mn(e, qr(s.done)), c.delete(s), c.size === 0 && (e.outrogroups = null);
        }
      } else n.push(p);
    }, !1);
  }
  if (n.length === i) {
    var l = r !== null && e.pending.size === 0;
    if (l) {
      var f = r, d = hs(f);
      fs(d), ke(d, f), e.items.clear();
    }
    Mn(e, t, !l);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const p of n) s.pending.delete(p);
    (e.outrogroups ?? (e.outrogroups = /* @__PURE__ */ new Set())).add(s);
  }
}
function Us(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function Mn(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? Us(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (n?.has(s)) {
      s.f |= dt;
      const a = bt();
      Yn(s, a), s !== e.effect.last && (_e(e, s.prev, s.next), _e(e, e.effect.last, s), _e(e, s, null));
    } else ee(t[i], r);
  }
}
function eo(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var Ei = /* @__PURE__ */ new WeakMap(), xi = {};
function Mi() {
  var e = Ei.get(w ?? xi);
  if (e) return e;
  var t = yt();
  if (w) {
    var r = bt();
    ke(r, t);
  }
  return Ei.set(w ?? xi, t), t;
}
function to(e, t, r, n, i, s = null) {
  var a = e, l = /* @__PURE__ */ new Map(), f = (t & 4) !== 0, d = w;
  if (f) {
    var p = e;
    a = O ? se(/* @__PURE__ */ et(p)) : ke(p, yt());
  }
  O && zr();
  var c = null, h = /* @__PURE__ */ Qi(() => {
    var S = r();
    return qi(S) ? S : S == null ? [] : qr(S);
  }), u = /* @__PURE__ */ new Map(), v = !0;
  function m(S) {
    if ((g.effect.f & 16384) === 0) {
      var $ = W ? Ue(d) : null;
      try {
        g.pending.delete(S);
        var I = k(h);
        g.fallback = c, ro(g, I, a, t, n), c !== null && (I.length === 0 ? (c.f & 33554432) === 0 ? Mr(c) : (c.f ^= dt, Ht(c, null, a)) : It(c, () => {
          c = null;
        }));
      } finally {
        W && Ke($);
      }
      b();
    }
  }
  function _(S) {
    g.pending.delete(S), (g.effect.f & 16384) === 0 && b();
  }
  function b() {
    for (var S, $ = g.effect.last; $ !== null; ) {
      var I = $.prev;
      if (($.f & 32) !== 0 && $ !== c) {
        if (($.f & 33554432) === 0) break;
        S ?? (S = Us(g)), !S.has($) && !eo(g, $) && ee($);
      }
      $ = I;
    }
  }
  var g = {
    effect: Hr(() => {
      var S = k(h), $ = S.length;
      let I = !1;
      O && Rn(a) === "[!" != ($ === 0) && (a = pr(), se(a), ve(!1), I = !0);
      for (var U = /* @__PURE__ */ new Set(), L = E, F = us(), te = 0; te < $; te += 1) {
        O && qe(P) === 8 && St(P) === "]" && (a = P, I = !0, ve(!1));
        var he = S[te], V = n(he, te);
        if (0)
          var nt;
        var J = v ? null : l.get(V);
        J ? (J.v && $r(J.v, he), J.i && $r(J.i, te), F && L.unskip_effect(J.e)) : (J = no(l, v ? a : Mi(), he, V, te, i, t, r), v || (J.e.f |= dt, F && L.unskip_new_effect(J.e)), l.set(V, J)), U.add(V);
      }
      if ($ === 0 && s && !c && (v ? c = fe(() => s(a)) : (c = fe(() => s(Mi())), c.f |= dt, F && L.unskip_new_effect(c))), F && c !== null && ($ === 0 ? L.unskip_effect(c) : L.skip_effect(c)), $ > U.size && _a("", "", ""), O && $ > 0 && se(pr()), !v)
        if (u.set(L, U), F) {
          for (const [Wt, ir] of l) U.has(Wt) || L.skip_effect(ir.e);
          L.oncommit(m), L.ondiscard(_);
        } else m(L);
      I && ve(!0), k(h);
    }),
    flags: t,
    items: l,
    pending: u,
    outrogroups: null,
    fallback: c
  };
  v = !1, O && (a = P);
}
function jt(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function ro(e, t, r, n, i) {
  var s = (n & 8) !== 0, a = t.length, l = e.items, f = jt(e.effect.first), d, p = null, c, h = [], u = [], v, m, _, b;
  if (s) for (b = 0; b < a; b += 1)
    v = t[b], m = i(v, b), _ = l.get(m).e, (_.f & 33554432) === 0 && (_.nodes?.a?.measure(), (c ?? (c = /* @__PURE__ */ new Set())).add(_));
  for (b = 0; b < a; b += 1) {
    if (v = t[b], m = i(v, b), _ = l.get(m).e, e.outrogroups !== null) for (const V of e.outrogroups)
      V.pending.delete(_), V.done.delete(_);
    if ((_.f & 8192) !== 0 && (Mr(_), s && (_.nodes?.a?.unfix(), (c ?? (c = /* @__PURE__ */ new Set())).delete(_))), (_.f & 33554432) !== 0)
      if (_.f ^= dt, _ === f) Ht(_, null, r);
      else {
        var g = p ? p.next : f;
        _ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), _e(e, p, _), _e(e, _, g), Ht(_, g, r), p = _, h = [], u = [], f = jt(p.next);
        continue;
      }
    if (_ !== f) {
      if (d !== void 0 && d.has(_)) {
        if (h.length < u.length) {
          var S = u[0], $;
          p = S.prev;
          var I = h[0], U = h[h.length - 1];
          for ($ = 0; $ < h.length; $ += 1) Ht(h[$], S, r);
          for ($ = 0; $ < u.length; $ += 1) d.delete(u[$]);
          _e(e, I.prev, U.next), _e(e, p, I), _e(e, U, S), f = S, p = U, b -= 1, h = [], u = [];
        } else
          d.delete(_), Ht(_, f, r), _e(e, _.prev, _.next), _e(e, _, p === null ? e.effect.first : p.next), _e(e, p, _), p = _;
        continue;
      }
      for (h = [], u = []; f !== null && f !== _; )
        (d ?? (d = /* @__PURE__ */ new Set())).add(f), u.push(f), f = jt(f.next);
      if (f === null) continue;
    }
    (_.f & 33554432) === 0 && h.push(_), p = _, f = jt(_.next);
  }
  if (e.outrogroups !== null) {
    for (const V of e.outrogroups) V.pending.size === 0 && (Mn(e, qr(V.done)), e.outrogroups?.delete(V));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (f !== null || d !== void 0) {
    var L = [];
    if (d !== void 0)
      for (_ of d) (_.f & 8192) === 0 && L.push(_);
    for (; f !== null; )
      (f.f & 8192) === 0 && f !== e.fallback && L.push(f), f = jt(f.next);
    var F = L.length;
    if (F > 0) {
      var te = (n & 4) !== 0 && a === 0 ? r : null;
      if (s) {
        for (b = 0; b < F; b += 1) {
          var he = L[b].nodes?.a;
          he?.measure(), he?.capture_size();
        }
        for (b = 0; b < F; b += 1) L[b].nodes?.a?.set_position();
        for (b = 0; b < F; b += 1) L[b].nodes?.a?.set_transform();
      }
      Zl(e, L, te);
    }
  }
  s && Ze(() => {
    if (c !== void 0)
      for (_ of c) _.nodes?.a?.apply();
  });
}
function no(e, t, r, n, i, s, a, l) {
  var f = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ Wn(r, !1, !1) : Jt(r) : null, d = (a & 2) !== 0 ? Jt(i) : null;
  return {
    v: f,
    i: d,
    e: fe(() => (s(t, f ?? r, d ?? i, l), () => {
      e.delete(n);
    }))
  };
}
function Ht(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : r; n !== null; ) {
      var a = /* @__PURE__ */ Pe(n);
      if ($t(s, n), n === i) return;
      n = a;
    }
}
function _e(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function io(e, t, r, n, i, s) {
  var a = e[hn];
  if (O || a !== r || a === void 0 || W && w !== null) {
    var l = Xl(r, n, s);
    (!O || l !== Bn(e, "class")) && (l == null ? _s(e, "class") : t ? e.className = l : vs(e, "class", l)), e[hn] = r;
  } else if (s && i !== s) for (var f in s) {
    var d = !!s[f];
    (i == null || d !== !!i[f]) && fl(e, f, d);
  }
  return s;
}
var so = /* @__PURE__ */ Symbol("is custom element"), ao = /* @__PURE__ */ Symbol("is html"), lo = ca ? "link" : "LINK";
function Ks(e) {
  if (O) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, _i(e, "value")) {
          var n = e.value;
          tr(e, "value", null), e.value = n;
        }
        if (_i(e, "checked")) {
          var i = e.checked;
          tr(e, "checked", null), e.checked = i;
        }
      }
    };
    e[Ut] = r, Ze(r), ks();
  }
}
function tr(e, t, r, n) {
  var i = oo(e);
  if (O && (i[t] = Bn(e, t), t === "src" || t === "srcset" || t === "href" && jn(e) === lo)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? _s(e, t) : typeof r != "string" && uo(e).has(t) ? e[t] = r : O && (typeof r == "number" || typeof r == "boolean") && s === String(r) || vs(e, t, r));
}
function oo(e) {
  return e[dn] ?? (e[dn] = {
    [so]: jn(e).includes("-"),
    [ao]: w == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  });
}
var Ti = /* @__PURE__ */ new Map(), fo = /* @__PURE__ */ new Set();
function uo(e) {
  if (w) return fo;
  var t = Bn(e, "is"), r = t || jn(e), n = Ti.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && Ti.set(r, n);
  for (var i, s = e, a = Element.prototype; a !== s; ) {
    i = ea(s);
    for (var l in i) i[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && n.add(l);
    s = Li(s);
  }
  return n;
}
function Vs(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  bl(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = an(e) ? ln(s) : s, r(s), E !== null && n.add(E), await Rl(), s !== (s = t())) {
      var a = e.selectionStart, l = e.selectionEnd, f = e.value.length;
      if (e.value = s ?? "", l !== null) {
        var d = e.value.length;
        a === l && l === f && d > f ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = a, e.selectionEnd = Math.min(l, d));
      }
    }
  }), (O && e.defaultValue !== e.value || Yr(t) == null && e.value) && (r(an(e) ? ln(e.value) : e.value), E !== null && n.add(E)), Kn(() => {
    var i = t();
    e === document.activeElement && n.has(j) || an(e) && i === ln(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function an(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function ln(e) {
  return e === "" ? null : +e;
}
var Ys, Tt = /* @__PURE__ */ new WeakMap(), Pr = /* @__PURE__ */ new WeakMap(), on = /* @__PURE__ */ new WeakMap(), Ai = /* @__PURE__ */ new WeakSet(), Gs = class {
  constructor(e) {
    qn(this, Ai), T(this, Tt, /* @__PURE__ */ new WeakMap()), T(this, Pr, void 0), T(this, on, void 0), C(on, this, e);
  }
  observe(e, t) {
    var r = o(Tt, this).get(e) || /* @__PURE__ */ new Set();
    return r.add(t), o(Tt, this).set(e, r), y(Ai, this, co).call(this).observe(e, o(on, this)), () => {
      var n = o(Tt, this).get(e);
      n.delete(t), n.size === 0 && (o(Tt, this).delete(e), o(Pr, this).unobserve(e));
    };
  }
};
Ys = Gs;
function co() {
  return o(Pr, this) ?? C(Pr, this, new ResizeObserver((e) => {
    for (var t of e) {
      Ys.entries.set(t.target, t);
      for (var r of o(Tt, this).get(t.target) || []) r(t);
    }
  }));
}
R(Gs, "entries", /* @__PURE__ */ new WeakMap());
function fn(e, t) {
  return e === t || e?.[or] === t;
}
function Qs(e = Pn(), t, r, n) {
  var i = H.r, s = N;
  return pl(() => {
    var a, l;
    return Kn(() => {
      a = l, l = n?.() || [], Yr(() => {
        fn(r(...l), e) || (t(e, ...l), a && fn(r(...a), e) && t(null, ...a));
      });
    }), () => {
      let f = s;
      for (; f !== i && f.parent !== null && f.parent.f & 33554432; ) f = f.parent;
      const d = () => {
        l && fn(r(...l), e) && t(null, ...l);
      }, p = f.teardown;
      f.teardown = () => {
        d(), p?.();
      };
    };
  }), e;
}
function Js(e, t, r) {
  if (e == null)
    return t(void 0), r && r(void 0), vt;
  const n = Yr(() => e.subscribe(t, r));
  return n.unsubscribe ? () => n.unsubscribe() : n;
}
var xt = [];
function vo(e, t = vt) {
  let r = null;
  const n = /* @__PURE__ */ new Set();
  function i(l) {
    if (Fi(e, l) && (e = l, r)) {
      const f = !xt.length;
      for (const d of n)
        d[1](), xt.push(d, e);
      if (f) {
        for (let d = 0; d < xt.length; d += 2) xt[d][0](xt[d + 1]);
        xt.length = 0;
      }
    }
  }
  function s(l) {
    i(l(e));
  }
  function a(l, f = vt) {
    const d = [l, f];
    return n.add(d), n.size === 1 && (r = t(i, s) || vt), l(e), () => {
      n.delete(d), n.size === 0 && r && (r(), r = null);
    };
  }
  return {
    set: i,
    update: s,
    subscribe: a
  };
}
function ho(e) {
  let t;
  return Js(e, (r) => t = r)(), t;
}
var Tn = /* @__PURE__ */ Symbol("unmounted");
function _o(e, t, r) {
  const n = r[t] ?? (r[t] = {
    store: null,
    source: /* @__PURE__ */ Wn(void 0),
    unsubscribe: vt
  });
  if (n.store !== e && !(Tn in r))
    if (n.unsubscribe(), n.store = e ?? null, e == null)
      n.source.v = void 0, n.unsubscribe = vt;
    else {
      var i = !0;
      n.unsubscribe = Js(e, (s) => {
        i ? n.source.v = s : Y(n.source, s);
      }), i = !1;
    }
  return e && Tn in r ? ho(e) : k(n.source);
}
function po() {
  const e = {};
  function t() {
    Hn(() => {
      for (var r in e) e[r].unsubscribe();
      Lr(e, Tn, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function wo(e) {
  return new go(e);
}
var st = /* @__PURE__ */ new WeakMap(), Se = /* @__PURE__ */ new WeakMap(), go = class {
  constructor(e) {
    T(this, st, void 0), T(this, Se, void 0);
    var t = /* @__PURE__ */ new Map(), r = (s, a) => {
      var l = /* @__PURE__ */ Wn(a, !1, !1);
      return t.set(s, l), l;
    };
    const n = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(s, a) {
        return k(t.get(a) ?? r(a, Reflect.get(s, a)));
      },
      has(s, a) {
        return a === oa ? !0 : (k(t.get(a) ?? r(a, Reflect.get(s, a))), Reflect.has(s, a));
      },
      set(s, a, l) {
        return Y(t.get(a) ?? r(a, l), l), Reflect.set(s, a, l);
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
    C(Se, this, e.hydrate ? Gl(e.component, i) : ti(e.component, i)), !q && (!e?.props?.$$host || e.sync === !1) && In(), C(st, this, n.$$events);
    for (const s of Object.keys(o(Se, this)))
      s === "$set" || s === "$destroy" || s === "$on" || Lr(this, s, {
        get() {
          return o(Se, this)[s];
        },
        set(a) {
          o(Se, this)[s] = a;
        },
        enumerable: !0
      });
    o(Se, this).$set = (s) => {
      Object.assign(n, s);
    }, o(Se, this).$destroy = () => {
      Ql(o(Se, this));
    };
  }
  $set(e) {
    o(Se, this).$set(e);
  }
  $on(e, t) {
    o(st, this)[e] = o(st, this)[e] || [];
    const r = (...n) => t.call(this, ...n);
    return o(st, this)[e].push(r), () => {
      o(st, this)[e] = o(st, this)[e].filter((n) => n !== r);
    };
  }
  $destroy() {
    o(Se, this).$destroy();
  }
}, mo;
typeof HTMLElement == "function" && (mo = class extends HTMLElement {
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
          const s = cs("slot");
          n !== "default" && (s.name = n), we(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = yo(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = un(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = wo({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = hl(() => {
        Kn(() => {
          this.$$r = !0;
          for (const n of ni(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = un(n, this.$$d[n], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = un(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return ni(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function un(e, t, r, n) {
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
function yo(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
el();
if (typeof window < "u") {
  var Oi, Ni;
  ((Oi = (Ni = globalThis).__svelte ?? (Ni.__svelte = {})).v ?? (Oi.v = /* @__PURE__ */ new Set())).add("5");
}
var bo = /* @__PURE__ */ rt('<div class="jarvis-svelte-island svelte-1w4d19e" title="Jarvis Svelte island"><span class="dot svelte-1w4d19e"></span> <span class="label svelte-1w4d19e">Svelte ✓</span> <span class="sub svelte-1w4d19e"> </span></div>');
function ko(e, t) {
  Dr(t, !0);
  let r = /* @__PURE__ */ le(ot(typeof window < "u" && window.useSqliteSessions?.()));
  Un(() => {
    const l = setInterval(() => {
      Y(r, typeof window < "u" && window.useSqliteSessions?.(), !0);
    }, 2e3);
    return () => clearInterval(l);
  });
  var n = bo(), i = Fe(n), s = Me(i, 4), a = Er(s, !0);
  xe(n), xr(() => {
    tr(i, "data-on", k(r)), Rr(a, k(r) ? "SQLite ON" : "SQLite off");
  }), we(e, n), jr();
}
var Ri = (e) => document.querySelector(e)?.click(), $o = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, Ci = [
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
    run: () => $o("#toggle-search")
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
    run: () => Ri("#btn-migrate-sqlite")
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
    run: () => Ri("#tts-open-btn")
  }
];
function So(e) {
  const t = e.trim().toLowerCase();
  return t ? Ci.filter((r) => `${r.title} ${r.keywords ?? ""}`.toLowerCase().includes(t)) : Ci;
}
var Eo = /* @__PURE__ */ rt('<span class="cp-hint svelte-43etrz"> </span>'), xo = /* @__PURE__ */ rt('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), Mo = /* @__PURE__ */ rt('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), To = /* @__PURE__ */ rt('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function Ao(e, t) {
  Dr(t, !0);
  let r = /* @__PURE__ */ le(!1), n = /* @__PURE__ */ le(""), i = /* @__PURE__ */ le(0), s = /* @__PURE__ */ le(void 0);
  const a = /* @__PURE__ */ wn(() => So(k(n)));
  function l() {
    Y(r, !0), Y(n, ""), Y(i, 0), queueMicrotask(() => k(s)?.focus());
  }
  function f() {
    Y(r, !1);
  }
  function d(v) {
    const m = k(a)[v];
    if (m) {
      f();
      try {
        m.run();
      } catch (_) {
        console.warn("[CommandPalette] command failed:", _);
      }
    }
  }
  function p(v) {
    if ((v.ctrlKey || v.metaKey) && (v.key === "k" || v.key === "K")) {
      v.preventDefault(), k(r) ? f() : l();
      return;
    }
    k(r) && (v.key === "Escape" ? (v.preventDefault(), f()) : v.key === "ArrowDown" ? (v.preventDefault(), Y(i, (k(i) + 1) % Math.max(k(a).length, 1))) : v.key === "ArrowUp" ? (v.preventDefault(), Y(i, (k(i) - 1 + Math.max(k(a).length, 1)) % Math.max(k(a).length, 1))) : v.key === "Enter" && (v.preventDefault(), d(k(i))));
  }
  Un(() => (window.addEventListener("keydown", p), () => window.removeEventListener("keydown", p)));
  var c = Ds(), h = zn(c), u = (v) => {
    var m = To(), _ = Fe(m), b = Me(_, 2), g = Fe(b);
    Ks(g), Qs(g, ($) => Y(s, $), () => k(s));
    var S = Me(g, 2);
    to(S, 23, () => k(a), ($) => $.id, ($, I, U) => {
      var L = xo(), F = Fe(L);
      let te;
      var he = Fe(F), V = Er(he, !0), nt = Me(he, 2), J = (Wt) => {
        var ir = Eo(), Xs = Er(ir, !0);
        xr(() => Rr(Xs, k(I).keywords)), we(Wt, ir);
      };
      Cr(nt, (Wt) => {
        k(I).keywords && Wt(J);
      }), xe(F), xe(L), xr(() => {
        te = io(F, 1, "cp-item svelte-43etrz", null, te, { active: k(U) === k(i) }), tr(F, "aria-selected", k(U) === k(i)), Rr(V, k(I).title);
      }), zl("mouseenter", F, () => Y(i, k(U), !0)), ct("click", F, () => d(k(U))), we($, L);
    }, ($) => {
      var I = Mo();
      we($, I);
    }), xe(S), Di(2), xe(b), xe(m), ct("click", _, f), ct("input", g, () => Y(i, 0)), Vs(g, () => k(n), ($) => Y(n, $)), we(v, m);
  };
  Cr(h, (v) => {
    k(r) && v(u);
  }), we(e, c), jr();
}
zs(["click", "input"]);
var ri = vo([]), Oo = 0;
function Pi(e, t, r) {
  return new Promise((n) => {
    ri.update((i) => [...i, {
      id: ++Oo,
      type: e,
      message: t,
      defaultValue: r,
      resolve: n
    }]);
  });
}
function No(e) {
  ri.update((t) => {
    const [, ...r] = t, n = t[0];
    return n && n.resolve(e), r;
  });
}
var Ro = /* @__PURE__ */ rt('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), Co = /* @__PURE__ */ rt('<div class="cm-overlay svelte-t7iaem" role="dialog" aria-modal="true"><button class="cm-backdrop svelte-t7iaem" aria-label="Đóng"></button> <div class="cm-box svelte-t7iaem" role="document" tabindex="-1"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div></div>');
function Po(e, t) {
  Dr(t, !0);
  const r = () => _o(ri, "$confirmQueue", n), [n, i] = po();
  let s = /* @__PURE__ */ le(""), a = /* @__PURE__ */ le(void 0);
  const l = /* @__PURE__ */ wn(() => r()[0] ?? null), f = /* @__PURE__ */ wn(() => k(l)?.type === "prompt");
  Un(() => {
    k(l) && k(l).type === "prompt" && (Y(s, k(l).defaultValue ?? "", !0), queueMicrotask(() => {
      k(a)?.focus(), k(a)?.select();
    }));
  });
  function d(_) {
    No(_), Y(s, "");
  }
  function p() {
    k(l) && d(k(f) ? k(s) : !0);
  }
  function c() {
    k(l) && d(k(f) ? null : !1);
  }
  function h(_) {
    _.key === "Enter" ? (_.preventDefault(), p()) : _.key === "Escape" && (_.preventDefault(), c());
  }
  var u = Ds(), v = zn(u), m = (_) => {
    var b = Co(), g = Fe(b), S = Me(g, 2), $ = Fe(S), I = Er($, !0), U = Me($, 2), L = (V) => {
      var nt = Ro();
      Ks(nt), Qs(nt, (J) => Y(a, J), () => k(a)), Vs(nt, () => k(s), (J) => Y(s, J)), we(V, nt);
    };
    Cr(U, (V) => {
      k(f) && V(L);
    });
    var F = Me(U, 2), te = Fe(F), he = Me(te, 2);
    xe(F), xe(S), xe(b), xr(() => {
      tr(b, "aria-label", k(l).message), Rr(I, k(l).message);
    }), ct("click", g, c), ct("keydown", S, h), ct("click", te, c), ct("click", he, p), we(_, b);
  };
  Cr(v, (_) => {
    k(l) && _(m);
  }), we(e, u), jr(), i();
}
zs(["click", "keydown"]);
var qo = /* @__PURE__ */ rt("<!> <!> <!>", 1);
function Lo(e) {
  var t = qo(), r = zn(t);
  ko(r, {});
  var n = Me(r, 2);
  Ao(n, {});
  var i = Me(n, 2);
  Po(i, {}), we(e, t);
}
function cn(e) {
  const t = e ?? document.getElementById("svelte-root");
  return t ? ti(Lo, { target: t }) : null;
}
typeof window < "u" && (window.appConfirm = (e) => Pi("confirm", String(e ?? "")).then((t) => t === !0), window.appPrompt = (e, t) => Pi("prompt", String(e ?? ""), t).then((r) => typeof r == "string" ? r : null), window.mountJarvisIsland = cn, document.getElementById("svelte-root") ? cn() : document.addEventListener("DOMContentLoaded", () => cn()));
export {
  cn as mountJarvisIsland
};
