var Fl = Array.isArray, Ts = Array.prototype.indexOf, fn = Array.prototype.includes, gr = Array.from, ll = Object.keys, mr = Object.defineProperty, Nt = Object.getOwnPropertyDescriptor, $s = Object.getOwnPropertyDescriptors, Es = Object.prototype, Ms = Array.prototype, Vl = Object.getPrototypeOf, al = Object.isExtensible, zt = () => {
};
function As(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Ul() {
  var e, t;
  return {
    promise: new Promise((n, r) => {
      e = n, t = r;
    }),
    resolve: e,
    reject: t
  };
}
function Mn(e) {
  "@babel/helpers - typeof";
  return Mn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Mn(e);
}
function Cs(e, t) {
  if (Mn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || "default");
    if (Mn(r) != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Ps(e) {
  var t = Cs(e, "string");
  return Mn(t) == "symbol" ? t : t + "";
}
function G(e, t, n) {
  return (t = Ps(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var Lr, Dc = 1 << 24, et = 1024, tt = 2048, be = 4096, Si = 8192, Yl = 16384, Ti = 32768, ni = 1 << 25, wr = 65536, Gc = 1 << 17, Jc = 1 << 18, dn = 1 << 19, Ns = 1 << 20, qt = 1 << 25, sl = 1 << 21, $i = 1 << 22, Gt = 1 << 23, Is = 1 << 27, Ft = 1 << 26, Fn = /* @__PURE__ */ Symbol("$state"), Xl = /* @__PURE__ */ Symbol("component"), Os = /* @__PURE__ */ Symbol("legacy props"), Rs = /* @__PURE__ */ Symbol("proxy path"), ri = /* @__PURE__ */ Symbol("attributes"), ii = /* @__PURE__ */ Symbol("class"), Ls = /* @__PURE__ */ Symbol("style"), Vn = /* @__PURE__ */ Symbol("text"), $n = /* @__PURE__ */ Symbol("form reset");
var li = new class extends Error {
  constructor(...t) {
    super(...t), G(this, "name", "StaleReactionError"), G(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), zs = !!(!((Lr = globalThis.document) === null || Lr === void 0) && Lr.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var qs = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, $t = {}, de = /* @__PURE__ */ Symbol("uninitialized");
function Bs() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function js(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function br(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Ws() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var q = !1;
function Ne(e) {
  q = e;
}
var F;
function Se(e) {
  if (e === null)
    throw br(), $t;
  return F = e;
}
function yr() {
  return Se(/* @__PURE__ */ rt(F));
}
function M(e) {
  if (q) {
    if (/* @__PURE__ */ rt(F) !== null)
      throw br(), $t;
    F = e;
  }
}
function Ie(e = 1) {
  if (q) {
    for (var t = e, n = F; t--; ) n = /* @__PURE__ */ rt(n);
    F = n;
  }
}
function tr(e = !0) {
  for (var t = 0, n = F; ; ) {
    if (it(n) === 8) {
      var r, i = (r = Ut(n)) !== null && r !== void 0 ? r : "";
      if (i === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (i === "[" || i === "[!" || i.startsWith("[?") || i[0] === "[" && !isNaN(Number(i.slice(1)))) && (t += 1);
    }
    var l = /* @__PURE__ */ rt(n);
    e && zi(n), n = l;
  }
}
function Ei(e) {
  var t;
  if (!e || it(e) !== 8)
    throw br(), $t;
  return (t = Ut(e)) !== null && t !== void 0 ? t : "";
}
function Ql(e) {
  return e === this.v;
}
function Zl(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function ea(e) {
  return !Zl(e, this.v);
}
function ta(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function Ds(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Gs(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Js() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ks(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Hs() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Fs() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function na() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function Vs() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Us() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ys() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Xs() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var V = !1, Mi = !1;
var re = !1, Rt = [];
function ra() {
  var e = Rt;
  Rt = [], As(e);
}
function Et(e) {
  if (Rt.length === 0 && !En) {
    var t = Rt;
    queueMicrotask(() => {
      t === Rt && ra();
    });
  }
  Rt.push(e);
}
function Qs() {
  for (; Rt.length > 0; ) ra();
}
var Zs = ~(tt | be | et);
function me(e, t) {
  e.f = e.f & Zs | t;
}
function Ln(e) {
  (e.f & 512) !== 0 || e.edges === null ? me(e, et) : me(e, be);
}
var ce = null;
function un(e) {
  ce = e;
}
function zn(e, t = !1, n) {
  ce = {
    p: ce,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: D,
    l: Mi && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function qn(e) {
  var t = ce, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n) Ma(r);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, ce = t.p, 0)
    var i;
  return Ai(e);
}
function Ai(e = {}) {
  return mr(e, Xl, { value: !0 }), e;
}
function Bn() {
  return !Mi || ce !== null && ce.l === null;
}
var y = null;
function ia(e) {
  y = e;
}
var nr = 0, Un = [];
function pt(e) {
  var t = y;
  return y = e, nr += 1, q && e !== null && (Ne(!1), Un.push(nr)), t;
}
function _t(e) {
  Un[Un.length - 1] === nr && (Un.pop(), Ne(!0)), nr -= 1, y = e;
}
function la(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function Ci(e, t) {
  la(e, t), t.add(e);
}
function B(e, t, n) {
  la(e, t), t.set(e, n);
}
function S(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function H(e, t, n) {
  return e.set(S(e, t), n), n;
}
function d(e, t) {
  return e.get(S(e, t));
}
function eo(e, t, n, r) {
  var i = D, l = t.map(Bn() ? Pi : sa);
  if (!V) {
    r(l);
    return;
  }
  var a = e.filter((f) => !f.settled);
  if (a.length > 0) {
    var s = to(), o = aa();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((f) => f.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        s(a[0].run.get_batch());
        try {
          c();
        } catch (f) {
          Qe(f, i);
        }
        ai();
      }
    }).finally(o);
  } else c();
  function c() {
    if (!e.some((v) => v.failed)) {
      if (n.length === 0) {
        r(l);
        return;
      }
      var f = n.map((v) => /* @__PURE__ */ io(v)), p = null;
      Tr(() => {
        for (var v of f) if (lo(v)) {
          w(v);
          return;
        }
        p !== null ? $.revalidate_branch(p) : p = Ee(() => {
          try {
            r([...l, ...f]);
          } catch (m) {
            Qe(m, i);
          }
        });
      }, wr);
    }
  }
}
function to() {
  var e = D, t = j, n = ce, r = $, i = re ? y : null;
  if (0) var l;
  return function(s = r) {
    nt(e), Oe(t), un(n), re && ia(i), s !== null && (e.f & 16384) === 0 && Pe(s).activate();
  };
}
var no = !1;
function ai(e = !0) {
  no = !1, nt(null), Oe(null), un(null), re && ia(null), e && ($ == null || $.deactivate());
}
var ro = null;
function aa() {
  var e = D, t = e.b, n = Pe($);
  return n.increment(e), t == null || t.update_effect_pending(1), () => {
    t == null || t.update_effect_pending(-1), Pe(n).decrement(e);
  };
}
function Pe(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function Pi(e) {
  var t = 2 | tt;
  return D !== null && (D.f |= dn), {
    ctx: ce,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Ql,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: de,
    wv: 0,
    parent: D,
    ac: null
  };
}
var Ve = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function io(e, t, n, r) {
  var i = Nn(de);
  i.f |= $i;
  var l = /* @__PURE__ */ new Set(), a = ro, s = a && $, o = a && [];
  function c(f = !1) {
    var p = o;
    if (p !== null) {
      o = f ? null : [], f && (s = null);
      for (const v of p) v();
    }
  }
  return Fo(() => {
    var f, p = D, v = Ul();
    try {
      var m = e();
      if (m === de) return;
      var _ = Promise.resolve(m), b = he == null ? void 0 : he.signal;
      _.then((x) => {
        ai(), b != null && b.aborted || v.resolve(x);
      }, (x) => {
        ai(), !(b != null && b.aborted || x === li && a === null) && v.reject(x === li ? Ve : x);
      });
    } catch (x) {
      v.reject(x);
    }
    var u = $, h = aa();
    (f = u.async_deriveds.get(p)) === null || f === void 0 || f.reject(Ve), l.add(v), u.async_deriveds.set(p, v);
    const g = (x, k = void 0) => {
      if (o !== null && k !== Ve) {
        var C;
        if ((C = s) !== null && C !== void 0 || (s = u), Pe(u) !== Pe(s)) {
          o.push(() => {
            var O = (p.f & 16384) !== 0 || (u.linked ? u.async_deriveds.get(p) !== v : !Pe(u).linked);
            g(x, O ? Ve : k);
          });
          return;
        }
      }
      if (h(), l.delete(v), k) {
        if (o !== null && s !== null && (l.size > 0 || k === Ve) && Pe(s) === Pe(u) && Pe(u).async_deriveds.get(p) === v) {
          s = null, c();
          return;
        } else if (k === Ve) return;
      }
      var R = i.equals(x) && !k && (i.f & 8388608) === 0;
      Pe(u).capture(i, k != null ? k : x, R, !!k), a !== null && (a.switch(u), a.continued.push(() => c(!0)), a = null), r == null || r(k), r = void 0;
    };
    v.promise.then(g, (x) => g(null, x || "unknown"));
  }), qi(() => {
    r == null || r(Ve), r = void 0;
    for (const f of l) f.reject(Ve);
    o !== null && queueMicrotask(() => c(!0));
  }), i;
}
function lo(e) {
  var t;
  return ((t = E == null ? void 0 : E.get(e)) !== null && t !== void 0 ? t : e).v === de;
}
// @__NO_SIDE_EFFECTS__
function Bt(e) {
  const t = /* @__PURE__ */ Pi(e);
  return V || Ra(t), t;
}
// @__NO_SIDE_EFFECTS__
function sa(e) {
  const t = /* @__PURE__ */ Pi(e);
  return t.equals = ea, t;
}
function ao(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) ye(t[n]);
  }
}
function kr(e) {
  var t = D, n = e.parent;
  if (!at && n !== null && e.v !== de && (n.f & 24576) !== 0)
    return Bs(), Ln(e), e.v;
  nt(n);
  var r = Pn;
  try {
    return ao(e), ja(e);
  } finally {
    nt(t);
  }
}
function An(e) {
  var t = e;
  if (Mr(t)) {
    var n = X == null ? void 0 : X.records, r = n == null ? void 0 : n.get(t);
    r !== void 0 && dr(r.deps, r.dv) ? (n.delete(t), Ga(t, r)) : kr(t);
  }
}
function rr(e) {
  var t = le, n = t.get(e);
  if (n !== void 0 || ve !== null && (e.f & 512) === 0 && (n = eu(e), n !== void 0))
    return n;
  var r = On, i = X, l = E.get(e), a = l != null ? l : e, s = l === void 0 ? (e.f & Ft) !== 0 : l.assigned, o = i.get_record(e);
  if (s && !Gi((o != null ? o : e).deps, a.wv)) n = a;
  else if (o !== void 0 && dr(o.deps, o.dv)) n = o;
  else if (l === void 0 && !s && e.dv !== null && dr(e.deps, e.dv)) n = e;
  else {
    var c, f;
    kr(e), n = (c = (f = i.records) === null || f === void 0 ? void 0 : f.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : ve !== null && tu(e, n, r), n;
}
function so(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), Ki(n), n.fn !== null && (n.teardown = zt), Hi(n), ji(n);
    }
  }
}
function oa(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && cn(t);
}
var ua, ge = null, It = null, $ = null, Yn = null, W = null;
function si(e) {
  W = e;
}
function xr(e) {
  var t = W = {
    reverted_values: new Map(W == null ? void 0 : W.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: W
  };
  for (const [n, r] of e != null ? e : []) t.reverted_values.set(n, r);
  return t;
}
function ca(e) {
  for (var t = W; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var E = null, le = null, X = null, oi = null, Xn = /* @__PURE__ */ new Set(), Jt = /* @__PURE__ */ new Set(), En = !1, Cn = null, ir = null, fa = 0;
var Ct = null, zr = 0, oo = 1, lr = null, ui = /* @__PURE__ */ new WeakMap(), qr = /* @__PURE__ */ new WeakMap(), xe = /* @__PURE__ */ new WeakMap(), ct = /* @__PURE__ */ new WeakMap(), xn = /* @__PURE__ */ new WeakMap(), dt = /* @__PURE__ */ new WeakMap(), ot = /* @__PURE__ */ new WeakMap(), ln = /* @__PURE__ */ new WeakMap(), tn = /* @__PURE__ */ new WeakMap(), Br = /* @__PURE__ */ new WeakMap(), bn = /* @__PURE__ */ new WeakMap(), N = /* @__PURE__ */ new WeakSet(), gt = class da {
  constructor() {
    Ci(this, N), G(this, "id", oo++), G(this, "started", !1), G(this, "linked", !0), G(this, "prev", null), G(this, "next", null), G(this, "async_deriveds", /* @__PURE__ */ new Map()), G(this, "current", /* @__PURE__ */ new Map()), G(this, "previous", /* @__PURE__ */ new Map()), G(this, "records", null), G(this, "folded", []), B(this, ui, /* @__PURE__ */ new Map()), B(this, qr, /* @__PURE__ */ new Map()), B(this, xe, /* @__PURE__ */ new Map()), B(this, ct, []), B(this, xn, null), B(this, dt, /* @__PURE__ */ new Map()), B(this, ot, []), B(this, ln, /* @__PURE__ */ new Set()), B(this, tn, /* @__PURE__ */ new Set()), G(this, "is_fork", !1), G(this, "merged", null), G(this, "merge_requests", /* @__PURE__ */ new Set()), B(this, Br, !1), B(this, bn, !1), It === null ? ge = It = this : (It.next = this, this.prev = It), It = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (S(N, this, Sn).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!V) return !1;
    for (var r = t; r !== null && r !== n; r = r.parent)
      if (S(N, this, Sn).call(this, r) || (r.f & 16512) === 128 && r.b.is_pending) return !1;
    return r === n;
  }
  is_boundary_ready(t) {
    if (!V) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || S(N, this, Sn).call(this, n)) return !1;
    for (var r = ge; r !== null; r = r.next)
      if (!(r !== this && !d(Br, r))) {
        for (const i of d(xe, r).keys()) if (this.is_blocked_by(i, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    d(ln, this).add(t), d(tn, this).delete(t);
  }
  unskip_effect(t) {
    (d(ln, this).delete(t) || !d(tn, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((n) => d(ln, n).has(t)))) && this.revalidate_branch(t), d(tn, this).add(t);
  }
  unskip_new_effect(t) {
    d(tn, this).add(t);
  }
  revalidate_branch(t) {
    for (var n = t.first; n !== null; n = n.next) {
      var r = n.f;
      (r & 24576) === 0 && !S(N, this, Sn).call(this, n) && ((r & 131168) === 0 && n.fn !== null && this.schedule(n, be), this.revalidate_branch(n));
    }
  }
  capture(t, n, r, i = !1, l = null) {
    var a = this.previous.get(t), s = mo(this, t);
    a === void 0 && (a = s == null ? void 0 : s.previous.get(t), a === void 0 && (t.v !== de || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Gt) !== 0,
      assigned: (t.f & Ft) !== 0
    }), a !== void 0 && this.previous.set(t, a)), at ? ca(t) : a !== void 0 && (W == null || W.reverted_values.set(t, a), W == null || W.derived_cache.clear());
    var o = {
      v: n,
      wv: r ? t.wv : Di(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & $i) !== 0
    };
    if (this.current.set(t, o), Qn) {
      var c;
      ((c = ut) !== null && c !== void 0 ? c : ut = /* @__PURE__ */ new Set()).add(t);
    }
    E == null || E.set(t, o), r && Er(), le == null || le.delete(t), !this.is_fork && s !== null && s.previous.set(t, o), !this.is_fork && !r && s === null && wo(t, o), r || (Ct = null, zr = 0, this.mark(t, tt, l), Ct = null, ml && Pn.size > 0 && ko === 0 && xo());
  }
  deactivate() {
    $ = Yn = E = le = X = null;
  }
  flush() {
    var t = xr(this.previous);
    try {
      if (S(N, this, ul).call(this), Xn.size > 0) for (const n of Xn)
        Xn.delete(n), n.linked && !d(bn, n) && S(N, n, ul).call(n);
    } finally {
      fa = 0, oi = null, Cn = null, ir = null, W = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    S(N, this, pa).call(this, d(qr, this));
    for (const n of this.async_deriveds.values()) n.reject(Ve);
    S(N, this, sr).call(this), (t = d(xn, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    V && (H(Br, this, !0), S(N, this, ho).call(this), this.linked && this.prev !== null && S(N, this, po).call(this));
  }
  increment(t) {
    var n;
    if (V) {
      var r = (n = d(xe, this).get(t)) !== null && n !== void 0 ? n : 0;
      d(xe, this).set(t, r + 1);
    }
  }
  decrement(t) {
    V && (d(ct, this).push(t), !d(bn, this) && (H(bn, this, !0), Et(() => {
      H(bn, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    d(ui, this).set(t, Ce != null && Ce.size ? Ce : null);
  }
  ondiscard(t) {
    d(qr, this).set(t, Ce != null && Ce.size ? Ce : null);
  }
  settled() {
    var t;
    return ((t = d(xn, this)) !== null && t !== void 0 ? t : H(xn, this, Ul())).promise;
  }
  static ensure() {
    if ($ === null) {
      const t = $ = new da();
      Yn === null && !En && Et(() => {
        t.started || t.flush();
      });
    }
    return $;
  }
  activate() {
    if ($ = this, X = this, lr !== this.id && (lr = null), !V) {
      E = le = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      E = le = null;
      return;
    }
    E = new Map(this.current), le = /* @__PURE__ */ new Map();
    for (let t = ge; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && S(N, t, ha).call(t, this)) this.folded.push(t);
        else for (const [n, r] of t.previous) !E.has(n) && ((n.f & 2) !== 0 || !n.equals(r.v)) && E.set(n, r);
  }
  get_record(t) {
    for (var n, r = (n = this.records) === null || n === void 0 ? void 0 : n.get(t), i = this.folded.length; r === void 0 && i--; ) {
      var l;
      r = (l = this.folded[i].records) === null || l === void 0 ? void 0 : l.get(t);
    }
    return r;
  }
  mark(t, n, r = null) {
    var i = t.reactions;
    if (i !== null) {
      var l = Bn(), a = i.length;
      if (zr += a, zr > 1e5 && Ct === null && (Ct = /* @__PURE__ */ new Set()), Ct !== null) {
        if (Ct.has(t)) return;
        Ct.add(t);
      }
      for (var s = 0; s < a; s++) {
        var o = i[s], c = o.f;
        if (!(!l && o === D)) {
          var f = (c & tt) === 0;
          if (ml && (c & 131072) !== 0)
            this.is_fork || (f && me(o, n), Pn.add(o));
          else if ((c & 2) !== 0) {
            f && me(o, n);
            var p = o;
            le == null || le.delete(p), this.mark(p, be, r);
          } else if (f) {
            var v = o;
            (c & 16) !== 0 && Te !== null && (me(v, n), Te.add(v)), r !== null ? (me(v, n), r.push(v)) : this.schedule(v, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (oi = t, X !== null && X !== this && t !== j) {
      S(N, this, ar).call(this, t, (t.f & 2097152) !== 0 ? n : be);
      return;
    }
    if (Yn !== this && j === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        S(N, this, ar).call(this, t, be);
        return;
      }
      n = be;
    }
    S(N, this, _a).call(this, t, n);
  }
};
ua = gt;
function ol() {
  if (!V) return !1;
  if (this.is_fork) return !0;
  for (const e of d(xe, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function Sn(e) {
  return d(ln, this).has(e) || (e.f & 33554432) !== 0 && !d(tn, this).has(e);
}
function uo() {
  var e = [];
  for (const i of d(ot, this))
    if (!((i.f & 16384) !== 0 || (i.f & 6144) === 0)) {
      for (var t = i, n = !1; t.parent !== null; ) {
        t = t.parent;
        var r = t.f;
        if ((r & 96) !== 0) {
          if ((r & 1024) === 0) {
            n = !0;
            break;
          }
          t.f ^= et;
        }
      }
      n || e.push(t);
    }
  return H(ot, this, []), e;
}
function ul() {
  for (var e = this; e !== null; ) e = S(N, e, co).call(e);
}
function co() {
  var e;
  if ($ = Yn = this, d(ct, this).length > 0) {
    for (const u of d(ct, this)) {
      var t, n = (t = d(xe, this).get(u)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? d(xe, this).delete(u) : d(xe, this).set(u, n - 1);
    }
    d(ct, this).length = 0;
  }
  if (W == null || W.derived_cache.clear(), V && this.started && lr !== this.id && S(N, this, va).call(this, this.current.keys()), this.started = !0, lr = this.id, d(dt, this).size > 0) {
    for (const [u, h] of d(dt, this)) S(N, this, _a).call(this, u, h);
    d(dt, this).clear();
  }
  this.activate();
  for (var r = Cn = [], i = [], l = ir = []; d(ot, this).length > 0; ) {
    fa++ > 1e3 && (S(N, this, sr).call(this), _o());
    for (const u of S(N, this, uo).call(this)) try {
      S(N, this, fo).call(this, u, r, i);
    } catch (h) {
      throw ci(u, !0), S(N, this, ol).call(this) || this.discard(), h;
    }
    if (d(ot, this).length > 0) {
      for (const u of i) d(ot, this).push(u);
      for (const u of r) d(ot, this).push(u);
      i.length = 0, r.length = 0;
    }
  }
  if ($ = null, l.length > 0) {
    var a = ua.ensure();
    for (const u of l) (u.f & 1024) === 0 && a.schedule(u, be);
  }
  if (Cn = null, ir = null, this.merge_requests.size > 0) {
    const u = Array.from(this.merge_requests, Pe).filter((h) => h !== this && h.linked && !h.is_fork).sort((h, g) => h.id - g.id);
    if (this.merge_requests.clear(), u.length > 0) {
      S(N, this, Qt).call(this, i), S(N, this, Qt).call(this, r);
      for (var s = this, o = u.length; o--; ) {
        var c = u[o];
        c !== s && (S(N, c, cl).call(c, s), s = c);
      }
      return s;
    }
  }
  if (S(N, this, ol).call(this)) {
    S(N, this, Qt).call(this, i), S(N, this, Qt).call(this, r);
    for (const u of d(ln, this)) ci(u);
    return l.length > 0 ? $ : null;
  }
  const f = S(N, this, vo).call(this);
  if (f)
    return S(N, this, Qt).call(this, i), S(N, this, Qt).call(this, r), S(N, f, cl).call(f, this), f;
  if (V && Jt.size > 0)
    for (const u of Jt) u.is_ready(this) && (u.reveal(), u.queue_effects(r));
  S(N, this, ga).call(this, !0), S(N, this, pa).call(this, d(ui, this));
  var p = Qn, v = ut;
  try {
    Qn = !0;
    var m = dl(i);
    re && fl !== null && fl(), dl(r, m);
  } finally {
    Qn = p, ut = v;
  }
  (e = d(xn, this)) === null || e === void 0 || e.resolve();
  var _ = $;
  if (d(xe, this).size === 0 && (d(ot, this).length === 0 || _ !== null) && S(N, this, sr).call(this), V && this.commit_writes(), _ !== null && W !== null)
    for (const [u, h] of W.reverted_values) {
      var b;
      ((b = _.previous.get(u)) === null || b === void 0 ? void 0 : b.wv) !== h.wv && W.reverted_values.delete(u);
    }
  return _;
}
function va(e) {
  if (V) {
    var t = new Set(e), n = /* @__PURE__ */ new Set();
    for (const a of t) {
      var r = a.reactions;
      if (r !== null)
        for (const s of r) {
          var i = s.f;
          if ((i & 2) !== 0) {
            (i & 1024) !== 0 && me(s, be), t.add(s);
            continue;
          }
          var l = s;
          n.has(l) || (n.add(l), (i & 155648) === 0 && !this.is_skipped(l) && this.schedule(l, be));
        }
    }
  }
}
function fo(e, t, n) {
  e.f ^= et;
  for (var r = e.first; r !== null; ) {
    var i = r.f, l = (i & 96) !== 0;
    if (!(l && (i & 1024) !== 0 || (i & 139264) !== 0 || S(N, this, Sn).call(this, r)) && r.fn !== null) {
      l ? r.f ^= et : (i & 4) !== 0 ? t.push(r) : V && (i & 16777224) !== 0 ? n.push(r) : Mr(r) && cn(r);
      var a = r.first;
      if (a !== null) {
        r = a;
        continue;
      }
    }
    for (; r !== null; ) {
      var s = r.next;
      if (s !== null) {
        r = s;
        break;
      }
      r = r.parent;
    }
  }
}
function vo() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && S(N, this, ha).call(this, e)) return e;
  return null;
}
function ha(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function cl(e) {
  var t;
  for (const o of e.merge_requests) this.merge_requests.add(o);
  e.merge_requests.clear();
  for (const [o, c] of e.current) {
    if (!this.previous.has(o)) {
      const f = e.previous.get(o);
      f && this.previous.set(o, f);
    }
    this.current.set(o, c);
  }
  for (const [o, c] of e.async_deriveds) {
    const f = this.async_deriveds.get(o);
    f && f !== c && c.promise.then(f.resolve, f.reject), this.async_deriveds.set(o, c);
  }
  for (const [o, c] of (t = e.records) !== null && t !== void 0 ? t : []) if ((o.f & 16) === 0) {
    var n, r, i, l = (n = this.records) === null || n === void 0 ? void 0 : n.get(o);
    ((r = this.records) !== null && r !== void 0 ? r : this.records = /* @__PURE__ */ new Map()).set(o, c), (i = e.records) === null || i === void 0 || i.delete(o), vr(o, l);
  }
  if (e.async_deriveds.clear(), d(xe, e).size > 0) {
    for (const [o, c] of d(xe, e)) {
      var a;
      d(xe, this).set(o, ((a = d(xe, this).get(o)) !== null && a !== void 0 ? a : 0) + c);
    }
    d(xe, e).clear();
  }
  if (d(ct, e).length > 0) {
    for (const o of d(ct, e)) d(ct, this).push(o);
    d(ct, e).length = 0;
  }
  if (d(dt, e).size > 0) {
    for (const [o, c] of d(dt, e)) S(N, this, ar).call(this, o, c);
    d(dt, e).clear();
  }
  const s = () => e.discard();
  this.oncommit(s), this.ondiscard(s), e.merged = this, S(N, e, sr).call(e);
}
function ar(e, t) {
  (t === 2048 || d(dt, this).get(e) !== 2048) && d(dt, this).set(e, t);
}
function Qt(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], r = n.f & (tt | be);
    r !== 0 && (S(N, this, ar).call(this, n, n.dv === null ? be : r), me(n, et));
  }
}
function ho() {
  if (V) {
    for (let i = ge; i !== null; i = i.next)
      if (i !== this) {
        var e = i.id < this.id, t = [];
        for (const [l, a] of this.current) {
          var n = i.current.get(l);
          if (n !== void 0)
            if (e && a.v !== n.v && !n.async) i.current.set(l, a);
            else continue;
          t.push(l);
        }
        if (!(!i.started || i.current.size === 0)) {
          var r = !0;
          for (const l of i.current.keys()) if (!this.current.has(l)) {
            r = !1;
            break;
          }
          r && e ? i.discard() : t.length > 0 && (S(N, i, va).call(i, t), Xn.add(i));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function pa(e) {
  Ar(() => {
    for (const [n, r] of e) {
      if (r === null) {
        n(this);
        continue;
      }
      var t = xr();
      for (const [i, l] of r) t.reverted_values.has(i) && t.reverted_values.set(i, l);
      try {
        n(this);
      } finally {
        W = t.parent;
      }
    }
  }), e.clear();
}
function _a(e, t) {
  (e.f & 2048) === 0 && me(e, t), d(ot, this).push(e);
}
function ga(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [l, a] of t) {
      if ((l.f & 16386) === 0) {
        var n = (l.f & 4194304) !== 0 && fi(a) && !fi(l);
        if (e && !n && (Ga(l, a), (l.f & 4194304) !== 0))
          for (let s = ge; s !== null; s = s.next) {
            var r;
            if (s !== this && !(!((r = s.records) === null || r === void 0) && r.has(l))) {
              var i;
              (i = s.async_deriveds.get(l)) === null || i === void 0 || i.reject(Ve);
            }
          }
        su(l);
      }
      vr(l, a);
    }
  }
}
function po() {
  if (V) {
    var e = this.prev, t = ge;
    e.next = this.next, this.next === null ? It = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = ge = this, this.id = t.id - 1;
  }
}
function sr() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? ge = t : e.next = t, t === null ? It = e : t.prev = e, this.linked = !1, S(N, this, ga).call(this);
  }
}
var fl = null;
function Ni(e) {
  var t = En, n = X !== $ ? X : null;
  En = !0;
  try {
    var r;
    for (e && (Ni(), r = e()); ; ) {
      if (Qs(), $ === null) return r;
      $.flush();
    }
  } finally {
    En = t, X = n;
  }
}
function _o() {
  if (0) {
    var e;
    for (const r of $.current.keys()) {
      var t;
      for (const [i, l] of (t = r.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    Hs();
  } catch (r) {
    Qe(r, oi);
  }
}
var Qn = !1, ut = null, Te = null, Ce = null;
function go(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function dl(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var r = 0; r < n; ) {
    var i = e[r++];
    if ((i.f & 24576) === 0 && !($ != null && $.is_skipped(i)) && !go(i) && Mr(i)) {
      Te = /* @__PURE__ */ new Set();
      var l = In;
      if (cn(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Ca(i), (Te == null ? void 0 : Te.size) > 0) {
        var a = W;
        t !== null && xr(t);
        var s = Ce;
        Ce = new Map(t);
        try {
          for (const f of Te) {
            if ((f.f & 24576) !== 0 || $ != null && $.is_skipped(f)) continue;
            const p = [f];
            let v = f.parent;
            for (; v !== null; )
              Te.has(v) && (Te.delete(v), p.push(v)), v = v.parent;
            for (let m = p.length - 1; m >= 0; m--) {
              const _ = p[m];
              (_.f & 24576) !== 0 || $ != null && $.is_skipped(_) || cn(_);
            }
          }
        } finally {
          Ce = s, Te == null || Te.clear(), W = a;
        }
      }
      if (In !== l && $ !== null && ut !== null) for (const f of ut) {
        var o = $.current.get(f);
        if (o !== void 0 && o.wv > l) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(f, o);
        }
      }
    }
    ut == null || ut.clear();
  }
  return Te = null, t;
}
function mo(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function wo(e, t) {
  Er(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Gt : e.f & ~Gt, (e.f & 2) !== 0 && (e.f |= Ft, Ln(e));
}
function bo(e) {
  var t = E, n = le, r = X;
  E = le = X = null;
  try {
    e();
  } finally {
    E = t, le = n, X = r;
  }
}
function ci(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    me(e, et);
    for (var n = e.first; n !== null; )
      ci(n, t), n = n.next;
  }
}
function vl(e, t) {
  return e.label = t, yo(e.v, t), e;
}
function yo(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[Rs];
  } catch (r) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var Pn = /* @__PURE__ */ new Set();
var ko = 0;
function Nn(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: Ql,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function ae(e, t) {
  const n = Nn(e, t);
  return Ra(n), n;
}
// @__NO_SIDE_EFFECTS__
function Ii(e, t = !1, n = !0) {
  const r = Nn(e);
  if (t || (r.equals = ea), Mi && n && ce !== null && ce.l !== null) {
    var i, l;
    ((l = (i = ce.l).s) !== null && l !== void 0 ? l : i.s = []).push(r);
  }
  return r;
}
function Zn(e) {
  j !== null && (!Be || (j.f & 131072) !== 0) && Bn() && (j.f & 4325394) !== 0 && (De === null || !De.has(e)) && Ys();
}
function L(e, t, n = !1) {
  return Zn(e), kt(e, t, n);
}
function kt(e, t, n = !1) {
  let r = n ? xt(t) : t;
  return or(e, r, ir);
}
function or(e, t, n = null) {
  var r = e.equals(t) && (e.f & 8388608) === 0, i = E == null ? void 0 : E.get(e);
  if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var l = gt.ensure();
    if ((e.f & 67110914) === 2050 && kr(e), l.capture(e, t, r, !1, n), 0 && (tracing_mode_flag || D !== null))
      var a, s, o;
    Bn() && D !== null && (D.f & 1024) !== 0 && (D.f & 96) === 0 && (Ae === null ? Qo([e]) : Ae.push(e));
  } else at && ca(e);
  return t;
}
function xo() {
  bo(So);
}
function So() {
  for (const e of Pn) {
    (e.f & 1024) !== 0 && me(e, be);
    let t;
    try {
      t = Mr(e);
    } catch (n) {
      t = !0;
    }
    t && cn(e);
  }
  Pn.clear();
}
function hl(e) {
  kt(e, e.v + 1);
}
var To = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function jr(e) {
  var t;
  return ((t = E == null ? void 0 : E.get(e)) !== null && t !== void 0 ? t : e).v;
}
function pl(e) {
  var t, n = at && e.wv <= $r ? W == null ? void 0 : W.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : E == null ? void 0 : E.get(e)) !== null && t !== void 0 ? t : e).v;
}
function xt(e) {
  if (typeof e != "object" || e === null || Fn in e || Xl in e) return e;
  const t = Vl(e);
  if (t !== Es && t !== Ms) return e;
  var n = /* @__PURE__ */ new Map(), r = Fl(e), i = /* @__PURE__ */ ae(0), l = null, a = jt, s = (v) => {
    if (jt === a) return v();
    var m = j, _ = jt;
    Oe(null), yl(a);
    var b = v();
    return Oe(m), yl(_), b;
  };
  r && n.set("length", /* @__PURE__ */ ae(e.length, l));
  var o = "";
  let c = !1;
  function f(v) {
    if (!c) {
      c = !0, o = v, vl(i, `${o} version`);
      for (const [m, _] of n) vl(_, $o(o, m));
      c = !1;
    }
  }
  var p = (v, m) => s(() => {
    var _ = m != null && m.writable ? m.value : de, b = /* @__PURE__ */ ae(_, l);
    try {
      b.v = xt(_);
    } catch (u) {
    }
    return b;
  });
  return new Proxy(e, {
    defineProperty(v, m, _) {
      (!("value" in _) || _.configurable === !1 || _.enumerable === !1 || _.writable === !1) && Vs(), Zn(i);
      var b = n.get(m);
      return b === void 0 ? s(() => {
        var u = /* @__PURE__ */ ae(_.value, l);
        return n.set(m, u), u;
      }) : kt(b, _.value, !0), !0;
    },
    deleteProperty(v, m) {
      Zn(i);
      var _ = n.get(m);
      return _ === void 0 && m in v && (_ = p(m, Nt(v, m)), n.set(m, _)), _ !== void 0 && (kt(_, de), hl(i)), !0;
    },
    get(v, m, _) {
      var b;
      if (m === Fn) return e;
      var u = n.get(m), h = m in v;
      if (u === void 0 && (!h || !((b = Nt(v, m)) === null || b === void 0) && b.writable) && (u = s(() => {
        var x = xt(h ? v[m] : de), k = /* @__PURE__ */ ae(x, l);
        return k;
      }), n.set(m, u)), u !== void 0) {
        var g = w(u);
        return g === de ? void 0 : g;
      }
      return Reflect.get(v, m, _);
    },
    getOwnPropertyDescriptor(v, m) {
      var _;
      (_ = this.has) === null || _ === void 0 || _.call(this, v, m);
      var b = Reflect.getOwnPropertyDescriptor(v, m), u = n.get(m);
      if (u !== void 0) {
        var h = w(u);
        if (h === de) return;
        if (b && "value" in b) b.value = h;
        else return {
          enumerable: !0,
          configurable: !0,
          value: h,
          writable: !0
        };
      }
      return b;
    },
    has(v, m) {
      var _;
      if (m === Fn) return !0;
      var b = n.get(m), u = b === void 0 && Reflect.has(v, m);
      return b !== void 0 || (D !== null || j !== null) && (!u || !((_ = Nt(v, m)) === null || _ === void 0) && _.writable) ? (b === void 0 && (b = s(() => {
        var h = u ? xt(v[m]) : de, g = /* @__PURE__ */ ae(h, l);
        return g;
      }), n.set(m, b)), w(b) !== de) : u;
    },
    set(v, m, _, b) {
      Zn(i);
      var u = n.get(m), h = m in v;
      if (r && m === "length") for (var g = _; g < jr(u); g += 1) {
        var x = n.get(g + "");
        x === void 0 && g in v && (x = p(g + "", Nt(v, g)), n.set(g + "", x)), x !== void 0 && kt(x, de);
      }
      var k = Nt(v, m);
      if (u === void 0)
        (!h || k != null && k.writable) && (u = p(m, k), kt(u, xt(_)), n.set(m, u));
      else {
        h = jr(u) !== de;
        var C = s(() => xt(_));
        kt(u, C);
      }
      if (k != null && k.set && k.set.call(b, _), !h) {
        if (r && typeof m == "string") {
          var R = n.get("length"), O = Number(m);
          Number.isInteger(O) && O >= jr(R) && kt(R, O + 1);
        }
        hl(i);
      }
      return !0;
    },
    ownKeys(v) {
      w(i);
      var m = Reflect.ownKeys(v).filter((u) => {
        var h = n.get(u);
        return h === void 0 || pl(h) !== de;
      });
      for (var [_, b] of n) pl(b) !== de && !(_ in v) && m.push(_);
      return m;
    },
    setPrototypeOf() {
      Us();
    }
  });
}
function $o(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : To.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var _l, Eo;
var ma = na, wa = na;
function Mo() {
  if (_l === void 0) {
    _l = window, Eo = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    ma = Nt(t, "firstChild").get, wa = Nt(t, "nextSibling").get, al(e) && (e[ii] = void 0, e[ri] = null, e[Ls] = void 0, e.__e = void 0), al(n) && (n[Vn] = void 0);
  }
}
function ur() {
  return y ? y.createText("") : document.createTextNode("");
}
function Kt() {
  return y ? y.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function ht(e) {
  return y ? y.getFirstChild(e) : ma.call(e);
}
// @__NO_SIDE_EFFECTS__
function rt(e) {
  return y ? y.getNextSibling(e) : wa.call(e);
}
function A(e, t) {
  if (!q) return /* @__PURE__ */ ht(e);
  var n = /* @__PURE__ */ ht(F);
  if (n === null) n = Ge(F, ur());
  else if (t && it(n) !== 3) {
    var r = ur();
    return Vt(n, r), Se(r), r;
  }
  return t && Ri(n), Se(n), n;
}
function jn(e, t = !1) {
  if (!q) {
    var n = /* @__PURE__ */ ht(e);
    return Co(n) && Ut(n) === "" ? /* @__PURE__ */ rt(n) : n;
  }
  if (t) {
    if (it(F) !== 3) {
      var r = ur();
      return F && Vt(F, r), Se(r), r;
    }
    Ri(F);
  }
  return F;
}
function St(e, t = !1) {
  if (!q) return /* @__PURE__ */ ht(e);
  var n = A(e, t);
  return M(e), n;
}
function T(e, t = 1, n = !1) {
  let r = q ? F : e;
  for (var i; t--; )
    i = r, r = /* @__PURE__ */ rt(r);
  if (!q) return r;
  if (n) {
    if (it(r) !== 3) {
      var l = ur();
      return r === null ? i && Po(i, l) : Vt(r, l), Se(l), l;
    }
    Ri(r);
  }
  return Se(r), r;
}
function Oi(e) {
  if (y) {
    for (var t = y.getFirstChild(e); t !== null; ) {
      var n = y.getNextSibling(t);
      y.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function ba() {
  return !V && Ce === null ? !1 : (D.f & Ti) !== 0;
}
function ya(e, t, n) {
  return y ? y.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function Ht() {
  return y ? y.createFragment() : document.createDocumentFragment();
}
function Ao(e = "") {
  return y ? y.createComment(e) : document.createComment(e);
}
function ka(e, t, n = "") {
  if (y) {
    y.setAttribute(e, t, n);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function Ri(e) {
  if (y || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && it(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Co(e) {
  return y ? !!e && it(e) === 8 : e instanceof Comment;
}
function it(e) {
  if (e != null) {
    if (y) {
      const t = y.getNodeType(e);
      return qs[t];
    }
    return e.nodeType;
  }
}
function Li(e) {
  return y ? "" : e.nodeName;
}
function xa(e) {
  return y ? y.getLastChild(e) : e.lastChild;
}
function Sa(e) {
  return y ? y.getParent(e) : e.parentNode;
}
function Ge(e, t) {
  return y ? (y.insert(e, t, null), t) : e.appendChild(t);
}
function Vt(e, t) {
  if (y) {
    var n = y.getParent(e);
    y.insert(n, t, e);
    return;
  }
  e.before(t);
}
function Po(e, t) {
  if (y) {
    var n = y.getParent(e), r = y.getNextSibling(e);
    y.insert(n, t, r);
    return;
  }
  e.after(t);
}
function zi(e) {
  if (y) {
    y.remove(e);
    return;
  }
  e.remove();
}
function No(e, t) {
  return y ? (y.remove(t), t) : e.removeChild(t);
}
function Io(e, t) {
  if (y) {
    y.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Ut(e) {
  return y ? y.getText(e) : e.nodeValue;
}
function Ta(e, t, n, r) {
  r == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, r);
}
function Oo(e, t) {
  if (y) {
    Ta(y, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function Ro(e, t) {
  if (y) {
    Ta(y, e, "checked", t);
    return;
  }
  e.checked = t;
}
function Sr(e, t) {
  return y ? y.getAttribute(e, t) : e.getAttribute(t);
}
function $a(e, t) {
  if (y) {
    y.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function gl(e, t) {
  return y ? y.hasAttribute(e, t) : e.hasAttribute(t);
}
function Lo(e, t) {
  y && ta("innerHTML"), e.innerHTML = t;
}
function zo(e, t) {
  return y && ta("importNode"), document.importNode(e, t);
}
function Ea(e, t, n, r) {
  if (y) {
    y.addEventListener(e, t, n, r);
    return;
  }
  e.addEventListener(t, n, r);
}
function qo(e, t, n, r) {
  if (y) {
    y.removeEventListener(e, t, n, r);
    return;
  }
  e.removeEventListener(t, n, r);
}
function Bo(e, t, n) {
  e.classList.toggle(t, n);
}
function jo(e) {
  var t = D;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Qe(e, t);
}
function Qe(e, t) {
  if (e === $t) throw e;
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
function Wo(e) {
  D === null && (j === null && Ks(e), Js()), at && Gs(e);
}
function Do(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function lt(e, t) {
  var n = D;
  n !== null && (n.f & 8192) !== 0 && (e |= Si);
  var r = {
    ctx: ce,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | tt | 512,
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
    r: y
  }, i = r;
  if ((e & 4) !== 0)
    Cn !== null ? Cn.push(r) : gt.ensure().schedule(r, tt);
  else if (t !== null) {
    try {
      cn(r);
    } catch (s) {
      throw ye(r), s;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= wr));
  }
  if (i !== null && (i.parent = n, n !== null && Do(i, n), j !== null && (j.f & 2) !== 0 && (e & 64) === 0)) {
    var l, a = j;
    ((l = a.effects) !== null && l !== void 0 ? l : a.effects = []).push(i);
  }
  return r;
}
function Go() {
  return j !== null && !Be;
}
function qi(e) {
  const t = lt(8, null);
  return me(t, et), t.teardown = e, t;
}
function Tt(e) {
  Wo("$effect");
  var t = D.f;
  if (!j && (t & 32) !== 0 && ce !== null && !ce.i) {
    var n, r = ce;
    ((n = r.e) !== null && n !== void 0 ? n : r.e = []).push(e);
  } else return Ma(e);
}
function Ma(e) {
  return lt(4 | Ns, e);
}
var ml = !1;
function Jo(e) {
  gt.ensure();
  const t = lt(64 | dn, e);
  return () => {
    ye(t);
  };
}
function Ko(e) {
  gt.ensure();
  const t = lt(64 | dn, e);
  return (n = {}) => new Promise((r) => {
    n.outro ? vn(t, () => {
      ye(t), r(void 0);
    }) : (ye(t), r(void 0));
  });
}
function Ho(e) {
  return lt(4, e);
}
function Fo(e) {
  return lt($i | dn, e);
}
function Bi(e, t = 0) {
  return lt(8 | t, e);
}
function Ue(e, t = [], n = [], r = []) {
  eo(r, t, n, (i) => {
    lt(8, () => {
      e(...i.map(w));
    });
  });
}
function Tr(e, t = 0) {
  var n = lt(16 | t, e);
  return n;
}
function Ee(e) {
  return lt(32 | dn, e);
}
function Aa(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = at, r = $r, i = W, l = j;
    bl(!0), Oe(null);
    try {
      t.call(null);
    } catch (a) {
      Qe(a, e.parent);
    } finally {
      bl(n, r), si(i), Oe(l);
    }
  }
}
function ji(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    Ki(n);
    var r = n.next;
    (n.f & 64) !== 0 ? n.parent = null : ye(n, t), n = r;
  }
}
function Vo(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && ye(t), t = n;
  }
}
function ye(e, t = !0) {
  var n = !1, r = re ? pt(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (Uo(e.nodes.start, e.nodes.end), n = !0), e.f |= ni, ji(e, t && !n), Hi(e);
    var i = e.nodes && e.nodes.t;
    if (i !== null) for (const a of i) a.stop();
    Aa(e);
  } finally {
    re && _t(r);
  }
  e.f ^= ni, e.f |= Yl;
  var l = e.parent;
  l !== null && l.first !== null && Ca(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Uo(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ rt(e);
    zi(e), e = n;
  }
}
function Ca(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function vn(e, t, n = !0) {
  var r = [];
  e.f |= 256, Pa(e, r, !0);
  var i = () => {
    n && ye(e), t && t();
  }, l = r.length;
  if (l > 0) {
    var a = W, s = () => {
      if (!--l) {
        var c = W;
        try {
          a && (a.derived_cache.clear(), si(a)), i();
        } finally {
          a && si(c);
        }
      }
    };
    for (var o of r) o.out(s);
  } else i();
}
function Pa(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= Si;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const s of r) (s.is_global || n) && t.push(s);
    for (var i = e.first; i !== null; ) {
      var l = i.next;
      if ((i.f & 64) === 0) {
        var a = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        Pa(i, t, a ? n : !1);
      }
      i = l;
    }
  }
}
function cr(e) {
  e.f &= -257, Na(e, !0);
}
function Na(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= Si;
    var r = V && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || r) && gt.ensure().schedule(e, be);
    for (var i = e.first; i !== null; ) {
      var l = i.next, a = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
      Na(i, a ? t : !1), i = l;
    }
    var s = e.nodes && e.nodes.t;
    if (s !== null)
      for (const o of s) (o.is_global || t) && o.in();
  }
}
function Wi(e, t) {
  if (e.nodes) {
    var n = re ? pt(e.r) : null;
    try {
      for (var r = e.nodes.start, i = e.nodes.end; r !== null; ) {
        var l = r === i ? null : /* @__PURE__ */ rt(r);
        Ge(t, r), r = l;
      }
    } finally {
      re && _t(n);
    }
  }
}
var Wr = null;
function Yo(e) {
  q && /* @__PURE__ */ ht(e) !== null && Oi(e);
}
var wl = !1;
function Ia() {
  wl || (wl = !0, Ea(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const n of e.target.elements) {
        var t;
        (t = n[$n]) === null || t === void 0 || t.call(n);
      }
    });
  }, { capture: !0 }));
}
function fr(e) {
  var t = j, n = D;
  Oe(null), nt(null);
  try {
    return e();
  } finally {
    Oe(t), nt(n);
  }
}
function Xo(e, t, n, r = n) {
  e.addEventListener(t, () => fr(n));
  const i = e[$n];
  i ? e[$n] = () => {
    i(), r(!0);
  } : e[$n] = () => r(!0), Ia();
}
var at = !1, $r = 0;
function bl(e, t = In) {
  at = e, $r = t;
}
var Oa = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, j = null, Be = !1;
function Oe(e) {
  j = e;
}
var D = null;
function nt(e) {
  D = e;
}
var De = null;
function Ra(e) {
  if (j !== null && (!V && (j.f & 2097152) !== 0 || (j.f & 2) !== 0)) {
    var t;
    ((t = De) !== null && t !== void 0 ? t : De = /* @__PURE__ */ new Set()).add(e);
  }
}
var se = null, $e = 0, vt = null, Ae = null;
function Qo(e) {
  Ae = e;
}
var In = 1, Lt = 0, jt = Lt;
function yl(e) {
  jt = e;
}
var Ze = 0, ve = null, On = 0;
function Er() {
  Ze !== 0 && (ve == null || ve.clear(), On++);
}
function Zo() {
  Ze = 0, ve = null;
}
function eu(e) {
  if (ve !== null) {
    var t = ve.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function tu(e, t, n) {
  ve !== null && n === On && ve.set(e, {
    entry: t,
    wv: t.wv
  });
}
function Di(e = !1) {
  return e || Er(), ++In;
}
function La(e) {
  var t;
  return E === null ? (An(e), e.wv) : (e.f & 2) !== 0 ? rr(e).wv : ((t = E.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function dr(e, t) {
  if (e !== null) {
    if (Ze !== 0 && E !== null) {
      var n;
      Ze += t.length, Ze > 1e5 && ((n = ve) !== null && n !== void 0 || (ve = /* @__PURE__ */ new Map()));
    }
    for (var r = 0; r < t.length; r++) if (La(e[r]) !== t[r]) return !1;
  }
  return !0;
}
function Gi(e, t, n = null) {
  if (e !== null) for (var r = 0; r < e.length; r++) {
    var i = e[r];
    if ((i.f & 2) === 0) {
      if (La(i) > t) return !0;
      continue;
    }
    var l = i;
    if (E === null ? An(i) : l = rr(i), l.wv > t) {
      if (l === i ? (i.f & 67108864) !== 0 : !("dv" in l)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(l)) continue;
      if (Gi(l.deps, t, n)) return !0;
      n.add(l);
    }
  }
  return !1;
}
function za(e) {
  return (e.f & 4194320) !== 0 && (X == null ? void 0 : X.get_record(e)) || e;
}
function Mr(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Gi(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = za(e), r = n.deps, i = n.dv;
    if (i === null) return !0;
    if (E === null) {
      var l = Ze !== 0, a = On;
      if (l && (Ze += i.length, Ze > 1e5)) {
        var s;
        if ((s = ve) !== null && s !== void 0 || (ve = /* @__PURE__ */ new Map()), (t & 512) === 0 && ve.get(e) === null) return !1;
      }
      for (var o = 0, c = i.length; o < c; o++) {
        var f = r[o];
        if (An(f), f.wv !== i[o]) return !0;
      }
      l && (t & 514) === 2 && a === On && (ve == null || ve.set(e, null));
    } else if (!dr(r, i)) return !0;
  }
  return (t & 512) !== 0 && me(e, et), !1;
}
function qa(e, t, n) {
  var r = e.reactions;
  if (r !== null && !(!V && De !== null && De.has(e)))
    for (var i = 0; i < r.length; i++) {
      var l = r[i];
      if ((l.f & 2) !== 0) {
        var a, s = l;
        if ((a = n) !== null && a !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(s)) continue;
        n.add(s), qa(s, t, n);
      } else t === l && $.schedule(t, n === void 0 ? tt : be);
    }
}
var he = null, Je = !1;
function Mt(e) {
  Je && e && fr(() => e.abort(li));
}
function vr(e, t, n = !1) {
  if (!(!Je || !(t != null && t.ac))) {
    for (var r = ge; r !== null; r = r.next) {
      var i;
      if (((i = r.records) === null || i === void 0 ? void 0 : i.get(e)) === t && !(n && (r === X || Ji($, r)))) return;
    }
    Mt(t.ac), t.ac = null;
  }
}
function nu(e, t) {
  var n, r = $, i = (t & 2) !== 0;
  if (!(i && at)) {
    var l = r === null || !r.is_fork;
    vr(e, X == null || (n = X.records) === null || n === void 0 ? void 0 : n.get(e), !0), (i ? E === null || l && fi(e) : l) && Mt(e.ac);
    for (var a = ge; a !== null; a = a.next) {
      var s;
      Ji(r, a) && vr(e, (s = a.records) === null || s === void 0 ? void 0 : s.get(e), !0);
    }
  }
}
function Ba(e) {
  Mt(e.ac), e.ac = he;
}
function fi({ deps: e, dv: t }) {
  return t === null || t.some((n, r) => e[r].wv !== n);
}
function Ji(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (E === null || t.previous.size === 0 || e.folded.includes(t));
}
function Ki(e) {
  if (!Je || (e.f & 134217728) === 0) return !1;
  e.f ^= Is, Mt(e.ac), e.ac = null;
  for (var t = ge; t !== null; t = t.next) {
    var n, r = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    r != null && r.ac && (Mt(r.ac), r.ac = null);
  }
  return !0;
}
function ru(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : X !== null && X === $;
}
function ja(e) {
  const t = $;
  var n = se, r = $e, i = vt, l = Ae, a = j, s = De, o = ce, c = Be, f = jt, p = e.f;
  se = null, $e = 0, vt = null, Ae = null, j = (p & 96) === 0 ? e : null, De = null, un(e.ctx), Be = !1, jt = ++Lt;
  var v = he;
  he = null, Je && (p & 134217728) !== 0 && nu(e, p);
  try {
    e.f |= sl;
    var m = e.fn, _ = m();
    if (e.f |= Ti, kl(e, p, _, !1), Bn() && Ae !== null && !Be && (se !== null || $e > 0) && (e.f & 6146) === 0) for (var b = 0; b < Ae.length; b++) qa(Ae[b], e);
    if (a !== null && a !== e) {
      if (Lt++, a.deps !== null) for (let g = 0; g < r; g += 1) a.deps[g].rv = Lt;
      if (n !== null) for (const g of n) g.rv = Lt;
      Ae !== null && (l === null ? l = Ae : l.push(...Ae));
    }
    return _;
  } catch (g) {
    var u = g;
    try {
      u = jo(g);
    } finally {
      kl(e, p, u, u === g);
    }
    return u;
  } finally {
    var h = he == null ? void 0 : he.signal;
    Je && t !== null && h !== void 0 && h.addEventListener("abort", () => {
      if ($ !== null) {
        const g = Pe(t);
        g !== $ && g.linked && !g.is_fork && $.merge_requests.add(g);
      }
    }), e.f ^= sl, se = n, $e = r, vt = i, Ae = l, j = a, De = s, un(o), Be = c, jt = f, he = v;
  }
}
function kl(e, t, n, r) {
  var i = e.deps, l = $e + (se === null ? 0 : se.length), a = e.dv;
  if ((e.f & 16384) !== 0) {
    Mt(he);
    return;
  }
  if (Je && he !== null && (e.f & 134217728) === 0 && (Mt(he), he = null), (t & 2) !== 0 && at) {
    for (var s = 0, o = 0; o < l; o++) {
      var c = o < $e ? i[o] : se[o - $e];
      s = Math.max(s, Va(c));
    }
    Oa = {
      v: n,
      wv: s,
      e: r,
      assigned: (t & Ft) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && E === null && ge !== null && ge.next !== null && Da(e, t), se === null && E === null && a !== null && l === (i == null ? void 0 : i.length) && e.edges === i && (t & 4194320) === 0) {
    for (var f = 0; f < l; f++) a[f] = i[f].wv;
    a.length !== l && (a.length = l), (t & 2) !== 0 && Wa(e, n, r), Je && (e.ac || he) && Ba(e);
    return;
  }
  iu(e, t, l, n, r);
}
function Wa(e, t, n) {
  var r = e.f & ~Ft;
  (n || (r & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Di(!0), r = n ? r | Gt : r & ~Gt), e.f = r, Ln(e);
}
function iu(e, t, n, r, i) {
  var l = ru(t);
  if (E !== null && (t & 2) !== 0) {
    var a = E.get(e);
    a !== void 0 && a.wv !== e.wv && (l = !0);
  }
  var s = e.deps, o = s;
  if (se !== null || $e !== (s == null ? void 0 : s.length)) {
    var c;
    o = $e === 0 ? se : s.slice(0, $e).concat((c = se) !== null && c !== void 0 ? c : []);
  }
  for (var f = !l && E === null && e.dv !== null ? e.dv : [], p = 0; p < n; p++) {
    var v = o[p];
    f[p] = lu(v), E !== null && (t & 2) !== 0 && (f[p] !== v.wv || (v.f & 1026) === 2) && (l = !0);
  }
  f.length !== n && (f.length = n), !l && E !== null && (t & 2) !== 0 && Da(e, t);
  var m = l || Ja(e), _ = Go() && (e.f & 512) !== 0, b = e.edges;
  if (l && b !== null) {
    if (se !== null) {
      e.edges = b = b.slice();
      for (v of se) if (!fn.call(b, v)) {
        var u, h;
        b.push(v), _ && ((h = (u = v).reactions) !== null && h !== void 0 ? h : u.reactions = []).push(e);
      }
    }
  } else if (!m && b === s) {
    if (b !== null) for (p = $e; p < b.length; p++) hr(e, b[p]);
    if (_ && se !== null) {
      var g, x;
      for (v of se) ((x = (g = v).reactions) !== null && x !== void 0 ? x : g.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var k, C = new Set(o);
    if (m) for (var R = ge; R !== null; R = R.next) {
      var O, I;
      for (v of (O = (I = R.records) === null || I === void 0 || (I = I.get(e)) === null || I === void 0 ? void 0 : I.deps) !== null && O !== void 0 ? O : []) C.add(v);
    }
    var Q = m ? Array.from(C) : o;
    for (v of (k = b) !== null && k !== void 0 ? k : []) C.delete(v) || hr(e, v);
    if (_) {
      var oe, U;
      for (v of C) ((U = (oe = v).reactions) !== null && U !== void 0 ? U : oe.reactions = []).push(e);
    }
    e.edges = Q;
  }
  if (l) {
    var Z, J = X;
    ((Z = J.records) !== null && Z !== void 0 ? Z : J.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: f,
      v: r,
      e: i,
      wv: au(e, J, r, i),
      ac: he
    } : {
      deps: o,
      dv: f,
      ac: he
    });
  } else if (e.deps = o, e.dv = f, Je && (e.ac || he) && Ba(e), (t & 2) !== 0) {
    var pe;
    Wa(e, r, i), X == null || (pe = X.records) === null || pe === void 0 || pe.delete(e);
  }
}
function Da(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var r, i = Je ? e.ac : null, l = i !== null && $ !== null && $.is_fork && !i.signal.aborted, a = ge; a !== null; a = a.next) {
      var s;
      if (a !== X && !(!((s = a.records) === null || s === void 0) && s.has(e)) && (i === null || l || Ji($, a))) {
        var o, c, f;
        (o = r) !== null && o !== void 0 || (r = {
          deps: e.deps,
          dv: n.slice(),
          v: e.v,
          wv: e.wv,
          e: (t & 8388608) !== 0
        }), ((f = (c = a).records) !== null && f !== void 0 ? f : c.records = /* @__PURE__ */ new Map()).set(e, r);
      }
    }
    l && r !== void 0 && (r.ac = i, e.ac = null);
  }
}
function lu(e) {
  var t;
  if (E === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, r = le.get(e);
    return r !== void 0 ? r.wv : (n = vt == null ? void 0 : vt.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = E.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function au(e, t, n, r) {
  if (!r) {
    var i = t.get_record(e);
    if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return Di(!0);
}
function Ga(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | Gt : r.f & ~Gt) & ~Ft, Ln(r);
  }
  Je && Mt(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function Ja(e) {
  for (var t = ge; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function su(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || Ja(e))) {
    for (var r of t) (n === null || !fn.call(n, r)) && hr(e, r);
    e.edges = n;
  }
}
function Ka(e, t) {
  var n, r = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  fn.call(r, t) || r.push(t);
}
function hr(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = Ts.call(n, e);
    if (r !== -1) {
      var i = n.length - 1;
      i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (se === null || !fn.call(se, t))) {
    var l = t;
    if ((l.f & 512) !== 0 && (l.f ^= 512, le == null || le.delete(l)), l.v !== de && Ln(l), Je && Ki(l)) {
      var a;
      Er(), me(l, tt), l.dv = null;
      for (var s = ge; s !== null; s = s.next) (a = s.records) === null || a === void 0 || a.delete(l);
      le == null || le.delete(l);
    }
    so(l), Hi(l);
  }
}
function Hi(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++) hr(e, t[n]);
}
function cn(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    me(e, et);
    var n = D;
    D = e;
    var r = re ? pt(e.r) : null;
    if (0)
      var i, l, a;
    try {
      (t & 16777232) !== 0 ? Vo(e) : ji(e), Aa(e);
      var s = ja(e);
      if (e.teardown = typeof s == "function" ? s : null, e.wv = In, 0)
        for (var o of e.edges) ;
    } finally {
      D = n, re && _t(r);
    }
  }
}
async function ou() {
  if (V) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), Ni();
}
function w(e) {
  var t = e.f, n = (t & 2) !== 0, r = !1;
  Wr == null || Wr.add(e);
  var i = null;
  if (j !== null && !Be && !(D !== null && (D.f & 16384) !== 0) && (De === null || !De.has(e))) {
    r = n && (e.f & 512) === 0 && (j.f & 512) !== 0;
    var l = j.deps;
    if ((j.f & 2097152) !== 0)
      e.rv < Lt && (e.rv = Lt, se === null && l !== null && l[$e] === e ? $e++ : se === null ? se = [e] : se.push(e));
    else {
      i = j;
      var a = j.edges;
      (a === null || !fn.call(a, e)) && (j.edges = a === null ? [e] : [...a, e]), Ka(e, j);
    }
  }
  if (0) {
    if (!Be && X === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var s;
    if (tracing_mode_flag && !Be && tracing_expressions !== null && j !== null && tracing_expressions.reaction === j && !e.trace) {
      if (s)
        var o, c;
    }
  }
  if (at) {
    var f = Fa(e);
    if (f !== void 0) {
      if (f.e) throw f.v;
      return f.v;
    }
  }
  var p;
  if (n) {
    var v = e, m = (v.f & Ti) === 0;
    if (r && (v.f |= 512), (t & 512) === 0 && !m && Ze === 0) {
      Ze = 1;
      try {
        E === null ? An(v) : p = rr(v);
      } finally {
        Zo();
      }
    } else E === null ? An(v) : p = rr(v);
    if (p !== void 0 && (v.f & 512) === 0 && j !== null && !Be && (j.f & 2097152) !== 0) {
      var _, b = ((_ = vt) !== null && _ !== void 0 ? _ : vt = /* @__PURE__ */ new Map()).get(v);
      vt.set(v, b === void 0 || b === p.wv ? p.wv : -1);
    }
    r && !m && (oa(v), Ha(v));
  } else E !== null && (p = E.get(e));
  if (i !== null && uu(i, e, p === void 0 ? e.wv : p.wv), p !== void 0 && p !== e) {
    if (p.e) throw p.v;
    return p.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function uu(e, t, n) {
  var r = za(e), i = r.deps;
  r.dv !== null && (i === null || !fn.call(i, t)) && (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
}
function Ha(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Ka(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (oa(t), Ha(t));
}
function Fa(e) {
  var t, n, r, i = e.wv > $r || W == null ? void 0 : W.reverted_values.get(e);
  if ((e.f & 2) === 0) return i;
  var l = e, a = (W != null ? W : xr()).derived_cache, s = a.get(l);
  if (s !== void 0) return s;
  var o = i != null ? i : E == null ? void 0 : E.get(l), c = o === void 0 ? (l.f & Ft) !== 0 : o.assigned, f = o === void 0 && !c ? l.dv : null, p = (t = l.deps) !== null && t !== void 0 ? t : [], v = c || f !== null, m = (n = f == null ? void 0 : f.length) !== null && n !== void 0 ? n : p.length;
  (r = o) !== null && r !== void 0 || (o = {
    v: l.v,
    wv: l.wv,
    e: (l.f & 8388608) !== 0,
    assigned: (l.f & 67108864) !== 0
  });
  for (var _ = 0; v && _ < m; _++) {
    var b = Va(p[_]);
    v = f === null ? b <= o.wv : b === f[_];
  }
  return v ? s = o : (kr(l), s = Oa, o.wv < s.wv && !o.e && !s.e && l.equals.call(o, s.v) && (s.wv = o.wv)), a.set(l, s), s;
}
function Va(e) {
  var t, n;
  return ((t = (n = Fa(e)) !== null && n !== void 0 ? n : E == null ? void 0 : E.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Ar(e) {
  var t = Be;
  try {
    return Be = !0, e();
  } finally {
    Be = t;
  }
}
var cu = [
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
], Hc = [
  ...cu,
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
], fu = ["touchstart", "touchmove"];
function du(e) {
  return fu.includes(e);
}
var vu = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], Fc = [
  ...vu,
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
], an = /* @__PURE__ */ Symbol("events"), er = /* @__PURE__ */ Symbol("propagation stopped at"), Ua = /* @__PURE__ */ new Set(), di = /* @__PURE__ */ new Set();
function hu(e, t, n, r = {}) {
  var i = y != null;
  function l(...a) {
    if (i) return fr(() => n == null ? void 0 : n.apply(this, a));
    var s = a[0];
    if (r.capture || vi.call(t, s), r.capture || s[er] !== t) return fr(() => n == null ? void 0 : n.call(this, s));
  }
  return Ea(t, e, l, r), l;
}
function pu(e, t, n, r, i) {
  var l = {
    capture: r,
    passive: i
  }, a = hu(e, t, n, l);
  y == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && qi(() => {
    qo(t, e, a, l);
  });
}
function z(e, t, n) {
  var r;
  ((r = t[an]) !== null && r !== void 0 ? r : t[an] = {})[e] = n;
}
function hn(e) {
  for (var t = 0; t < e.length; t++) Ua.add(e[t]);
  for (var n of di) n(e);
}
var Jn = /* @__PURE__ */ new Map();
function _u(e) {
  var t = /* @__PURE__ */ new Set(), n = (r) => {
    for (var i = 0; i < r.length; i++) {
      var l = r[i];
      if (!t.has(l)) {
        t.add(l);
        var a = du(l);
        for (const c of [e, document]) {
          var s = Jn.get(c);
          s === void 0 && (s = /* @__PURE__ */ new Map(), Jn.set(c, s));
          var o = s.get(l);
          o === void 0 ? (c.addEventListener(l, vi, { passive: a }), s.set(l, 1)) : s.set(l, o + 1);
        }
      }
    }
  };
  return n(gr(Ua)), di.add(n), () => {
    for (var r of t) for (const a of [e, document]) {
      var i = Jn.get(a), l = i.get(r);
      --l == 0 ? (a.removeEventListener(r, vi), i.delete(r), i.size === 0 && Jn.delete(a)) : i.set(r, l);
    }
    di.delete(n);
  };
}
var Dr = null, Gr = !1;
function vi(e) {
  var t, n = this, r = e.cancelBubble;
  if (!(r && e[er] === n)) {
    r || delete e[er];
    var i = n.ownerDocument, l = e.type, a = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], s = a[0] || e.target;
    Dr = e, Gr || (Gr = !0, setTimeout(() => {
      Gr = !1, Dr = null;
    }));
    var o = 0, c = Dr === e && e[an];
    if (c) {
      var f = a.indexOf(c);
      if (f !== -1 && (n === document || n === window)) {
        e[an] = n;
        return;
      }
      var p = a.indexOf(n);
      if (p === -1) return;
      f <= p && (o = f);
    }
    if (s = a[o] || e.target, s !== n) {
      mr(e, "currentTarget", {
        configurable: !0,
        get() {
          return s || i;
        }
      });
      var v = j, m = D;
      Oe(null), nt(null);
      try {
        for (var _, b = []; s !== null && s !== n; ) {
          try {
            var u, h = (u = s[an]) === null || u === void 0 ? void 0 : u[l];
            h != null && (!s.disabled || e.target === s) && h.call(s, e);
          } catch (g) {
            _ ? b.push(g) : _ = g;
          }
          if (e.cancelBubble) {
            r || (e[er] = n);
            break;
          }
          o++, s = o < a.length ? a[o] : null;
        }
        if (_) {
          for (let g of b) queueMicrotask(() => {
            throw g;
          });
          throw _;
        }
      } finally {
        s = null, e[an] = n, delete e.currentTarget, Oe(v), nt(m);
      }
    }
  }
}
var Zt, Jr = ((Zt = globalThis) === null || Zt === void 0 || (Zt = Zt.window) === null || Zt === void 0 ? void 0 : Zt.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function gu(e) {
  var t;
  return (t = Jr == null ? void 0 : Jr.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function mu(e) {
  var t = ya("template");
  return Lo(t, gu(e.replaceAll("<!>", "<!---->"))), t.content;
}
function on(e, t) {
  var n = D;
  n.nodes === null && (n.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function fe(e, t) {
  var n = (t & 1) !== 0, r, i = !e.startsWith("<!>");
  return () => {
    if (q)
      return on(F, null), F;
    r === void 0 && (r = mu(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ ht(r)));
    var l = zo(r, !0);
    return n ? on(/* @__PURE__ */ ht(l), xa(l)) : on(l, l), l;
  };
}
function Ya() {
  if (q)
    return on(F, null), F;
  var e = Ht(), t = Ao(""), n = Kt();
  return Ge(e, t), Ge(e, n), on(t, n), e;
}
function ee(e, t) {
  if (q) {
    var n = D;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = F), yr();
    return;
  }
  e !== null && Vt(e, t);
}
var wu = wr | dn, Xa = !1, Xe = /* @__PURE__ */ new WeakMap(), hi = /* @__PURE__ */ new WeakMap(), ft = /* @__PURE__ */ new WeakMap(), Rn = /* @__PURE__ */ new WeakMap(), _e = /* @__PURE__ */ new WeakMap(), je = /* @__PURE__ */ new WeakMap(), qe = /* @__PURE__ */ new WeakMap(), We = /* @__PURE__ */ new WeakMap(), sn = /* @__PURE__ */ new WeakMap(), Kn = /* @__PURE__ */ new WeakMap(), Hn = /* @__PURE__ */ new WeakMap(), ue = /* @__PURE__ */ new WeakSet(), bu = class {
  constructor(e, t, n, r) {
    var i, l;
    Ci(this, ue), G(this, "parent", void 0), G(this, "is_pending", !1), G(this, "transform_error", void 0), B(this, Xe, void 0), B(this, hi, q ? F : null), B(this, ft, void 0), B(this, Rn, void 0), B(this, _e, void 0), B(this, je, null), B(this, qe, null), B(this, We, null), B(this, sn, null), G(this, "local_pending_count", 0), B(this, Kn, !1), B(this, Hn, []), G(this, "effect_pending", null), G(this, "effect_pending_subscriber", null), H(Xe, this, e), H(ft, this, t), H(Rn, this, (a) => {
      var s = D;
      s.b = this, s.f |= 128, n(a);
    }), this.parent = D.b, this.transform_error = (i = r != null ? r : (l = this.parent) === null || l === void 0 ? void 0 : l.transform_error) !== null && i !== void 0 ? i : ((a) => a), H(_e, this, Tr(() => {
      if (q) {
        const a = Ei(d(hi, this));
        yr();
        const s = V && a === "[!";
        if (a.startsWith("[?")) {
          const o = JSON.parse(a.slice(2));
          S(ue, this, ku).call(this, o);
        } else s ? S(ue, this, xu).call(this) : S(ue, this, yu).call(this);
      } else S(ue, this, Za).call(this);
      if (V && t.pending) return () => {
        Jt.delete(this);
      };
    }, wu)), q && H(Xe, this, F);
  }
  defer_effect(e) {
    d(Hn, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(d(je, this));
  }
  reveal() {
    if (this.is_pending = !1, V && Jt.delete(this), d(qe, this) && vn(d(qe, this), () => {
      H(qe, this, null);
    }), d(sn, this)) {
      var e = re ? pt(d(_e, this).r) : null;
      try {
        Vt(d(Xe, this), d(sn, this)), H(sn, this, null);
      } finally {
        re && _t(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of d(Hn, this))
      me(t, tt), e.push(t);
    d(Hn, this).length = 0;
  }
  update_effect_pending(e) {
    V && (this.local_pending_count += e, !(!this.effect_pending || d(Kn, this)) && (H(Kn, this, !0), Et(() => {
      H(Kn, this, !1), this.effect_pending && or(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === $t || !Xa || !d(ft, this).onerror && !d(ft, this).failed) throw e;
    V && ($ != null && $.is_fork) ? (d(je, this) && $.skip_effect(d(je, this)), d(qe, this) && $.skip_effect(d(qe, this)), d(We, this) && $.skip_effect(d(We, this)), $.oncommit(() => {
      S(ue, this, Wt).call(this) || S(ue, this, xl).call(this, e);
    })) : S(ue, this, xl).call(this, e);
  }
};
function yu() {
  var e = q;
  try {
    H(je, this, Ee(() => d(Rn, this).call(this, d(Xe, this))));
  } catch (t) {
    e && Ne(!0), this.error(t);
  }
}
function ku(e) {
  const t = d(ft, this).failed, { reset: n, invoke_onerror: r } = S(ue, this, Qa).call(this, e);
  Et(r), t && H(We, this, Ee(() => {
    t(d(Xe, this), () => e, () => n);
  }));
}
function Qa(e) {
  var t = !1, n = !1;
  const r = () => {
    if (!S(ue, this, Wt).call(this)) {
      if (t) {
        Ws();
        return;
      }
      t = !0, n && Xs(), d(We, this) !== null && vn(d(We, this), () => {
        H(We, this, null);
      }), S(ue, this, Fi).call(this, () => {
        S(ue, this, Za).call(this);
      });
    }
  };
  return {
    reset: r,
    invoke_onerror: () => {
      if (!S(ue, this, Wt).call(this))
        try {
          var l, a;
          n = !0, (l = (a = d(ft, this)).onerror) === null || l === void 0 || l.call(a, e, r), n = !1;
        } catch (s) {
          Qe(s, d(_e, this) && d(_e, this).parent);
        }
    }
  };
}
function Wt() {
  return (d(_e, this).f & (Yl | ni)) !== 0;
}
function xu() {
  const e = d(ft, this).pending;
  !V || !e || (this.is_pending = !0, H(qe, this, Ee(() => e(d(Xe, this)))), Et(() => {
    if (!S(ue, this, Wt).call(this)) {
      var t = re ? pt(d(_e, this).r) : null, n = H(sn, this, Ht()), r = Kt();
      Ge(n, r);
      try {
        H(je, this, S(ue, this, Fi).call(this, () => Ee(() => d(Rn, this).call(this, r))));
        var i = gt.ensure();
        !V || this.is_ready(i) ? this.reveal() : Jt.add(this);
      } catch (l) {
        try {
          this.error(l);
        } catch (a) {
          Qe(a, d(_e, this).parent);
        }
      } finally {
        re && _t(t);
      }
    }
  }));
}
function Za() {
  try {
    this.local_pending_count = 0, H(je, this, Ee(() => {
      d(Rn, this).call(this, d(Xe, this));
    }));
    const n = V ? d(ft, this).pending : void 0;
    var e = gt.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = H(sn, this, Ht());
      Wi(d(je, this), t), H(qe, this, Ee(() => n(d(Xe, this)))), Jt.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function Fi(e) {
  var t = D, n = j, r = ce;
  nt(d(_e, this)), Oe(d(_e, this)), un(d(_e, this).ctx);
  var i = re ? pt(d(_e, this).r) : null;
  try {
    return gt.ensure(), e();
  } finally {
    nt(t), Oe(n), un(r), re && _t(i);
  }
}
function xl(e) {
  if (!Xa) return;
  V && this.is_pending && (this.is_pending = !1, Jt.delete(this)), d(je, this) && (ye(d(je, this)), H(je, this, null)), d(qe, this) && (ye(d(qe, this)), H(qe, this, null)), d(We, this) && (ye(d(We, this)), H(We, this, null)), q && (Se(d(hi, this)), Ie(), Se(tr()));
  let t = d(ft, this).failed;
  const n = (r) => {
    if (S(ue, this, Wt).call(this)) return;
    const { reset: i, invoke_onerror: l } = S(ue, this, Qa).call(this, r);
    l(), t && !S(ue, this, Wt).call(this) && H(We, this, S(ue, this, Fi).call(this, () => {
      try {
        return Ee(() => {
          var a = D;
          a.b = this, a.f |= 128, t(d(Xe, this), () => r, () => i);
        });
      } catch (a) {
        return Qe(a, d(_e, this).parent), null;
      }
    }));
  };
  Et(() => {
    if (!S(ue, this, Wt).call(this)) {
      var r;
      try {
        r = this.transform_error(e);
      } catch (i) {
        Qe(i, d(_e, this) && d(_e, this).parent);
        return;
      }
      r !== null && typeof r == "object" && typeof r.then == "function" ? r.then(n, (i) => Qe(i, d(_e, this) && d(_e, this).parent)) : n(r);
    }
  });
}
var Sl = !0;
function Le(e, t) {
  var n, r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== ((n = e[Vn]) !== null && n !== void 0 ? n : e[Vn] = Ut(e)) && (e[Vn] = r, Io(e, `${r}`));
}
function Yt(e, t) {
  return es(e, t);
}
function Su(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const r = t.target, i = q, l = F;
  try {
    for (var a = /* @__PURE__ */ ht(r); a && (it(a) !== 8 || Ut(a) !== "["); ) a = /* @__PURE__ */ rt(a);
    if (!a) throw $t;
    Ne(!0), Se(a);
    const s = es(e, {
      ...t,
      anchor: a
    });
    return V && $ !== null && $.commit_writes(), Ne(!1), s;
  } catch (s) {
    if (s instanceof Error && s.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw s;
    return s !== $t && console.warn("Failed to hydrate: ", s), t.recover === !1 && Fs(), Oi(r), Ne(!1), Yt(e, t);
  } finally {
    Ne(i), Se(l);
  }
}
function es(e, t) {
  if (re && t.renderer) {
    var n = pt(t.renderer);
    try {
      return Tl(e, t);
    } finally {
      _t(n);
    }
  }
  return Tl(e, t);
}
function Tl(e, { target: t, anchor: n, props: r = {}, events: i, context: l, intro: a = !0, transformError: s, renderer: o }) {
  var c = void 0, f = Ko(() => {
    var p = n != null ? n : Ge(t, Kt());
    new bu(p, { pending: () => {
    } }, (m) => {
      zn({});
      var _ = ce;
      if (l && (_.c = l), i && (r.$$events = i), q && on(m, null), Sl = a, c = e(m, r) || Ai(), Sl = !0, q && (D.nodes.end = F, F === null || it(F) !== 8 || Ut(F) !== "]"))
        throw br(), $t;
      qn();
    }, s);
    var v = o ? null : _u(t);
    return () => {
      if (v == null || v(), p !== n) {
        var m = Sa(p);
        m && No(m, p);
      }
    };
  });
  return pi.set(c, f), c;
}
var pi = /* @__PURE__ */ new WeakMap();
function Tu(e, t) {
  const n = pi.get(e);
  return n ? (pi.delete(e), n(t)) : Promise.resolve();
}
var bt = /* @__PURE__ */ new WeakMap(), yt = /* @__PURE__ */ new WeakMap(), st = /* @__PURE__ */ new WeakMap(), yn = /* @__PURE__ */ new WeakMap(), Kr = /* @__PURE__ */ new WeakMap(), Hr = /* @__PURE__ */ new WeakMap(), Fr = /* @__PURE__ */ new WeakMap(), Vr = /* @__PURE__ */ new WeakMap(), $u = class {
  constructor(e, t = !0) {
    G(this, "anchor", void 0), B(this, bt, /* @__PURE__ */ new Map()), B(this, yt, /* @__PURE__ */ new Map()), B(this, st, /* @__PURE__ */ new Map()), B(this, yn, /* @__PURE__ */ new Set()), B(this, Kr, !0), B(this, Hr, null), B(this, Fr, (n) => {
      if (d(bt, this).has(n)) {
        var r = re ? pt(d(Hr, this)) : null;
        try {
          var i = d(bt, this).get(n), l = d(yt, this).get(i);
          if (l)
            cr(l), d(yn, this).delete(i);
          else {
            var a = d(st, this).get(i);
            a && (cr(a.effect), d(yt, this).set(i, a.effect), d(st, this).delete(i), zi(xa(a.fragment)), Vt(this.anchor, a.fragment), l = a.effect, l.f &= ~qt);
          }
          d(Vr, this).call(this, n);
          for (const [s, o] of d(yt, this)) {
            if (s === i || d(yn, this).has(s)) continue;
            const c = () => {
              if (Array.from(d(bt, this).values()).includes(s)) {
                var f = Ht();
                Wi(o, f), Ge(f, Kt()), d(st, this).set(s, {
                  effect: o,
                  fragment: f
                });
              } else ye(o);
              d(yn, this).delete(s), d(yt, this).delete(s);
            };
            d(Kr, this) || !l ? (d(yn, this).add(s), vn(o, c, !1)) : c();
          }
        } finally {
          re && _t(r);
        }
      }
    }), B(this, Vr, (n) => {
      for (const i of d(bt, this).keys()) (i === n || !i.linked) && d(bt, this).delete(i);
      const r = Array.from(d(bt, this).values());
      for (const [i, l] of d(st, this)) r.includes(i) || (ye(l.effect), d(st, this).delete(i));
    }), this.anchor = e, H(Kr, this, t), H(Hr, this, y);
  }
  ensure(e, t) {
    var n = $, r = ba();
    if (t && !d(yt, this).has(e) && !d(st, this).has(e))
      if (r) {
        var i = Ht(), l = Kt();
        Ge(i, l);
        var a = Ee(() => t(l));
        a.f |= qt, n.unskip_new_effect(a), d(st, this).set(e, {
          effect: a,
          fragment: i
        });
      } else d(yt, this).set(e, Ee(() => t(this.anchor)));
    if (d(bt, this).set(n, e), r) {
      for (const [s, o] of d(yt, this)) s === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [s, o] of d(st, this)) s === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(d(Fr, this)), n.ondiscard(d(Vr, this));
    } else
      q && (this.anchor = F), d(Fr, this).call(this, n);
  }
};
function Ye(e, t, n = !1) {
  var r;
  q && (r = F, yr());
  var i = new $u(e), l = n ? wr : 0;
  function a(s, o) {
    if (q) {
      var c = Ei(r);
      if (s !== parseInt(c.substring(1))) {
        var f = tr();
        Se(f), i.anchor = f, Ne(!1), i.ensure(s, o), Ne(!0);
        return;
      }
    }
    i.ensure(s, o);
  }
  Tr(() => {
    var s = !1;
    t((o, c = 0) => {
      s = !0, a(c, o);
    }), s || a(-1, null);
  }, l);
}
var $l = [...` 	
\r\f \v\uFEFF`];
function Eu(e, t, n) {
  var r = e == null ? "" : "" + e;
  if (t && (r = r ? r + " " + t : t), n) {
    for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
    else if (r.length)
      for (var l = i.length, a = 0; (a = r.indexOf(i, a)) >= 0; ) {
        var s = a + l;
        (a === 0 || $l.includes(r[a - 1])) && (s === r.length || $l.includes(r[s])) ? r = (a === 0 ? "" : r.substring(0, a)) + r.substring(s + 1) : a = s;
      }
  }
  return r === "" ? null : r;
}
function Mu(e, t) {
  return t;
}
function Au(e, t, n) {
  for (var r = [], i = t.length, l, a = 0; a < i; a++) {
    let p = t[a];
    vn(p, () => {
      if (l) {
        if (l.pending.delete(p), l.done.add(p), l.pending.size === 0) {
          var v = e.outrogroups;
          _i(e, gr(l.done)), v.delete(l), v.size === 0 && (e.outrogroups = null);
        }
      } else r.push(p);
    }, !1);
  }
  if (r.length === i) {
    var s = n !== null && e.pending.size === 0;
    if (s) {
      var o = n, c = Sa(o);
      Oi(c), Ge(c, o), e.items.clear();
    }
    _i(e, t, !s);
  } else {
    var f;
    l = {
      pending: new Set(t),
      done: new Set(r)
    };
    for (const p of r) l.pending.delete(p);
    ((f = e.outrogroups) !== null && f !== void 0 ? f : e.outrogroups = /* @__PURE__ */ new Set()).add(l);
  }
}
function ts(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const r of n) t.add(e.items.get(r).e);
  return t;
}
function _i(e, t, n = !0) {
  for (var r = e.pending.size > 0 ? ts(e) : void 0, i = 0; i < t.length; i++) {
    var l = t[i];
    if (r != null && r.has(l)) {
      l.f |= qt;
      const a = Ht();
      Wi(l, a), l !== e.effect.last && (ze(e, l.prev, l.next), ze(e, e.effect.last, l), ze(e, l, null));
    } else ye(t[i], n);
  }
}
function Cu(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var El = /* @__PURE__ */ new WeakMap(), Ml = {};
function Al() {
  var e = El.get(y != null ? y : Ml);
  if (e) return e;
  var t = Kt();
  if (y) {
    var n = Ht();
    Ge(n, t);
  }
  return El.set(y != null ? y : Ml, t), t;
}
function gi(e, t, n, r, i, l = null) {
  var a = e, s = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = y;
  if (o) {
    var f = e;
    a = q ? Se(/* @__PURE__ */ ht(f)) : Ge(f, Kt());
  }
  q && yr();
  var p = null, v = /* @__PURE__ */ sa(() => {
    var x = n();
    return Fl(x) ? x : x == null ? [] : gr(x);
  }), m = /* @__PURE__ */ new Map(), _ = !0;
  function b(x) {
    if ((g.effect.f & 16384) === 0) {
      var k = re ? pt(c) : null;
      try {
        g.pending.delete(x);
        var C = w(v);
        g.fallback = p, Pu(g, C, a, t, r), p !== null && (C.length === 0 ? (p.f & 33554432) === 0 ? cr(p) : (p.f ^= qt, Tn(p, null, a)) : vn(p, () => {
          p = null;
        }));
      } finally {
        re && _t(k);
      }
      h();
    }
  }
  function u(x) {
    g.pending.delete(x), (g.effect.f & 16384) === 0 && h();
  }
  function h() {
    for (var x, k = g.effect.last; k !== null; ) {
      var C = k.prev;
      if ((k.f & 32) !== 0 && k !== p) {
        var R;
        if ((k.f & 33554432) === 0) break;
        (R = x) !== null && R !== void 0 || (x = ts(g)), !x.has(k) && !Cu(g, k) && ye(k);
      }
      k = C;
    }
  }
  var g = {
    effect: Tr(() => {
      var x = w(v), k = x.length;
      let C = !1;
      q && Ei(a) === "[!" != (k === 0) && (a = tr(), Se(a), Ne(!1), C = !0);
      for (var R = /* @__PURE__ */ new Set(), O = $, I = ba(), Q = 0; Q < k; Q += 1) {
        q && it(F) === 8 && Ut(F) === "]" && (a = F, C = !0, Ne(!1));
        var oe = x[Q], U = r(oe, Q);
        if (0)
          var Z;
        var J = _ ? null : s.get(U);
        J ? (J.v && or(J.v, oe), J.i && or(J.i, Q), I && O.unskip_effect(J.e)) : (J = Nu(s, _ ? a : Al(), oe, U, Q, i, t, n), _ || (J.e.f |= qt, I && O.unskip_new_effect(J.e)), s.set(U, J)), R.add(U);
      }
      if (k === 0 && l && !p && (_ ? p = Ee(() => l(a)) : (p = Ee(() => l(Al())), p.f |= qt, I && O.unskip_new_effect(p))), I && p !== null && (k === 0 ? O.unskip_effect(p) : O.skip_effect(p)), k > R.size && Ds("", "", ""), q && k > 0 && Se(tr()), !_)
        if (m.set(O, R), I) {
          for (const [pe, Ke] of s) R.has(pe) || O.skip_effect(Ke.e);
          O.oncommit(b), O.ondiscard(u);
        } else b(O);
      C && Ne(!0), w(v);
    }),
    flags: t,
    items: s,
    pending: m,
    outrogroups: null,
    fallback: p
  };
  _ = !1, q && (a = F);
}
function kn(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function Pu(e, t, n, r, i) {
  var l = (r & 8) !== 0, a = t.length, s = e.items, o = kn(e.effect.first), c, f = null, p, v = [], m = [], _, b, u, h;
  if (l) {
    for (h = 0; h < a; h += 1)
      if (_ = t[h], b = i(_, h), u = s.get(b).e, (u.f & 33554432) === 0) {
        var g, x;
        (g = u.nodes) === null || g === void 0 || (g = g.a) === null || g === void 0 || g.measure(), ((x = p) !== null && x !== void 0 ? x : p = /* @__PURE__ */ new Set()).add(u);
      }
  }
  for (h = 0; h < a; h += 1) {
    if (_ = t[h], b = i(_, h), u = s.get(b).e, e.outrogroups !== null) for (const we of e.outrogroups)
      we.pending.delete(u), we.done.delete(u);
    if ((u.f & 8192) !== 0 && (cr(u), l)) {
      var k, C;
      (k = u.nodes) === null || k === void 0 || (k = k.a) === null || k === void 0 || k.unfix(), ((C = p) !== null && C !== void 0 ? C : p = /* @__PURE__ */ new Set()).delete(u);
    }
    if ((u.f & 33554432) !== 0)
      if (u.f ^= qt, u === o) Tn(u, null, n);
      else {
        var R = f ? f.next : o;
        u === e.effect.last && (e.effect.last = u.prev), u.prev && (u.prev.next = u.next), u.next && (u.next.prev = u.prev), ze(e, f, u), ze(e, u, R), Tn(u, R, n), f = u, v = [], m = [], o = kn(f.next);
        continue;
      }
    if (u !== o) {
      if (c !== void 0 && c.has(u)) {
        if (v.length < m.length) {
          var O = m[0], I;
          f = O.prev;
          var Q = v[0], oe = v[v.length - 1];
          for (I = 0; I < v.length; I += 1) Tn(v[I], O, n);
          for (I = 0; I < m.length; I += 1) c.delete(m[I]);
          ze(e, Q.prev, oe.next), ze(e, f, Q), ze(e, oe, O), o = O, f = oe, h -= 1, v = [], m = [];
        } else
          c.delete(u), Tn(u, o, n), ze(e, u.prev, u.next), ze(e, u, f === null ? e.effect.first : f.next), ze(e, f, u), f = u;
        continue;
      }
      for (v = [], m = []; o !== null && o !== u; ) {
        var U;
        ((U = c) !== null && U !== void 0 ? U : c = /* @__PURE__ */ new Set()).add(o), m.push(o), o = kn(o.next);
      }
      if (o === null) continue;
    }
    (u.f & 33554432) === 0 && v.push(u), f = u, o = kn(u.next);
  }
  if (e.outrogroups !== null) {
    for (const we of e.outrogroups) if (we.pending.size === 0) {
      var Z;
      _i(e, gr(we.done)), (Z = e.outrogroups) === null || Z === void 0 || Z.delete(we);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var J = [];
    if (c !== void 0)
      for (u of c) (u.f & 8192) === 0 && J.push(u);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && J.push(o), o = kn(o.next);
    var pe = J.length;
    if (pe > 0) {
      var Ke = (r & 4) !== 0 && a === 0 ? n : null;
      if (l) {
        var Re, mt;
        for (h = 0; h < pe; h += 1) {
          var pn, wt = (pn = J[h].nodes) === null || pn === void 0 ? void 0 : pn.a;
          wt == null || wt.measure(), wt == null || wt.capture_size();
        }
        for (h = 0; h < pe; h += 1) (Re = J[h].nodes) === null || Re === void 0 || (Re = Re.a) === null || Re === void 0 || Re.set_position();
        for (h = 0; h < pe; h += 1) (mt = J[h].nodes) === null || mt === void 0 || (mt = mt.a) === null || mt === void 0 || mt.set_transform();
      }
      Au(e, J, Ke);
    }
  }
  l && Et(() => {
    if (p !== void 0)
      for (u of p) {
        var we;
        (we = u.nodes) === null || we === void 0 || (we = we.a) === null || we === void 0 || we.apply();
      }
  });
}
function Nu(e, t, n, r, i, l, a, s) {
  var o = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ Ii(n, !1, !1) : Nn(n) : null, c = (a & 2) !== 0 ? Nn(i) : null;
  return {
    v: o,
    i: c,
    e: Ee(() => (l(t, o != null ? o : n, c != null ? c : i, s), () => {
      e.delete(r);
    }))
  };
}
function Tn(e, t, n) {
  if (e.nodes)
    for (var r = e.nodes.start, i = e.nodes.end, l = t && (t.f & 33554432) === 0 ? t.nodes.start : n; r !== null; ) {
      var a = /* @__PURE__ */ rt(r);
      if (Vt(l, r), r === i) return;
      r = a;
    }
}
function ze(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function Ot(e, t, n, r, i, l) {
  var a = e[ii];
  if (q || a !== n || a === void 0 || re && y !== null) {
    var s = Eu(n, r, l);
    (!q || s !== Sr(e, "class")) && (s == null ? $a(e, "class") : t ? e.className = s : ka(e, "class", s)), e[ii] = n;
  } else if (l && i !== l) for (var o in l) {
    var c = !!l[o];
    (i == null || c !== !!i[o]) && Bo(e, o, c);
  }
  return l;
}
var Iu = /* @__PURE__ */ Symbol("is custom element"), Ou = /* @__PURE__ */ Symbol("is html"), Ru = zs ? "link" : "LINK";
function pr(e) {
  if (q) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, gl(e, "value")) {
          var r = e.value;
          Dt(e, "value", null), e.value = r;
        }
        if (gl(e, "checked")) {
          var i = e.checked;
          Dt(e, "checked", null), e.checked = i;
        }
      }
    };
    e[$n] = n, Et(n), Ia();
  }
}
function Cl(e, t) {
  var n = Vi(e);
  n.value === (n.value = t != null ? t : void 0) || y == null && typeof t == "string" && e.value === t || Oo(e, t);
}
function Lu(e, t) {
  var n = Vi(e);
  n.checked !== (n.checked = t != null ? t : void 0) && Ro(e, t);
}
function Dt(e, t, n, r) {
  var i = Vi(e);
  if (q && (i[t] = Sr(e, t), t === "src" || t === "srcset" || t === "href" && Li(e) === Ru)) {
    r || Bu(e, t, n != null ? n : "");
    return;
  }
  var l = i[t];
  l !== (i[t] = n) && (n == null ? $a(e, t) : typeof n != "string" && qu(e).has(t) ? e[t] = n : q && (typeof n == "number" || typeof n == "boolean") && l === String(n) || ka(e, t, n));
}
function Vi(e) {
  var t;
  return (t = e[ri]) !== null && t !== void 0 ? t : e[ri] = {
    [Iu]: Li(e).includes("-"),
    [Ou]: y == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var Pl = /* @__PURE__ */ new Map(), zu = /* @__PURE__ */ new Set();
function qu(e) {
  if (y) return zu;
  var t = Sr(e, "is"), n = t || Li(e), r = Pl.get(n);
  if (r) return r;
  r = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && Pl.set(n, r);
  for (var i, l = e, a = Element.prototype; a !== l; ) {
    i = $s(l);
    for (var s in i) i[s].set && s !== "innerHTML" && s !== "textContent" && s !== "innerText" && r.add(s);
    l = Vl(l);
  }
  return r;
}
function Bu(e, t, n) {
  var r;
}
function mi(e, t) {
  return e === t || y != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function Nl(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function ju(e, t) {
  if (y != null) return !0;
  var n = Nl(e.srcset), r = Nl(t);
  return r.length === n.length && r.every(([i, l], a) => l === n[a][1] && (mi(n[a][0], i) || mi(i, n[a][0])));
}
function ns(e, t, n = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Xo(e, "input", async (i) => {
    var l = i ? e.defaultValue : e.value;
    if (l = Ur(e) ? Yr(l) : l, n(l), $ !== null && r.add($), await ou(), l !== (l = t())) {
      var a, s = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (a = l) !== null && a !== void 0 ? a : "", o !== null) {
        var f = e.value.length;
        s === o && o === c && f > c ? (e.selectionStart = f, e.selectionEnd = f) : (e.selectionStart = s, e.selectionEnd = Math.min(o, f));
      }
    }
  }), (q && e.defaultValue !== e.value || Ar(t) == null && e.value) && (n(Ur(e) ? Yr(e.value) : e.value), $ !== null && r.add($)), Bi(() => {
    var i = t();
    e === document.activeElement && r.has(X) || Ur(e) && i === Yr(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i != null ? i : "");
  });
}
function Ur(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Yr(e) {
  return e === "" ? null : +e;
}
var rs, nn = /* @__PURE__ */ new WeakMap(), _r = /* @__PURE__ */ new WeakMap(), Xr = /* @__PURE__ */ new WeakMap(), Il = /* @__PURE__ */ new WeakSet(), is = class {
  constructor(e) {
    Ci(this, Il), B(this, nn, /* @__PURE__ */ new WeakMap()), B(this, _r, void 0), B(this, Xr, void 0), H(Xr, this, e);
  }
  observe(e, t) {
    var n = d(nn, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), d(nn, this).set(e, n), S(Il, this, Wu).call(this).observe(e, d(Xr, this)), () => {
      var r = d(nn, this).get(e);
      r.delete(t), r.size === 0 && (d(nn, this).delete(e), d(_r, this).unobserve(e));
    };
  }
};
rs = is;
function Wu() {
  var e;
  return (e = d(_r, this)) !== null && e !== void 0 ? e : H(_r, this, new ResizeObserver((t) => {
    for (var n of t) {
      rs.entries.set(n.target, n);
      for (var r of d(nn, this).get(n.target) || []) r(n);
    }
  }));
}
G(is, "entries", /* @__PURE__ */ new WeakMap());
function Qr(e, t) {
  return e === t || (e == null ? void 0 : e[Fn]) === t;
}
function Cr(e = Ai(), t, n, r) {
  var i = ce.r, l = D;
  return Ho(() => {
    var a, s;
    return Bi(() => {
      a = s, s = (r == null ? void 0 : r()) || [], Ar(() => {
        Qr(n(...s), e) || (t(e, ...s), a && Qr(n(...a), e) && t(null, ...a));
      });
    }), () => {
      let o = l;
      for (; o !== i && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const c = () => {
        s && Qr(n(...s), e) && t(null, ...s);
      }, f = o.teardown;
      o.teardown = () => {
        c(), f == null || f();
      };
    };
  }), e;
}
function ls(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), zt;
  const r = Ar(() => e.subscribe(t, n));
  return r.unsubscribe ? () => r.unsubscribe() : r;
}
var en = [];
function Du(e, t = zt) {
  let n = null;
  const r = /* @__PURE__ */ new Set();
  function i(s) {
    if (Zl(e, s) && (e = s, n)) {
      const o = !en.length;
      for (const c of r)
        c[1](), en.push(c, e);
      if (o) {
        for (let c = 0; c < en.length; c += 2) en[c][0](en[c + 1]);
        en.length = 0;
      }
    }
  }
  function l(s) {
    i(s(e));
  }
  function a(s, o = zt) {
    const c = [s, o];
    return r.add(c), r.size === 1 && (n = t(i, l) || zt), s(e), () => {
      r.delete(c), r.size === 0 && n && (n(), n = null);
    };
  }
  return {
    set: i,
    update: l,
    subscribe: a
  };
}
function Gu(e) {
  let t;
  return ls(e, (n) => t = n)(), t;
}
var wi = /* @__PURE__ */ Symbol("unmounted");
function Ju(e, t, n) {
  var r;
  const i = (r = n[t]) !== null && r !== void 0 ? r : n[t] = {
    store: null,
    source: /* @__PURE__ */ Ii(void 0),
    unsubscribe: zt
  };
  if (i.store !== e && !(wi in n))
    if (i.unsubscribe(), i.store = e != null ? e : null, e == null)
      i.source.v = void 0, i.unsubscribe = zt;
    else {
      var l = !0;
      i.unsubscribe = ls(e, (a) => {
        l ? i.source.v = a : L(i.source, a);
      }), l = !1;
    }
  return e && wi in n ? Gu(e) : w(i.source);
}
function Ku() {
  const e = {};
  function t() {
    qi(() => {
      for (var n in e) e[n].unsubscribe();
      mr(e, wi, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function Hu(e) {
  return new Fu(e);
}
var Pt = /* @__PURE__ */ new WeakMap(), Fe = /* @__PURE__ */ new WeakMap(), Fu = class {
  constructor(e) {
    var t, n;
    B(this, Pt, void 0), B(this, Fe, void 0);
    var r = /* @__PURE__ */ new Map(), i = (s, o) => {
      var c = /* @__PURE__ */ Ii(o, !1, !1);
      return r.set(s, c), c;
    };
    const l = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(s, o) {
        var c;
        return w((c = r.get(o)) !== null && c !== void 0 ? c : i(o, Reflect.get(s, o)));
      },
      has(s, o) {
        var c;
        return o === Os ? !0 : (w((c = r.get(o)) !== null && c !== void 0 ? c : i(o, Reflect.get(s, o))), Reflect.has(s, o));
      },
      set(s, o, c) {
        var f;
        return L((f = r.get(o)) !== null && f !== void 0 ? f : i(o, c), c), Reflect.set(s, o, c);
      }
    }), a = {
      target: e.target,
      anchor: e.anchor,
      props: l,
      context: e.context,
      intro: (t = e.intro) !== null && t !== void 0 ? t : !1,
      recover: e.recover,
      transformError: e.transformError
    };
    H(Fe, this, e.hydrate ? Su(e.component, a) : Yt(e.component, a)), !V && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && Ni(), H(Pt, this, l.$$events);
    for (const s of Object.keys(d(Fe, this)))
      s === "$set" || s === "$destroy" || s === "$on" || mr(this, s, {
        get() {
          return d(Fe, this)[s];
        },
        set(o) {
          d(Fe, this)[s] = o;
        },
        enumerable: !0
      });
    d(Fe, this).$set = (s) => {
      Object.assign(l, s);
    }, d(Fe, this).$destroy = () => {
      Tu(d(Fe, this));
    };
  }
  $set(e) {
    d(Fe, this).$set(e);
  }
  $on(e, t) {
    d(Pt, this)[e] = d(Pt, this)[e] || [];
    const n = (...r) => t.call(this, ...r);
    return d(Pt, this)[e].push(n), () => {
      d(Pt, this)[e] = d(Pt, this)[e].filter((r) => r !== n);
    };
  }
  $destroy() {
    d(Fe, this).$destroy();
  }
}, Vu;
typeof HTMLElement == "function" && (Vu = class extends HTMLElement {
  constructor(e, t, n) {
    super(), G(this, "$$ctor", void 0), G(this, "$$s", void 0), G(this, "$$c", void 0), G(this, "$$cn", !1), G(this, "$$d", {}), G(this, "$$r", !1), G(this, "$$p_d", {}), G(this, "$$l", {}), G(this, "$$l_u", /* @__PURE__ */ new Map()), G(this, "$$me", void 0), G(this, "$$shadowRoot", null), this.$$ctor = e, this.$$s = t, n && (this.$$shadowRoot = this.attachShadow(n));
  }
  addEventListener(e, t, n) {
    if (this.$$l[e] = this.$$l[e] || [], this.$$l[e].push(t), this.$$c) {
      const r = this.$$c.$on(e, t);
      this.$$l_u.set(t, r);
    }
    super.addEventListener(e, t, n);
  }
  removeEventListener(e, t, n) {
    if (super.removeEventListener(e, t, n), this.$$c) {
      const r = this.$$l_u.get(t);
      r && (r(), this.$$l_u.delete(t));
    }
  }
  async connectedCallback() {
    if (this.$$cn = !0, !this.$$c) {
      let e = function(r) {
        return (i) => {
          const l = ya("slot");
          r !== "default" && (l.name = r), ee(i, l);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = Uu(this);
      for (const r of this.$$s) r in n && (r === "default" && !this.$$d.children ? (this.$$d.children = e(r), t.default = !0) : t[r] = e(r));
      for (const r of this.attributes) {
        const i = this.$$g_p(r.name);
        i in this.$$d || (this.$$d[i] = Zr(i, r.value, this.$$p_d, "toProp"));
      }
      for (const r in this.$$p_d) !(r in this.$$d) && this[r] !== void 0 && (this.$$d[r] = this[r], delete this[r]);
      this.$$c = Hu({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = Jo(() => {
        Bi(() => {
          this.$$r = !0;
          for (const i of ll(this.$$c)) {
            var r;
            if (!(!((r = this.$$p_d[i]) === null || r === void 0) && r.reflect)) continue;
            this.$$d[i] = this.$$c[i];
            const l = Zr(i, this.$$d[i], this.$$p_d, "toAttribute");
            l == null ? this.removeAttribute(this.$$p_d[i].attribute || i) : this.setAttribute(this.$$p_d[i].attribute || i, l);
          }
          this.$$r = !1;
        });
      });
      for (const r in this.$$l) for (const i of this.$$l[r]) {
        const l = this.$$c.$on(r, i);
        this.$$l_u.set(i, l);
      }
      this.$$l = {};
    }
  }
  attributeChangedCallback(e, t, n) {
    var r;
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Zr(e, n, this.$$p_d, "toProp"), (r = this.$$c) === null || r === void 0 || r.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return ll(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Zr(e, t, n, r) {
  var i;
  const l = (i = n[e]) === null || i === void 0 ? void 0 : i.type;
  if (t = l === "Boolean" && typeof t != "boolean" ? t != null : t, !r || !n[e]) return t;
  if (r === "toAttribute") switch (l) {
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
  else switch (l) {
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
function Uu(e) {
  const t = {};
  return e.childNodes.forEach((n) => {
    t[n.slot || "default"] = !0;
  }), t;
}
Mo();
if (typeof window != "undefined") {
  var Ol, ei, Rl, ti;
  ((ei = (Ol = (ti = (Rl = globalThis).__svelte) !== null && ti !== void 0 ? ti : Rl.__svelte = {}).v) !== null && ei !== void 0 ? ei : Ol.v = /* @__PURE__ */ new Set()).add("5");
}
var Ll = (e) => {
  var t;
  return (t = document.querySelector(e)) === null || t === void 0 ? void 0 : t.click();
}, Yu = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, zl = [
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
    run: () => Yu("#toggle-search")
  },
  {
    id: "toggle-sqlite",
    title: "Bật/Tắt SQLite cho phiên",
    keywords: "sqlite sql db phiên",
    run: () => {
      var e, t, n, r;
      const i = !!(!((e = (t = window).useSqliteSessions) === null || e === void 0) && e.call(t));
      (n = (r = window).setUseSqliteSessions) === null || n === void 0 || n.call(r, !i);
    }
  },
  {
    id: "migrate-sqlite",
    title: "Migrate IndexedDB → SQLite",
    keywords: "migrate migration chuyển sqlite",
    run: () => Ll("#btn-migrate-sqlite")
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
    run: () => Ll("#tts-open-btn")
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
      var e, t, n, r;
      const i = window.JarvisAgentChat, l = !!(!(i == null || (e = i.isEnabled) === null || e === void 0) && e.call(i));
      i == null || (t = i.setEnabled) === null || t === void 0 || t.call(i, !l), (n = (r = window).showToast) === null || n === void 0 || n.call(r, l ? "🤖 Agent mode: TẮT" : "🤖 Agent mode: BẬT — mọi tin nhắn sẽ chạy qua agent loop.", "info");
    }
  }
];
function Xu(e) {
  const t = e.trim().toLowerCase();
  return t ? zl.filter((n) => {
    var r;
    return `${n.title} ${(r = n.keywords) !== null && r !== void 0 ? r : ""}`.toLowerCase().includes(t);
  }) : zl;
}
var Qu = /* @__PURE__ */ fe('<span class="cp-hint svelte-43etrz"> </span>'), Zu = /* @__PURE__ */ fe('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), ec = /* @__PURE__ */ fe('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), tc = /* @__PURE__ */ fe('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function nc(e, t) {
  zn(t, !0);
  let n = /* @__PURE__ */ ae(!1), r = /* @__PURE__ */ ae(""), i = /* @__PURE__ */ ae(0), l = /* @__PURE__ */ ae(void 0);
  const a = /* @__PURE__ */ Bt(() => Xu(w(r)));
  function s() {
    L(n, !0), L(r, ""), L(i, 0), queueMicrotask(() => {
      var _;
      return (_ = w(l)) === null || _ === void 0 ? void 0 : _.focus();
    });
  }
  function o() {
    L(n, !1);
  }
  function c(_) {
    const b = w(a)[_];
    if (b) {
      o();
      try {
        b.run();
      } catch (u) {
        console.warn("[CommandPalette] command failed:", u);
      }
    }
  }
  function f(_) {
    if ((_.ctrlKey || _.metaKey) && (_.key === "k" || _.key === "K")) {
      _.preventDefault(), w(n) ? o() : s();
      return;
    }
    w(n) && (_.key === "Escape" ? (_.preventDefault(), o()) : _.key === "ArrowDown" ? (_.preventDefault(), L(i, (w(i) + 1) % Math.max(w(a).length, 1))) : _.key === "ArrowUp" ? (_.preventDefault(), L(i, (w(i) - 1 + Math.max(w(a).length, 1)) % Math.max(w(a).length, 1))) : _.key === "Enter" && (_.preventDefault(), c(w(i))));
  }
  Tt(() => (window.addEventListener("keydown", f), () => window.removeEventListener("keydown", f)));
  var p = Ya(), v = jn(p), m = (_) => {
    var b = tc(), u = A(b), h = T(u, 2), g = A(h);
    pr(g), Cr(g, (k) => L(l, k), () => w(l));
    var x = T(g, 2);
    gi(x, 23, () => w(a), (k) => k.id, (k, C, R) => {
      var O = Zu(), I = A(O);
      let Q;
      var oe = A(I), U = St(oe, !0), Z = T(oe, 2), J = (pe) => {
        var Ke = Qu(), Re = St(Ke, !0);
        Ue(() => Le(Re, w(C).keywords)), ee(pe, Ke);
      };
      Ye(Z, (pe) => {
        w(C).keywords && pe(J);
      }), M(I), M(O), Ue(() => {
        Q = Ot(I, 1, "cp-item svelte-43etrz", null, Q, { active: w(R) === w(i) }), Dt(I, "aria-selected", w(R) === w(i)), Le(U, w(C).title);
      }), pu("mouseenter", I, () => L(i, w(R), !0)), z("click", I, () => c(w(R))), ee(k, O);
    }, (k) => {
      var C = ec();
      ee(k, C);
    }), M(x), Ie(2), M(h), M(b), z("click", u, o), z("input", g, () => L(i, 0)), ns(g, () => w(r), (k) => L(r, k)), ee(_, b);
  };
  Ye(v, (_) => {
    w(n) && _(m);
  }), ee(e, p), qn();
}
hn(["click", "input"]);
var Ui = Du([]), rc = 0;
function ql(e, t, n) {
  return new Promise((r) => {
    Ui.update((i) => [...i, {
      id: ++rc,
      type: e,
      message: t,
      defaultValue: n,
      resolve: r
    }]);
  });
}
function ic(e) {
  Ui.update((t) => {
    const [, ...n] = t, r = t[0];
    return r && r.resolve(e), n;
  });
}
var lc = /* @__PURE__ */ fe('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), ac = /* @__PURE__ */ fe('<div class="cm-overlay svelte-t7iaem" role="dialog" aria-modal="true"><button class="cm-backdrop svelte-t7iaem" aria-label="Đóng"></button> <div class="cm-box svelte-t7iaem" role="document" tabindex="-1"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div></div>');
function sc(e, t) {
  zn(t, !0);
  const n = () => Ju(Ui, "$confirmQueue", r), [r, i] = Ku();
  let l = /* @__PURE__ */ ae(""), a = /* @__PURE__ */ ae(void 0);
  const s = /* @__PURE__ */ Bt(() => {
    var u;
    return (u = n()[0]) !== null && u !== void 0 ? u : null;
  }), o = /* @__PURE__ */ Bt(() => {
    var u;
    return ((u = w(s)) === null || u === void 0 ? void 0 : u.type) === "prompt";
  });
  Tt(() => {
    if (w(s) && w(s).type === "prompt") {
      var u;
      L(l, (u = w(s).defaultValue) !== null && u !== void 0 ? u : "", !0), queueMicrotask(() => {
        var h, g;
        (h = w(a)) === null || h === void 0 || h.focus(), (g = w(a)) === null || g === void 0 || g.select();
      });
    }
  });
  function c(u) {
    ic(u), L(l, "");
  }
  function f() {
    w(s) && c(w(o) ? w(l) : !0);
  }
  function p() {
    w(s) && c(w(o) ? null : !1);
  }
  function v(u) {
    u.key === "Enter" ? (u.preventDefault(), f()) : u.key === "Escape" && (u.preventDefault(), p());
  }
  var m = Ya(), _ = jn(m), b = (u) => {
    var h = ac(), g = A(h), x = T(g, 2), k = A(x), C = St(k, !0), R = T(k, 2), O = (U) => {
      var Z = lc();
      pr(Z), Cr(Z, (J) => L(a, J), () => w(a)), ns(Z, () => w(l), (J) => L(l, J)), ee(U, Z);
    };
    Ye(R, (U) => {
      w(o) && U(O);
    });
    var I = T(R, 2), Q = A(I), oe = T(Q, 2);
    M(I), M(x), M(h), Ue(() => {
      Dt(h, "aria-label", w(s).message), Le(C, w(s).message);
    }), z("click", g, p), z("keydown", x, v), z("click", Q, p), z("click", oe, f), ee(u, h);
  };
  Ye(_, (u) => {
    w(s) && u(b);
  }), ee(e, m), qn(), i();
}
hn(["click", "keydown"]);
var oc = /* @__PURE__ */ fe("<!> <!> <!>", 1);
function uc(e) {
  var t = oc(), n = jn(t);
  var r = T(n, 2);
  nc(r, {});
  var i = T(r, 2);
  sc(i, {}), ee(e, t);
}
var Yi = "jarvis_agent_traces", Xi = [
  Yi,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var cc = 2592e6, fc = /* @__PURE__ */ new Set([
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
]), dc = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function rn(e) {
  let t = String(e == null ? "" : e);
  for (const n of dc)
    n.lastIndex = 0, t = t.replace(n, "[REDACTED]");
  return t;
}
function Qi() {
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
function vc(e) {
  return fc.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function bi(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return rn(e);
  if (Array.isArray(e)) return e.map((n) => bi(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [r, i] of Object.entries(e))
      vc(r) || (n[r] = bi(i, t + 1));
    return n;
  }
  return e;
}
function hc(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: rn(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = rn(String(e.tool))), e.result != null && (t.result = rn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = bi(e.args)), e.model != null && (t.model = rn(String(e.model))), e.sessionId != null && (t.sessionId = rn(String(e.sessionId))), t;
}
function pc(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function as(e, t = Date.now()) {
  const n = t - cc, r = e.filter(pc).map(hc).filter(Boolean).filter((i) => !Number.isFinite(i.ts) || i.ts >= n);
  return r.length <= 100 ? r : r.slice(r.length - 100);
}
function _c() {
  const e = Qi();
  if (!e) return [];
  for (const t of Xi) try {
    const n = e.getItem(t);
    if (n == null) continue;
    let r;
    try {
      r = JSON.parse(n);
    } catch (l) {
      continue;
    }
    if (!Array.isArray(r)) return [];
    const i = as(r);
    try {
      e.setItem(Yi, JSON.stringify(i));
    } catch (l) {
    }
    return i;
  } catch (n) {
    return [];
  }
  return [];
}
function gc(e) {
  const t = Qi(), n = as(Array.isArray(e) ? e : []);
  if (t) try {
    const r = JSON.stringify(n);
    t.setItem(Yi, r);
    for (const i of Xi) try {
      t.setItem(i, r);
    } catch (l) {
    }
  } catch (r) {
  }
  return n;
}
function mc() {
  const e = Qi();
  if (e) for (const t of Xi) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var yi = 280, ki = 560, ss = 360, Bl = "jarvis_side_panel_width", jl = "jarvis_side_panel_open", xi = /* @__PURE__ */ new Set();
function wc(e, t, n, r) {
  try {
    const i = Number(localStorage.getItem(e));
    if (Number.isFinite(i) && i >= n && i <= r) return i;
  } catch (i) {
  }
  return t;
}
function bc(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function yc() {
  const e = xt({
    rightPanelOpen: bc(jl, !1),
    rightPanelWidth: wc(Bl, ss, yi, ki),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: _c()
  }), t = () => {
    const r = { ...e };
    xi.forEach((i) => {
      try {
        i(r);
      } catch (l) {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: r }));
  }, n = () => {
    try {
      localStorage.setItem(Bl, String(e.rightPanelWidth)), localStorage.setItem(jl, String(e.rightPanelOpen));
    } catch (r) {
    }
  };
  return {
    state: e,
    emit: t,
    persist: n,
    toggleRightPanel() {
      e.rightPanelOpen = !e.rightPanelOpen, n(), t();
    },
    setRightPanelOpen(r) {
      e.rightPanelOpen = !!r, n(), t();
    },
    setRightPanelWidth(r) {
      e.rightPanelWidth = Math.min(ki, Math.max(yi, Math.round(r))), n(), t();
    },
    setPanelTab(r) {
      e.panelTab = r, t();
    },
    setComposerSending(r) {
      e.composerSending = !!r, t();
    },
    pushAgentTrace(r) {
      e.agentTrace.push(r);
      try {
        gc(e.agentTrace);
      } catch (i) {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        mc();
      } catch (r) {
      }
      t();
    }
  };
}
var ne = yc();
function os(e) {
  return xi.add(e), () => xi.delete(e);
}
function kc() {
  return { ...ne.state };
}
var xc = {
  min: yi,
  max: ki,
  default: ss
}, Sc = /* @__PURE__ */ fe("<span>Dừng</span> 🛑", 1), Tc = /* @__PURE__ */ fe('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), $c = /* @__PURE__ */ fe('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function Ec(e, t) {
  zn(t, !0);
  let n = /* @__PURE__ */ ae(null), r = /* @__PURE__ */ Bt(() => ne.state.composerSending);
  function i() {
    const u = w(n);
    u && (u.style.height = "auto", u.style.height = Math.min(u.scrollHeight, 150) + "px");
  }
  function l() {
    var u, h;
    const g = w(n);
    if (g) {
      try {
        localStorage.setItem("jarvis_draft", g.value);
      } catch (x) {
      }
      i(), (u = (h = window).updateTokenCount) === null || u === void 0 || u.call(h);
    }
  }
  function a(u) {
    const h = w(n);
    if (h && u.key === "Enter") {
      var g, x;
      const R = h.value.trim();
      if (R.startsWith("/") && (!((g = (x = window).executeChatSlashCommand) === null || g === void 0) && g.call(x, R))) {
        var k, C;
        u.preventDefault(), h.value = "", h.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (O) {
        }
        (k = (C = window).updateTokenCount) === null || k === void 0 || k.call(C);
        return;
      }
      (u.ctrlKey || u.metaKey) && (u.preventDefault(), o());
    }
  }
  function s() {
    o();
  }
  function o() {
    window.dispatchEvent(new CustomEvent("jarvis:composer-send"));
  }
  Tt(() => {
    var u, h;
    if (w(n)) {
      try {
        w(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (g) {
      }
      i(), (u = (h = window).updateTokenCount) === null || u === void 0 || u.call(h);
    }
  }), Tt(() => {
    const u = (h) => {
      const g = h.detail;
      typeof g != "string" || !w(n) || (w(n).value = g, w(n).focus(), l());
    };
    return window.addEventListener("jarvis:composer-set-text", u), () => window.removeEventListener("jarvis:composer-set-text", u);
  }), Tt(() => {
    const u = () => {
      var h, g;
      if (w(n)) {
        w(n).value = "", w(n).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (x) {
        }
        (h = (g = window).updateTokenCount) === null || h === void 0 || h.call(g);
      }
    };
    return window.addEventListener("jarvis:composer-clear", u), () => window.removeEventListener("jarvis:composer-clear", u);
  });
  var c = $c(), f = A(c);
  Cr(f, (u) => L(n, u), () => w(n));
  var p = T(f, 2);
  let v;
  var m = A(p), _ = (u) => {
    var h = Sc();
    Ie(), ee(u, h);
  }, b = (u) => {
    var h = Tc();
    Ie(2), ee(u, h);
  };
  Ye(m, (u) => {
    w(r) ? u(_) : u(b, -1);
  }), M(p), M(c), Ue(() => v = Ot(p, 1, "svelte-1wgvafh", null, v, { "send-danger": w(r) })), z("input", f, l), z("keydown", f, a), z("click", p, s), ee(e, c), qn();
}
hn([
  "input",
  "keydown",
  "click"
]);
var Mc = /* @__PURE__ */ fe('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), Wl = /* @__PURE__ */ fe("<li><code> </code> </li>"), Ac = /* @__PURE__ */ fe('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), Cc = /* @__PURE__ */ fe('<div class="agent-result"> </div>'), Pc = /* @__PURE__ */ fe('<button class="link-btn">xoá</button>'), Nc = /* @__PURE__ */ fe('<li class="muted">Chưa có bước nào.</li>'), Ic = /* @__PURE__ */ fe(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), Oc = /* @__PURE__ */ fe('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function Rc(e, t) {
  zn(t, !0);
  const n = "jarvis_side_notes";
  let r = /* @__PURE__ */ ae(""), i = /* @__PURE__ */ ae(!1), l = /* @__PURE__ */ ae(null), a = /* @__PURE__ */ ae(xt([])), s = /* @__PURE__ */ ae("(12*8+5)/2"), o = /* @__PURE__ */ ae(0), c = /* @__PURE__ */ ae(""), f = /* @__PURE__ */ ae(!1);
  const p = /* @__PURE__ */ Bt(() => ne.state.panelTab), v = /* @__PURE__ */ Bt(() => ne.state.agentTrace);
  Tt(() => {
    const P = () => {
      try {
        var K, te;
        L(f, !!(!((K = window.JarvisAgentChat) === null || K === void 0 || (te = K.isEnabled) === null || te === void 0) && te.call(K)));
      } catch (Me) {
        L(f, !1);
      }
    };
    return P(), window.addEventListener("jarvis:agent-mode", P), () => window.removeEventListener("jarvis:agent-mode", P);
  });
  function m(P) {
    var K, te, Me, He;
    const At = P.currentTarget.checked;
    (K = window.JarvisAgentChat) === null || K === void 0 || (te = K.setEnabled) === null || te === void 0 || te.call(K, At), L(f, !!(!((Me = window.JarvisAgentChat) === null || Me === void 0 || (He = Me.isEnabled) === null || He === void 0) && He.call(Me)));
  }
  Tt(() => {
    try {
      L(r, localStorage.getItem(n) || "", !0);
    } catch (P) {
    }
  });
  const _ = /* @__PURE__ */ Bt(() => w(r).trim() ? w(r).trim().split(/\s+/).length : 0);
  function b(P) {
    L(r, P.currentTarget.value, !0);
    try {
      localStorage.setItem(n, w(r));
    } catch (K) {
    }
  }
  function u() {
    const P = w(r).trim();
    P && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: P }));
  }
  function h() {
    L(r, "");
    try {
      localStorage.removeItem(n);
    } catch (P) {
    }
  }
  function g() {
    const P = window.JarvisAgent;
    if (!P) {
      L(a, [], !0), L(o, 0);
      return;
    }
    try {
      var K, te;
      L(a, ((K = P.listTools) === null || K === void 0 ? void 0 : K.call(P)) || [], !0), L(o, (((te = P.mcpServers) === null || te === void 0 ? void 0 : te.call(P)) || []).length, !0);
    } catch (Me) {
      L(a, [], !0), L(o, 0);
    }
  }
  Tt(() => {
    w(p) === "agent" && g();
  });
  async function x() {
    const P = window.JarvisAgent;
    if (!P) {
      L(c, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    L(c, "…");
    const K = await P.runTool("calculate", { expression: w(s) });
    L(c, K.ok ? `= ${K.result.value}` : `Lỗi: ${K.error}`, !0), ne.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: w(s) },
      result: w(c),
      ok: !!K.ok
    });
  }
  function k() {
    ne.clearAgentTrace();
  }
  function C(P) {
    P.preventDefault(), L(i, !0), P.currentTarget.setPointerCapture(P.pointerId);
  }
  function R(P) {
    if (!w(i) || !w(l)) return;
    const K = w(l).parentElement;
    K && ne.setRightPanelWidth(K.getBoundingClientRect().right - P.clientX);
  }
  function O(P) {
    var K, te;
    L(i, !1), (K = (te = P.currentTarget).releasePointerCapture) === null || K === void 0 || K.call(te, P.pointerId);
  }
  var I = Oc();
  Ot(I, 1, "side-panel", null, {}, { open });
  var Q = A(I);
  let oe;
  var U = T(Q, 2), Z = A(U), J = A(Z);
  let pe;
  var Ke = T(J, 2);
  let Re;
  M(Z);
  var mt = T(Z, 2);
  M(U);
  var pn = T(U, 2), wt = (P) => {
    var K = Mc(), te = jn(K);
    Yo(te);
    var Me = T(te, 2), He = A(Me), At = St(He), _n = T(He, 2), Wn = A(_n), Dn = T(Wn, 2);
    M(_n), M(Me), Ue(() => {
      var Xt;
      Cl(te, w(r)), Le(At, `${(Xt = w(_)) !== null && Xt !== void 0 ? Xt : ""} từ`);
    }), z("input", te, b), z("click", Wn, u), z("click", Dn, h), ee(P, K);
  }, we = (P) => {
    var K = Ic(), te = A(K), Me = A(te), He = A(Me);
    pr(He), Ie(2), M(Me), Ie(2), M(te);
    var At = T(te, 2), _n = A(At), Wn = St(_n), Dn = T(_n, 2), Xt = A(Dn);
    gi(Xt, 17, () => w(a), (Y) => Y.name, (Y, ie) => {
      var ke = Wl(), mn = A(ke), Gn = St(mn, !0), Or = T(mn);
      M(ke), Ue(() => {
        var wn;
        Le(Gn, w(ie).name), Le(Or, ` — ${(wn = w(ie).description) !== null && wn !== void 0 ? wn : ""}`);
      }), ee(Y, ke);
    });
    var _s = T(Xt, 2), gs = (Y) => {
      var ie = Ac();
      ee(Y, ie);
    };
    Ye(_s, (Y) => {
      w(a).length === 0 && Y(gs);
    }), M(Dn), M(At);
    var Pr = T(At, 2), Nr = T(A(Pr), 2), gn = A(Nr);
    pr(gn);
    var ms = T(gn, 2);
    M(Nr);
    var ws = T(Nr, 2), bs = (Y) => {
      var ie = Cc(), ke = St(ie, !0);
      Ue(() => Le(ke, w(c))), ee(Y, ie);
    };
    Ye(ws, (Y) => {
      w(c) && Y(bs);
    }), M(Pr);
    var tl = T(Pr, 2), Ir = A(tl), nl = A(Ir), ys = T(nl), ks = (Y) => {
      var ie = Pc();
      z("click", ie, k), ee(Y, ie);
    };
    Ye(ys, (Y) => {
      w(v).length && Y(ks);
    }), M(Ir);
    var rl = T(Ir, 2), il = A(rl);
    gi(il, 17, () => w(v), Mu, (Y, ie) => {
      var ke = Wl();
      let mn;
      var Gn = A(ke), Or = St(Gn, !0), wn = T(Gn);
      M(ke), Ue((Rr) => {
        mn = Ot(ke, 1, "", null, mn, { err: w(ie).ok === !1 }), Le(Or, w(ie).tool || w(ie).step), Le(wn, ` → ${Rr != null ? Rr : ""}`);
      }, [() => String(w(ie).result).slice(0, 120)]), ee(Y, ke);
    });
    var xs = T(il, 2), Ss = (Y) => {
      var ie = Nc();
      ee(Y, ie);
    };
    Ye(xs, (Y) => {
      w(v).length === 0 && Y(Ss);
    }), M(rl), M(tl), M(K), Ue(() => {
      var Y, ie, ke;
      Lu(He, w(f)), Le(Wn, `Tool đã đăng ký (${(Y = w(a).length) !== null && Y !== void 0 ? Y : ""}) · MCP server: ${(ie = w(o)) !== null && ie !== void 0 ? ie : ""}`), Cl(gn, w(s)), Le(nl, `Trace (${(ke = w(v).length) !== null && ke !== void 0 ? ke : ""}) `);
    }), z("change", He, m), z("input", gn, (Y) => L(s, Y.currentTarget.value, !0)), z("keydown", gn, (Y) => Y.key === "Enter" && x()), z("click", ms, x), ee(P, K);
  };
  Ye(pn, (P) => {
    w(p) === "notes" ? P(wt) : P(we, -1);
  }), M(I), Cr(I, (P) => L(l, P), () => w(l)), Ue(() => {
    var P;
    oe = Ot(Q, 1, "panel-resize-handle", null, oe, { dragging: w(i) }), Dt(Q, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(P = xc.min) !== null && P !== void 0 ? P : ""}px)`), pe = Ot(J, 1, "panel-tab", null, pe, { active: w(p) === "notes" }), Dt(J, "aria-selected", w(p) === "notes"), Re = Ot(Ke, 1, "panel-tab", null, Re, { active: w(p) === "agent" }), Dt(Ke, "aria-selected", w(p) === "agent");
  }), z("pointerdown", Q, C), z("pointermove", Q, R), z("pointerup", Q, O), z("click", J, () => ne.setPanelTab("notes")), z("click", Ke, () => ne.setPanelTab("agent")), z("click", mt, () => ne.setRightPanelOpen(!1)), ee(e, I), qn();
}
hn([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "change",
  "keydown"
]);
var Lc = /* @__PURE__ */ fe(`<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><svg class="icon icon-sm search-icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg> <input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/></div> <div class="sidebar-search-actions" style="display: flex; gap: 6px; margin-top: 6px; align-items: center"><button id="sidebar-search-btn" class="btn" style="flex: 1; font-size: 0.8rem; padding: 6px 8px">🔍 Tìm sâu</button> <span id="sidebar-search-count" style="font-size: 0.75rem; color: var(--text-muted); min-width: 24px; text-align: right"></span></div></div> <div class="sidebar-section" style="flex: 1"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"></select> <div style="
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 4px 6px;
                background: var(--bg-card);
                border-radius: var(--radius-md);
                border: 1px solid var(--border);
              "><span style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted)">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" style="background: #2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" style="background: #10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" style="background: #f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" style="background: #ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" style="background: #8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn" data-color="none" style="background: transparent; border: 1px dashed var(--border); position: relative" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div style="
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
function zc(e) {
  var t = Lc(), n = T(A(t), 2), r = T(A(n), 2), i = T(A(r), 6), l = T(A(i), 4), a = A(l), s = A(a);
  s.value = s.__value = "tavily";
  var o = T(s);
  o.value = o.__value = "serper", M(a), M(l), Ie(12), M(i);
  var c = T(i, 2), f = T(c, 4), p = T(A(f), 2), v = A(p);
  v.value = v.__value = "stream";
  var m = T(v);
  m.value = m.__value = "interactions", M(p), M(f);
  var _ = T(f, 2), b = T(A(_), 2), u = A(b);
  u.value = u.__value = "minimal";
  var h = T(u);
  h.value = h.__value = "low";
  var g = T(h);
  g.value = g.__value = "medium";
  var x = T(g);
  x.value = x.__value = "high", M(b), M(_);
  var k = T(_, 2), C = T(A(k), 2), R = A(C);
  R.value = R.__value = "auto", M(C), Ie(2), M(k), Ie(6), M(r), M(n);
  var O = T(n, 2), I = T(A(O), 2), Q = A(I), oe = T(Q, 2);
  Ie(2), M(I), M(O), M(t), z("click", c, () => {
    var U, Z;
    return (U = (Z = window).openKnowledgeModal) === null || U === void 0 ? void 0 : U.call(Z);
  }), z("click", Q, () => {
    var U, Z;
    return (U = (Z = window).openCloudSyncModal) === null || U === void 0 ? void 0 : U.call(Z);
  }), z("click", oe, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), ee(e, t);
}
hn(["click"]);
var qc = /* @__PURE__ */ fe(`<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg></button> <div style="display: flex; align-items: center; gap: 6px; white-space: nowrap"><span style="font-size: 1.05rem; font-weight: 700; color: var(--primary); white-space: nowrap">Jarvis AI</span> <span class="pulse-dot" title="Hệ thống trực tuyến"></span> <span class="mobile-hidden" style="
                  font-size: 0.68rem;
                  background: linear-gradient(135deg, #0284c7, #2563eb);
                  color: white;
                  padding: 2px 7px;
                  border-radius: 10px;
                  font-weight: 700;
                  letter-spacing: 0.02em;
                ">v3.3 Mobile</span></div></div> <div class="header-right"><button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)">☁️ <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" style="font-size: 0.68rem; opacity: 0.88; font-weight: 400; margin-left: 2px"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức">🧠 <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối">🌙 <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="mobile-hidden" style="
                  font-family: monospace;
                  background: var(--input-bg);
                  padding: 1px 4px;
                  border-radius: 3px;
                  border: 1px solid var(--border);
                  font-size: 0.7rem;
                ">Ctrl+K</kbd></button> <div class="header-more-wrap" style="position: relative; display: inline-flex; align-items: center"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" style="padding: 5px 8px"><span style="font-size: 1.1rem; line-height: 1">…</span></button> <div id="header-more-panel" class="header-more-panel" style="display: none"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều">🌐 <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới">🌅 <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS">🎙️ <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" style="width: 8px; height: 8px; border-radius: 50%; background: #10b981; display: inline-block"></span> <span id="key-quota-label" style="color: var(--text-main)">🔑 Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh">📝 <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search" style="margin-top: 6px"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn" style="width: 32px; height: 32px" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px"><strong style="font-size: 0.82rem; color: var(--primary)">📎 Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger" style="padding: 3px 10px; font-size: 0.75rem">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" style="font-size: 0.82rem; margin-top: 6px; color: var(--primary)"></div></div> <div class="token-counter-bar" style="display: none"><span>⏱️ Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div style="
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
function Bc(e) {
  var t = qc(), n = jn(t), r = T(A(n), 2), i = A(r), l = T(i, 2), a = T(l, 2), s = T(a, 6), o = A(s), c = T(o, 2), f = A(c), p = T(f, 2), v = T(p, 2);
  Ie(6), M(c), M(s), M(r), M(n);
  var m = T(n, 10), _ = T(A(m), 2), b = T(A(_), 8), u = T(b, 2);
  M(_), Ie(6), M(m), z("click", i, () => {
    var h, g;
    return (h = (g = window).openCloudSyncModal) === null || h === void 0 ? void 0 : h.call(g);
  }), z("click", l, () => {
    var h, g;
    return (h = (g = window).startLiveVoiceCall) === null || h === void 0 ? void 0 : h.call(g);
  }), z("click", a, () => {
    var h, g;
    return (h = (g = window).openKnowledgeModal) === null || h === void 0 ? void 0 : h.call(g);
  }), z("click", o, () => {
    var h, g;
    return (h = (g = window).toggleHeaderMore) === null || h === void 0 ? void 0 : h.call(g);
  }), z("click", f, () => {
    var h, g;
    return (h = (g = window).openLiveTranslateModal) === null || h === void 0 ? void 0 : h.call(g);
  }), z("click", p, () => {
    var h, g;
    return (h = (g = window).openDailyBriefing) === null || h === void 0 ? void 0 : h.call(g);
  }), z("click", v, () => {
    var h, g;
    return (h = (g = window).openTTSStudioModal) === null || h === void 0 ? void 0 : h.call(g);
  }), z("click", b, () => {
    var h, g;
    return (h = (g = window).openKnowledgeModal) === null || h === void 0 ? void 0 : h.call(g);
  }), z("click", u, () => {
    var h, g;
    return (h = (g = window).openTTSStudioModal) === null || h === void 0 ? void 0 : h.call(g);
  }), ee(e, t);
}
hn(["click"]);
var us = class {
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
    var r;
    const i = this.tools.get(e);
    if (!i) return {
      ok: !1,
      error: `Tool không tồn tại: ${e}`
    };
    const l = Array.isArray((r = i.parameters) === null || r === void 0 ? void 0 : r.required) ? i.parameters.required : [];
    for (const c of l) if (t == null || t[c] === void 0) return {
      ok: !1,
      error: `Tool ${e}: thiếu tham số bắt buộc '${c}'`
    };
    const a = Promise.resolve().then(() => i.handler(t)).then((c) => ({
      ok: !0,
      result: c
    })).catch((c) => ({
      ok: !1,
      error: String((c == null ? void 0 : c.message) || c)
    }));
    if (!n) return a;
    let s;
    const o = new Promise((c) => {
      s = setTimeout(() => c({
        ok: !1,
        error: `Tool ${e}: timeout ${n}ms`
      }), n);
    });
    try {
      return await Promise.race([a, o]);
    } finally {
      clearTimeout(s);
    }
  }
};
function jc(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let r;
  for (; r = n.exec(e); ) t.push(r[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function cs(e) {
  const t = jc(String(e));
  let n = 0;
  const r = () => t[n], i = () => t[n++];
  function l() {
    const p = r();
    if (p === "(") {
      i();
      const m = c();
      if (i() !== ")") throw new Error("Thiếu đóng ngoặc");
      return m;
    }
    if (p === void 0 || !/^[0-9.]+$/.test(p)) throw new Error(`Token lạ: ${p}`);
    i();
    const v = Number(p);
    if (!Number.isFinite(v)) throw new Error("Số không hợp lệ");
    return v;
  }
  function a() {
    return r() === "-" ? (i(), -a()) : r() === "+" ? (i(), a()) : s();
  }
  function s() {
    const p = l();
    return r() === "^" ? (i(), Math.pow(p, a())) : p;
  }
  function o() {
    let p = a();
    for (; r() === "*" || r() === "/" || r() === "%"; ) {
      const v = i(), m = a();
      v === "*" ? p *= m : v === "/" ? p /= m : p %= m;
    }
    return p;
  }
  function c() {
    let p = o();
    for (; r() === "+" || r() === "-"; ) {
      const v = i(), m = o();
      p = v === "+" ? p + m : p - m;
    }
    return p;
  }
  const f = c();
  if (n < t.length) throw new Error("Biểu thức còn dư");
  return f;
}
function fs(e = {}) {
  const t = new us();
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
      value: cs(n)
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
    handler: async ({ query: n, topK: r = 4 }) => typeof e.ragSearch != "function" ? { error: "RAG search chưa sẵn sàng (module rag chưa nạp)" } : (await e.ragSearch(n, { topK: r }) || []).map((i) => {
      var l, a, s, o;
      return {
        text: ((l = i.item) === null || l === void 0 ? void 0 : l.text) || "",
        title: ((a = i.item) === null || a === void 0 ? void 0 : a.title) || ((s = i.item) === null || s === void 0 ? void 0 : s.docName) || "",
        similarity: (o = i.similarity) !== null && o !== void 0 ? o : i.finalScore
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
    handler: async ({ name: n, arguments: r = {} }) => {
      var i;
      return typeof ((i = e.mcp) === null || i === void 0 ? void 0 : i.call) != "function" ? { error: "Chưa cấu hình MCP server" } : e.mcp.call(n, r);
    }
  }), t;
}
typeof window != "undefined" && (window.JarvisToolRegistry = {
  ToolRegistry: us,
  createDefaultRegistry: fs,
  safeCalc: cs
});
function Zi(e = []) {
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
function ds(e) {
  var t;
  if (!e) return null;
  let n = String(e).trim();
  const r = n.match(/```(?:json)?\s*([\s\S]*?)```/i);
  r && (n = r[1].trim());
  const i = (o) => {
    try {
      return JSON.parse(o);
    } catch (c) {
      return null;
    }
  };
  let l = i(n);
  if (!l) {
    const o = n.indexOf("{"), c = n.lastIndexOf("}");
    o >= 0 && c > o && (l = i(n.slice(o, c + 1)));
  }
  if (!l || typeof l != "object") return null;
  const a = l.action === "final" || l.action === "tool" ? l.action : void 0, s = l.name || l.tool;
  return !a && !s && !l.answer ? null : {
    action: a,
    name: s,
    arguments: l.arguments || l.args || l.input || {},
    answer: (t = l.answer) !== null && t !== void 0 ? t : l.response
  };
}
async function vs(e = {}) {
  const { goal: t, llm: n, registry: r, maxSteps: i = 5, onStep: l, systemPrompt: a, history: s = [] } = e;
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
  if (!r || typeof r.execute != "function") return {
    done: !1,
    answer: "Thiếu tool registry",
    steps: []
  };
  const o = typeof r.list == "function" ? r.list() : [], c = a || Zi(o), f = [];
  let p = [
    ...s,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), v = 0;
  for (let _ = 1; _ <= Math.max(1, i); _++) {
    const b = `${c}

${p}`;
    let u;
    try {
      u = await n(b);
    } catch (C) {
      return f.push({
        step: _,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${(C == null ? void 0 : C.message) || C}`
      }), l == null || l(f[f.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: f
      };
    }
    const h = ds(u);
    if (!h) {
      if (v++, p += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, v >= 2) return {
        done: !1,
        answer: "LLM không trả JSON hợp lệ sau khi nhắc nhở",
        steps: f,
        rawReply: u
      };
      continue;
    }
    if (h.action === "final" || h.action !== "tool" && h.answer) {
      var m;
      const C = (m = h.answer) !== null && m !== void 0 ? m : "";
      return f.push({
        step: _,
        tool: null,
        ok: !0,
        result: C,
        final: !0
      }), l == null || l(f[f.length - 1], { goal: t }), {
        done: !0,
        answer: C,
        steps: f
      };
    }
    const g = h.name;
    if (!g) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: f
    };
    const x = await r.execute(g, h.arguments || {});
    v = x.ok ? 0 : v + 1;
    const k = {
      step: _,
      tool: g,
      args: h.arguments || {},
      ok: !!x.ok,
      result: x.ok ? x.result : x.error
    };
    if (f.push(k), l == null || l(k, { goal: t }), p += `
Kết quả công cụ [${g}]: ${JSON.stringify(x).slice(0, 4e3)}`, v >= 3) return {
      done: !1,
      answer: "3 công cụ lỗi liên tiếp, dừng sớm",
      steps: f
    };
  }
  return {
    done: !1,
    answer: `Vượt quá ${i} bước mà chưa kết luận`,
    steps: f
  };
}
typeof window != "undefined" && (window.JarvisAgent = {
  buildSystemPrompt: Zi,
  extractJsonAction: ds,
  runAgent: vs
});
var hs = "jarvis_mcp_servers";
function el() {
  try {
    const e = localStorage.getItem(hs), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((n) => n && n.url) : [];
  } catch (e) {
    return [];
  }
}
function ps(e) {
  try {
    return localStorage.setItem(hs, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch (t) {
    return !1;
  }
}
function Wc(e = {}) {
  const { getClient: t } = e, n = el();
  if (!n.length) return null;
  const r = n.map((i) => {
    const l = t ? t(i) : new window.McpClient(i);
    return {
      name: i.name || i.url,
      client: l
    };
  });
  return {
    list: async () => {
      const i = [];
      for (const { name: l, client: a } of r) try {
        (await a.listTools() || []).forEach((s) => i.push({
          server: l,
          ...s
        }));
      } catch (s) {
        i.push({
          server: l,
          error: String((s == null ? void 0 : s.message) || s)
        });
      }
      return i;
    },
    call: async (i, l) => {
      let a;
      for (const { client: s } of r) try {
        return await s.callTool(i, l);
      } catch (o) {
        a = o;
      }
      throw a || /* @__PURE__ */ new Error(`MCP: không gọi được tool ${i}`);
    }
  };
}
typeof window != "undefined" && (window.JarvisMcpTools = {
  loadMcpServers: el,
  saveMcpServers: ps,
  createMcpHandlers: Wc
});
function Dl(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? Yt(uc, { target: t }) : null;
}
function Gl(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? Yt(Ec, { target: t }) : null;
}
function Jl(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? Yt(zc, { target: t }) : null;
}
function Kl(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? Yt(Bc, { target: t }) : null;
}
function Hl(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = Yt(Rc, { target: t }), r = () => {
    t.style.setProperty("--panel-width", ne.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", ne.state.rightPanelOpen), t.setAttribute("aria-hidden", ne.state.rightPanelOpen ? "false" : "true");
  };
  return r(), os(r), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const r = document.getElementById("btn-toggle-side-panel");
    if (!r) return;
    const i = () => {
      const l = ne.state.rightPanelOpen;
      r.setAttribute("aria-pressed", l ? "true" : "false"), r.classList.toggle("active", l);
    };
    r.addEventListener("click", () => ne.toggleRightPanel()), os(i), i();
  };
  window.__jarvisIslandReady = !1, window.appConfirm = (r) => ql("confirm", String(r != null ? r : "")).then((i) => i === !0), window.appPrompt = (r, i) => ql("prompt", String(r != null ? r : ""), i).then((l) => typeof l == "string" ? l : null), window.JarvisUI = {
    toggleRightPanel: () => ne.toggleRightPanel(),
    setRightPanelOpen: (r) => ne.setRightPanelOpen(r),
    setRightPanelWidth: (r) => ne.setRightPanelWidth(r),
    setPanelTab: (r) => ne.setPanelTab(r),
    setComposerSending: (r) => ne.setComposerSending(r),
    pushAgentTrace: (r) => ne.pushAgentTrace(r),
    clearAgentTrace: () => ne.clearAgentTrace(),
    getSnapshot: () => kc()
  }, window.mountJarvisIsland = Dl, window.mountJarvisComposer = Gl, window.mountJarvisSidePanel = Hl, window.mountJarvisSidebar = Jl, window.mountJarvisChatView = Kl;
  const e = fs({
    ragSearch: (r, i) => {
      var l, a, s;
      return (l = (a = window.JarvisRAG) === null || a === void 0 || (s = a.searchSimilar) === null || s === void 0 ? void 0 : s.call(a, r, i)) !== null && l !== void 0 ? l : Promise.resolve([]);
    },
    mcp: {
      list: async () => {
        var r;
        const i = (r = window.JarvisMcpTools) === null || r === void 0 ? void 0 : r.createMcpHandlers();
        return i ? i.list() : { error: "Chưa cấu hình MCP server" };
      },
      call: (r, i) => {
        var l;
        const a = (l = window.JarvisMcpTools) === null || l === void 0 ? void 0 : l.createMcpHandlers();
        return a ? a.call(r, i) : Promise.resolve({ error: "Chưa cấu hình MCP server" });
      }
    }
  });
  window.JarvisAgent = {
    listTools: () => e.list(),
    runTool: (r, i) => e.execute(r, i),
    runAgent: (r) => vs({
      registry: e,
      ...r
    }),
    systemPrompt: () => Zi(e.list()),
    mcpServers: () => el(),
    setMcpServers: (r) => ps(r)
  };
  const t = () => {
    const r = [
      ["Island", () => {
        document.getElementById("svelte-root") && Dl();
      }],
      ["Sidebar", () => {
        document.getElementById("sidebar-root") && Jl();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && Kl();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && Gl();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && Hl();
      }],
      ["PanelToggle", () => n()]
    ];
    for (const [i, l] of r) try {
      l();
    } catch (a) {
      console.error("[SvelteIsland] mount failed:", i, a);
    }
    try {
      window.__jarvisIslandReady = !0, window.dispatchEvent(new Event("jarvis:island-ready"));
    } catch (i) {
    }
  };
  document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  Kl as mountJarvisChatView,
  Gl as mountJarvisComposer,
  Dl as mountJarvisIsland,
  Hl as mountJarvisSidePanel,
  Jl as mountJarvisSidebar
};
