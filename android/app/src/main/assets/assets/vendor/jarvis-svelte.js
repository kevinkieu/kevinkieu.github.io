var Fl = Array.isArray, $s = Array.prototype.indexOf, fn = Array.prototype.includes, gr = Array.from, ll = Object.keys, mr = Object.defineProperty, Nt = Object.getOwnPropertyDescriptor, Ts = Object.getOwnPropertyDescriptors, Es = Object.prototype, Ms = Array.prototype, Ul = Object.getPrototypeOf, al = Object.isExtensible, zt = () => {
};
function As(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Vl() {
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
function J(e, t, n) {
  return (t = Ps(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var Lr, Dc = 1 << 24, et = 1024, tt = 2048, ye = 4096, Si = 8192, Yl = 16384, $i = 32768, ni = 1 << 25, wr = 65536, Jc = 1 << 17, Kc = 1 << 18, dn = 1 << 19, Ns = 1 << 20, qt = 1 << 25, sl = 1 << 21, Ti = 1 << 22, Jt = 1 << 23, Is = 1 << 27, Ft = 1 << 26, Fn = /* @__PURE__ */ Symbol("$state"), Xl = /* @__PURE__ */ Symbol("component"), Os = /* @__PURE__ */ Symbol("legacy props"), Rs = /* @__PURE__ */ Symbol("proxy path"), ri = /* @__PURE__ */ Symbol("attributes"), ii = /* @__PURE__ */ Symbol("class"), Ls = /* @__PURE__ */ Symbol("style"), Un = /* @__PURE__ */ Symbol("text"), Tn = /* @__PURE__ */ Symbol("form reset");
var li = new class extends Error {
  constructor(...t) {
    super(...t), J(this, "name", "StaleReactionError"), J(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), zs = !!(!((Lr = globalThis.document) === null || Lr === void 0) && Lr.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var qs = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Tt = {}, de = /* @__PURE__ */ Symbol("uninitialized");
function js() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Bs(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function yr(e) {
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
    throw yr(), Tt;
  return F = e;
}
function br() {
  return Se(/* @__PURE__ */ rt(F));
}
function M(e) {
  if (q) {
    if (/* @__PURE__ */ rt(F) !== null)
      throw yr(), Tt;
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
      var r, i = (r = Vt(n)) !== null && r !== void 0 ? r : "";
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
    throw yr(), Tt;
  return (t = Vt(e)) !== null && t !== void 0 ? t : "";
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
function Js(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Ks() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Gs(e) {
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
function Us() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Vs() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ys() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Xs() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var U = !1, Mi = !1;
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
var Zs = ~(tt | ye | et);
function me(e, t) {
  e.f = e.f & Zs | t;
}
function Ln(e) {
  (e.f & 512) !== 0 || e.edges === null ? me(e, et) : me(e, ye);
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
function jn() {
  return !Mi || ce !== null && ce.l === null;
}
var b = null;
function ia(e) {
  b = e;
}
var nr = 0, Vn = [];
function pt(e) {
  var t = b;
  return b = e, nr += 1, q && e !== null && (Ne(!1), Vn.push(nr)), t;
}
function _t(e) {
  Vn[Vn.length - 1] === nr && (Vn.pop(), Ne(!0)), nr -= 1, b = e;
}
function la(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function Ci(e, t) {
  la(e, t), t.add(e);
}
function j(e, t, n) {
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
  var i = D, l = t.map(jn() ? Pi : sa);
  if (!U) {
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
      $r(() => {
        for (var v of f) if (lo(v)) {
          w(v);
          return;
        }
        p !== null ? T.revalidate_branch(p) : p = Ee(() => {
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
  var e = D, t = B, n = ce, r = T, i = re ? b : null;
  if (0) var l;
  return function(s = r) {
    nt(e), Oe(t), un(n), re && ia(i), s !== null && (e.f & 16384) === 0 && Pe(s).activate();
  };
}
var no = !1;
function ai(e = !0) {
  no = !1, nt(null), Oe(null), un(null), re && ia(null), e && (T == null || T.deactivate());
}
var ro = null;
function aa() {
  var e = D, t = e.b, n = Pe(T);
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
var Ue = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function io(e, t, n, r) {
  var i = Nn(de);
  i.f |= Ti;
  var l = /* @__PURE__ */ new Set(), a = ro, s = a && T, o = a && [];
  function c(f = !1) {
    var p = o;
    if (p !== null) {
      o = f ? null : [], f && (s = null);
      for (const v of p) v();
    }
  }
  return Fo(() => {
    var f, p = D, v = Vl();
    try {
      var m = e();
      if (m === de) return;
      var _ = Promise.resolve(m), y = he == null ? void 0 : he.signal;
      _.then((x) => {
        ai(), y != null && y.aborted || v.resolve(x);
      }, (x) => {
        ai(), !(y != null && y.aborted || x === li && a === null) && v.reject(x === li ? Ue : x);
      });
    } catch (x) {
      v.reject(x);
    }
    var u = T, h = aa();
    (f = u.async_deriveds.get(p)) === null || f === void 0 || f.reject(Ue), l.add(v), u.async_deriveds.set(p, v);
    const g = (x, k = void 0) => {
      if (o !== null && k !== Ue) {
        var C;
        if ((C = s) !== null && C !== void 0 || (s = u), Pe(u) !== Pe(s)) {
          o.push(() => {
            var O = (p.f & 16384) !== 0 || (u.linked ? u.async_deriveds.get(p) !== v : !Pe(u).linked);
            g(x, O ? Ue : k);
          });
          return;
        }
      }
      if (h(), l.delete(v), k) {
        if (o !== null && s !== null && (l.size > 0 || k === Ue) && Pe(s) === Pe(u) && Pe(u).async_deriveds.get(p) === v) {
          s = null, c();
          return;
        } else if (k === Ue) return;
      }
      var R = i.equals(x) && !k && (i.f & 8388608) === 0;
      Pe(u).capture(i, k != null ? k : x, R, !!k), a !== null && (a.switch(u), a.continued.push(() => c(!0)), a = null), r == null || r(k), r = void 0;
    };
    v.promise.then(g, (x) => g(null, x || "unknown"));
  }), qi(() => {
    r == null || r(Ue), r = void 0;
    for (const f of l) f.reject(Ue);
    o !== null && queueMicrotask(() => c(!0));
  }), i;
}
function lo(e) {
  var t;
  return ((t = E == null ? void 0 : E.get(e)) !== null && t !== void 0 ? t : e).v === de;
}
// @__NO_SIDE_EFFECTS__
function jt(e) {
  const t = /* @__PURE__ */ Pi(e);
  return U || Ra(t), t;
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
    for (var n = 0; n < t.length; n += 1) be(t[n]);
  }
}
function kr(e) {
  var t = D, n = e.parent;
  if (!at && n !== null && e.v !== de && (n.f & 24576) !== 0)
    return js(), Ln(e), e.v;
  nt(n);
  var r = Pn;
  try {
    return ao(e), Ba(e);
  } finally {
    nt(t);
  }
}
function An(e) {
  var t = e;
  if (Mr(t)) {
    var n = X == null ? void 0 : X.records, r = n == null ? void 0 : n.get(t);
    r !== void 0 && dr(r.deps, r.dv) ? (n.delete(t), Ja(t, r)) : kr(t);
  }
}
function rr(e) {
  var t = le, n = t.get(e);
  if (n !== void 0 || ve !== null && (e.f & 512) === 0 && (n = eu(e), n !== void 0))
    return n;
  var r = On, i = X, l = E.get(e), a = l != null ? l : e, s = l === void 0 ? (e.f & Ft) !== 0 : l.assigned, o = i.get_record(e);
  if (s && !Ji((o != null ? o : e).deps, a.wv)) n = a;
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
      (t = n.teardown) === null || t === void 0 || t.call(n), Gi(n), n.fn !== null && (n.teardown = zt), Hi(n), Bi(n);
    }
  }
}
function oa(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && cn(t);
}
var ua, ge = null, It = null, T = null, Yn = null, W = null;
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
var E = null, le = null, X = null, oi = null, Xn = /* @__PURE__ */ new Set(), Kt = /* @__PURE__ */ new Set(), En = !1, Cn = null, ir = null, fa = 0;
var Ct = null, zr = 0, oo = 1, lr = null, ui = /* @__PURE__ */ new WeakMap(), qr = /* @__PURE__ */ new WeakMap(), xe = /* @__PURE__ */ new WeakMap(), ct = /* @__PURE__ */ new WeakMap(), xn = /* @__PURE__ */ new WeakMap(), dt = /* @__PURE__ */ new WeakMap(), ot = /* @__PURE__ */ new WeakMap(), ln = /* @__PURE__ */ new WeakMap(), tn = /* @__PURE__ */ new WeakMap(), jr = /* @__PURE__ */ new WeakMap(), yn = /* @__PURE__ */ new WeakMap(), N = /* @__PURE__ */ new WeakSet(), gt = class da {
  constructor() {
    Ci(this, N), J(this, "id", oo++), J(this, "started", !1), J(this, "linked", !0), J(this, "prev", null), J(this, "next", null), J(this, "async_deriveds", /* @__PURE__ */ new Map()), J(this, "current", /* @__PURE__ */ new Map()), J(this, "previous", /* @__PURE__ */ new Map()), J(this, "records", null), J(this, "folded", []), j(this, ui, /* @__PURE__ */ new Map()), j(this, qr, /* @__PURE__ */ new Map()), j(this, xe, /* @__PURE__ */ new Map()), j(this, ct, []), j(this, xn, null), j(this, dt, /* @__PURE__ */ new Map()), j(this, ot, []), j(this, ln, /* @__PURE__ */ new Set()), j(this, tn, /* @__PURE__ */ new Set()), J(this, "is_fork", !1), J(this, "merged", null), J(this, "merge_requests", /* @__PURE__ */ new Set()), j(this, jr, !1), j(this, yn, !1), It === null ? ge = It = this : (It.next = this, this.prev = It), It = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (S(N, this, Sn).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!U) return !1;
    for (var r = t; r !== null && r !== n; r = r.parent)
      if (S(N, this, Sn).call(this, r) || (r.f & 16512) === 128 && r.b.is_pending) return !1;
    return r === n;
  }
  is_boundary_ready(t) {
    if (!U) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || S(N, this, Sn).call(this, n)) return !1;
    for (var r = ge; r !== null; r = r.next)
      if (!(r !== this && !d(jr, r))) {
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
      (r & 24576) === 0 && !S(N, this, Sn).call(this, n) && ((r & 131168) === 0 && n.fn !== null && this.schedule(n, ye), this.revalidate_branch(n));
    }
  }
  capture(t, n, r, i = !1, l = null) {
    var a = this.previous.get(t), s = mo(this, t);
    a === void 0 && (a = s == null ? void 0 : s.previous.get(t), a === void 0 && (t.v !== de || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Jt) !== 0,
      assigned: (t.f & Ft) !== 0
    }), a !== void 0 && this.previous.set(t, a)), at ? ca(t) : a !== void 0 && (W == null || W.reverted_values.set(t, a), W == null || W.derived_cache.clear());
    var o = {
      v: n,
      wv: r ? t.wv : Di(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & Ti) !== 0
    };
    if (this.current.set(t, o), Qn) {
      var c;
      ((c = ut) !== null && c !== void 0 ? c : ut = /* @__PURE__ */ new Set()).add(t);
    }
    E == null || E.set(t, o), r && Er(), le == null || le.delete(t), !this.is_fork && s !== null && s.previous.set(t, o), !this.is_fork && !r && s === null && wo(t, o), r || (Ct = null, zr = 0, this.mark(t, tt, l), Ct = null, ml && Pn.size > 0 && ko === 0 && xo());
  }
  deactivate() {
    T = Yn = E = le = X = null;
  }
  flush() {
    var t = xr(this.previous);
    try {
      if (S(N, this, ul).call(this), Xn.size > 0) for (const n of Xn)
        Xn.delete(n), n.linked && !d(yn, n) && S(N, n, ul).call(n);
    } finally {
      fa = 0, oi = null, Cn = null, ir = null, W = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    S(N, this, pa).call(this, d(qr, this));
    for (const n of this.async_deriveds.values()) n.reject(Ue);
    S(N, this, sr).call(this), (t = d(xn, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    U && (H(jr, this, !0), S(N, this, ho).call(this), this.linked && this.prev !== null && S(N, this, po).call(this));
  }
  increment(t) {
    var n;
    if (U) {
      var r = (n = d(xe, this).get(t)) !== null && n !== void 0 ? n : 0;
      d(xe, this).set(t, r + 1);
    }
  }
  decrement(t) {
    U && (d(ct, this).push(t), !d(yn, this) && (H(yn, this, !0), Et(() => {
      H(yn, this, !1), this.linked && this.flush();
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
    return ((t = d(xn, this)) !== null && t !== void 0 ? t : H(xn, this, Vl())).promise;
  }
  static ensure() {
    if (T === null) {
      const t = T = new da();
      Yn === null && !En && Et(() => {
        t.started || t.flush();
      });
    }
    return T;
  }
  activate() {
    if (T = this, X = this, lr !== this.id && (lr = null), !U) {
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
      var l = jn(), a = i.length;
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
            le == null || le.delete(p), this.mark(p, ye, r);
          } else if (f) {
            var v = o;
            (c & 16) !== 0 && $e !== null && (me(v, n), $e.add(v)), r !== null ? (me(v, n), r.push(v)) : this.schedule(v, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (oi = t, X !== null && X !== this && t !== B) {
      S(N, this, ar).call(this, t, (t.f & 2097152) !== 0 ? n : ye);
      return;
    }
    if (Yn !== this && B === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        S(N, this, ar).call(this, t, ye);
        return;
      }
      n = ye;
    }
    S(N, this, _a).call(this, t, n);
  }
};
ua = gt;
function ol() {
  if (!U) return !1;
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
  if (T = Yn = this, d(ct, this).length > 0) {
    for (const u of d(ct, this)) {
      var t, n = (t = d(xe, this).get(u)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? d(xe, this).delete(u) : d(xe, this).set(u, n - 1);
    }
    d(ct, this).length = 0;
  }
  if (W == null || W.derived_cache.clear(), U && this.started && lr !== this.id && S(N, this, va).call(this, this.current.keys()), this.started = !0, lr = this.id, d(dt, this).size > 0) {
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
  if (T = null, l.length > 0) {
    var a = ua.ensure();
    for (const u of l) (u.f & 1024) === 0 && a.schedule(u, ye);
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
    return l.length > 0 ? T : null;
  }
  const f = S(N, this, vo).call(this);
  if (f)
    return S(N, this, Qt).call(this, i), S(N, this, Qt).call(this, r), S(N, f, cl).call(f, this), f;
  if (U && Kt.size > 0)
    for (const u of Kt) u.is_ready(this) && (u.reveal(), u.queue_effects(r));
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
  var _ = T;
  if (d(xe, this).size === 0 && (d(ot, this).length === 0 || _ !== null) && S(N, this, sr).call(this), U && this.commit_writes(), _ !== null && W !== null)
    for (const [u, h] of W.reverted_values) {
      var y;
      ((y = _.previous.get(u)) === null || y === void 0 ? void 0 : y.wv) !== h.wv && W.reverted_values.delete(u);
    }
  return _;
}
function va(e) {
  if (U) {
    var t = new Set(e), n = /* @__PURE__ */ new Set();
    for (const a of t) {
      var r = a.reactions;
      if (r !== null)
        for (const s of r) {
          var i = s.f;
          if ((i & 2) !== 0) {
            (i & 1024) !== 0 && me(s, ye), t.add(s);
            continue;
          }
          var l = s;
          n.has(l) || (n.add(l), (i & 155648) === 0 && !this.is_skipped(l) && this.schedule(l, ye));
        }
    }
  }
}
function fo(e, t, n) {
  e.f ^= et;
  for (var r = e.first; r !== null; ) {
    var i = r.f, l = (i & 96) !== 0;
    if (!(l && (i & 1024) !== 0 || (i & 139264) !== 0 || S(N, this, Sn).call(this, r)) && r.fn !== null) {
      l ? r.f ^= et : (i & 4) !== 0 ? t.push(r) : U && (i & 16777224) !== 0 ? n.push(r) : Mr(r) && cn(r);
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
    var n = e[t], r = n.f & (tt | ye);
    r !== 0 && (S(N, this, ar).call(this, n, n.dv === null ? ye : r), me(n, et));
  }
}
function ho() {
  if (U) {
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
        if (e && !n && (Ja(l, a), (l.f & 4194304) !== 0))
          for (let s = ge; s !== null; s = s.next) {
            var r;
            if (s !== this && !(!((r = s.records) === null || r === void 0) && r.has(l))) {
              var i;
              (i = s.async_deriveds.get(l)) === null || i === void 0 || i.reject(Ue);
            }
          }
        su(l);
      }
      vr(l, a);
    }
  }
}
function po() {
  if (U) {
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
  var t = En, n = X !== T ? X : null;
  En = !0;
  try {
    var r;
    for (e && (Ni(), r = e()); ; ) {
      if (Qs(), T === null) return r;
      T.flush();
    }
  } finally {
    En = t, X = n;
  }
}
function _o() {
  if (0) {
    var e;
    for (const r of T.current.keys()) {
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
var Qn = !1, ut = null, $e = null, Ce = null;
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
    if ((i.f & 24576) === 0 && !(T != null && T.is_skipped(i)) && !go(i) && Mr(i)) {
      $e = /* @__PURE__ */ new Set();
      var l = In;
      if (cn(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Ca(i), ($e == null ? void 0 : $e.size) > 0) {
        var a = W;
        t !== null && xr(t);
        var s = Ce;
        Ce = new Map(t);
        try {
          for (const f of $e) {
            if ((f.f & 24576) !== 0 || T != null && T.is_skipped(f)) continue;
            const p = [f];
            let v = f.parent;
            for (; v !== null; )
              $e.has(v) && ($e.delete(v), p.push(v)), v = v.parent;
            for (let m = p.length - 1; m >= 0; m--) {
              const _ = p[m];
              (_.f & 24576) !== 0 || T != null && T.is_skipped(_) || cn(_);
            }
          }
        } finally {
          Ce = s, $e == null || $e.clear(), W = a;
        }
      }
      if (In !== l && T !== null && ut !== null) for (const f of ut) {
        var o = T.current.get(f);
        if (o !== void 0 && o.wv > l) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(f, o);
        }
      }
    }
    ut == null || ut.clear();
  }
  return $e = null, t;
}
function mo(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function wo(e, t) {
  Er(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Jt : e.f & ~Jt, (e.f & 2) !== 0 && (e.f |= Ft, Ln(e));
}
function yo(e) {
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
  return e.label = t, bo(e.v, t), e;
}
function bo(e, t) {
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
  B !== null && (!je || (B.f & 131072) !== 0) && jn() && (B.f & 4325394) !== 0 && (De === null || !De.has(e)) && Ys();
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
    jn() && D !== null && (D.f & 1024) !== 0 && (D.f & 96) === 0 && (Ae === null ? Qo([e]) : Ae.push(e));
  } else at && ca(e);
  return t;
}
function xo() {
  yo(So);
}
function So() {
  for (const e of Pn) {
    (e.f & 1024) !== 0 && me(e, ye);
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
var $o = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function Br(e) {
  var t;
  return ((t = E == null ? void 0 : E.get(e)) !== null && t !== void 0 ? t : e).v;
}
function pl(e) {
  var t, n = at && e.wv <= Tr ? W == null ? void 0 : W.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : E == null ? void 0 : E.get(e)) !== null && t !== void 0 ? t : e).v;
}
function xt(e) {
  if (typeof e != "object" || e === null || Fn in e || Xl in e) return e;
  const t = Ul(e);
  if (t !== Es && t !== Ms) return e;
  var n = /* @__PURE__ */ new Map(), r = Fl(e), i = /* @__PURE__ */ ae(0), l = null, a = Bt, s = (v) => {
    if (Bt === a) return v();
    var m = B, _ = Bt;
    Oe(null), bl(a);
    var y = v();
    return Oe(m), bl(_), y;
  };
  r && n.set("length", /* @__PURE__ */ ae(e.length, l));
  var o = "";
  let c = !1;
  function f(v) {
    if (!c) {
      c = !0, o = v, vl(i, `${o} version`);
      for (const [m, _] of n) vl(_, To(o, m));
      c = !1;
    }
  }
  var p = (v, m) => s(() => {
    var _ = m != null && m.writable ? m.value : de, y = /* @__PURE__ */ ae(_, l);
    try {
      y.v = xt(_);
    } catch (u) {
    }
    return y;
  });
  return new Proxy(e, {
    defineProperty(v, m, _) {
      (!("value" in _) || _.configurable === !1 || _.enumerable === !1 || _.writable === !1) && Us(), Zn(i);
      var y = n.get(m);
      return y === void 0 ? s(() => {
        var u = /* @__PURE__ */ ae(_.value, l);
        return n.set(m, u), u;
      }) : kt(y, _.value, !0), !0;
    },
    deleteProperty(v, m) {
      Zn(i);
      var _ = n.get(m);
      return _ === void 0 && m in v && (_ = p(m, Nt(v, m)), n.set(m, _)), _ !== void 0 && (kt(_, de), hl(i)), !0;
    },
    get(v, m, _) {
      var y;
      if (m === Fn) return e;
      var u = n.get(m), h = m in v;
      if (u === void 0 && (!h || !((y = Nt(v, m)) === null || y === void 0) && y.writable) && (u = s(() => {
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
      var y = Reflect.getOwnPropertyDescriptor(v, m), u = n.get(m);
      if (u !== void 0) {
        var h = w(u);
        if (h === de) return;
        if (y && "value" in y) y.value = h;
        else return {
          enumerable: !0,
          configurable: !0,
          value: h,
          writable: !0
        };
      }
      return y;
    },
    has(v, m) {
      var _;
      if (m === Fn) return !0;
      var y = n.get(m), u = y === void 0 && Reflect.has(v, m);
      return y !== void 0 || (D !== null || B !== null) && (!u || !((_ = Nt(v, m)) === null || _ === void 0) && _.writable) ? (y === void 0 && (y = s(() => {
        var h = u ? xt(v[m]) : de, g = /* @__PURE__ */ ae(h, l);
        return g;
      }), n.set(m, y)), w(y) !== de) : u;
    },
    set(v, m, _, y) {
      Zn(i);
      var u = n.get(m), h = m in v;
      if (r && m === "length") for (var g = _; g < Br(u); g += 1) {
        var x = n.get(g + "");
        x === void 0 && g in v && (x = p(g + "", Nt(v, g)), n.set(g + "", x)), x !== void 0 && kt(x, de);
      }
      var k = Nt(v, m);
      if (u === void 0)
        (!h || k != null && k.writable) && (u = p(m, k), kt(u, xt(_)), n.set(m, u));
      else {
        h = Br(u) !== de;
        var C = s(() => xt(_));
        kt(u, C);
      }
      if (k != null && k.set && k.set.call(y, _), !h) {
        if (r && typeof m == "string") {
          var R = n.get("length"), O = Number(m);
          Number.isInteger(O) && O >= Br(R) && kt(R, O + 1);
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
      for (var [_, y] of n) pl(y) !== de && !(_ in v) && m.push(_);
      return m;
    },
    setPrototypeOf() {
      Vs();
    }
  });
}
function To(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : $o.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var _l, Eo;
var ma = na, wa = na;
function Mo() {
  if (_l === void 0) {
    _l = window, Eo = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    ma = Nt(t, "firstChild").get, wa = Nt(t, "nextSibling").get, al(e) && (e[ii] = void 0, e[ri] = null, e[Ls] = void 0, e.__e = void 0), al(n) && (n[Un] = void 0);
  }
}
function ur() {
  return b ? b.createText("") : document.createTextNode("");
}
function Gt() {
  return b ? b.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function ht(e) {
  return b ? b.getFirstChild(e) : ma.call(e);
}
// @__NO_SIDE_EFFECTS__
function rt(e) {
  return b ? b.getNextSibling(e) : wa.call(e);
}
function A(e, t) {
  if (!q) return /* @__PURE__ */ ht(e);
  var n = /* @__PURE__ */ ht(F);
  if (n === null) n = Je(F, ur());
  else if (t && it(n) !== 3) {
    var r = ur();
    return Ut(n, r), Se(r), r;
  }
  return t && Ri(n), Se(n), n;
}
function Bn(e, t = !1) {
  if (!q) {
    var n = /* @__PURE__ */ ht(e);
    return Co(n) && Vt(n) === "" ? /* @__PURE__ */ rt(n) : n;
  }
  if (t) {
    if (it(F) !== 3) {
      var r = ur();
      return F && Ut(F, r), Se(r), r;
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
function $(e, t = 1, n = !1) {
  let r = q ? F : e;
  for (var i; t--; )
    i = r, r = /* @__PURE__ */ rt(r);
  if (!q) return r;
  if (n) {
    if (it(r) !== 3) {
      var l = ur();
      return r === null ? i && Po(i, l) : Ut(r, l), Se(l), l;
    }
    Ri(r);
  }
  return Se(r), r;
}
function Oi(e) {
  if (b) {
    for (var t = b.getFirstChild(e); t !== null; ) {
      var n = b.getNextSibling(t);
      b.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function ya() {
  return !U && Ce === null ? !1 : (D.f & $i) !== 0;
}
function ba(e, t, n) {
  return b ? b.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function Ht() {
  return b ? b.createFragment() : document.createDocumentFragment();
}
function Ao(e = "") {
  return b ? b.createComment(e) : document.createComment(e);
}
function ka(e, t, n = "") {
  if (b) {
    b.setAttribute(e, t, n);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function Ri(e) {
  if (b || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && it(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Co(e) {
  return b ? !!e && it(e) === 8 : e instanceof Comment;
}
function it(e) {
  if (e != null) {
    if (b) {
      const t = b.getNodeType(e);
      return qs[t];
    }
    return e.nodeType;
  }
}
function Li(e) {
  return b ? "" : e.nodeName;
}
function xa(e) {
  return b ? b.getLastChild(e) : e.lastChild;
}
function Sa(e) {
  return b ? b.getParent(e) : e.parentNode;
}
function Je(e, t) {
  return b ? (b.insert(e, t, null), t) : e.appendChild(t);
}
function Ut(e, t) {
  if (b) {
    var n = b.getParent(e);
    b.insert(n, t, e);
    return;
  }
  e.before(t);
}
function Po(e, t) {
  if (b) {
    var n = b.getParent(e), r = b.getNextSibling(e);
    b.insert(n, t, r);
    return;
  }
  e.after(t);
}
function zi(e) {
  if (b) {
    b.remove(e);
    return;
  }
  e.remove();
}
function No(e, t) {
  return b ? (b.remove(t), t) : e.removeChild(t);
}
function Io(e, t) {
  if (b) {
    b.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Vt(e) {
  return b ? b.getText(e) : e.nodeValue;
}
function $a(e, t, n, r) {
  r == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, r);
}
function Oo(e, t) {
  if (b) {
    $a(b, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function Ro(e, t) {
  if (b) {
    $a(b, e, "checked", t);
    return;
  }
  e.checked = t;
}
function Sr(e, t) {
  return b ? b.getAttribute(e, t) : e.getAttribute(t);
}
function Ta(e, t) {
  if (b) {
    b.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function gl(e, t) {
  return b ? b.hasAttribute(e, t) : e.hasAttribute(t);
}
function Lo(e, t) {
  b && ta("innerHTML"), e.innerHTML = t;
}
function zo(e, t) {
  return b && ta("importNode"), document.importNode(e, t);
}
function Ea(e, t, n, r) {
  if (b) {
    b.addEventListener(e, t, n, r);
    return;
  }
  e.addEventListener(t, n, r);
}
function qo(e, t, n, r) {
  if (b) {
    b.removeEventListener(e, t, n, r);
    return;
  }
  e.removeEventListener(t, n, r);
}
function jo(e, t, n) {
  e.classList.toggle(t, n);
}
function Bo(e) {
  var t = D;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Qe(e, t);
}
function Qe(e, t) {
  if (e === Tt) throw e;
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
  D === null && (B === null && Gs(e), Ks()), at && Js(e);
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
    r: b
  }, i = r;
  if ((e & 4) !== 0)
    Cn !== null ? Cn.push(r) : gt.ensure().schedule(r, tt);
  else if (t !== null) {
    try {
      cn(r);
    } catch (s) {
      throw be(r), s;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= wr));
  }
  if (i !== null && (i.parent = n, n !== null && Do(i, n), B !== null && (B.f & 2) !== 0 && (e & 64) === 0)) {
    var l, a = B;
    ((l = a.effects) !== null && l !== void 0 ? l : a.effects = []).push(i);
  }
  return r;
}
function Jo() {
  return B !== null && !je;
}
function qi(e) {
  const t = lt(8, null);
  return me(t, et), t.teardown = e, t;
}
function $t(e) {
  Wo("$effect");
  var t = D.f;
  if (!B && (t & 32) !== 0 && ce !== null && !ce.i) {
    var n, r = ce;
    ((n = r.e) !== null && n !== void 0 ? n : r.e = []).push(e);
  } else return Ma(e);
}
function Ma(e) {
  return lt(4 | Ns, e);
}
var ml = !1;
function Ko(e) {
  gt.ensure();
  const t = lt(64 | dn, e);
  return () => {
    be(t);
  };
}
function Go(e) {
  gt.ensure();
  const t = lt(64 | dn, e);
  return (n = {}) => new Promise((r) => {
    n.outro ? vn(t, () => {
      be(t), r(void 0);
    }) : (be(t), r(void 0));
  });
}
function Ho(e) {
  return lt(4, e);
}
function Fo(e) {
  return lt(Ti | dn, e);
}
function ji(e, t = 0) {
  return lt(8 | t, e);
}
function Ve(e, t = [], n = [], r = []) {
  eo(r, t, n, (i) => {
    lt(8, () => {
      e(...i.map(w));
    });
  });
}
function $r(e, t = 0) {
  var n = lt(16 | t, e);
  return n;
}
function Ee(e) {
  return lt(32 | dn, e);
}
function Aa(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = at, r = Tr, i = W, l = B;
    yl(!0), Oe(null);
    try {
      t.call(null);
    } catch (a) {
      Qe(a, e.parent);
    } finally {
      yl(n, r), si(i), Oe(l);
    }
  }
}
function Bi(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    Gi(n);
    var r = n.next;
    (n.f & 64) !== 0 ? n.parent = null : be(n, t), n = r;
  }
}
function Uo(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && be(t), t = n;
  }
}
function be(e, t = !0) {
  var n = !1, r = re ? pt(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (Vo(e.nodes.start, e.nodes.end), n = !0), e.f |= ni, Bi(e, t && !n), Hi(e);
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
function Vo(e, t) {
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
    n && be(e), t && t();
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
    var r = U && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || r) && gt.ensure().schedule(e, ye);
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
        Je(t, r), r = l;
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
        (t = n[Tn]) === null || t === void 0 || t.call(n);
      }
    });
  }, { capture: !0 }));
}
function fr(e) {
  var t = B, n = D;
  Oe(null), nt(null);
  try {
    return e();
  } finally {
    Oe(t), nt(n);
  }
}
function Xo(e, t, n, r = n) {
  e.addEventListener(t, () => fr(n));
  const i = e[Tn];
  i ? e[Tn] = () => {
    i(), r(!0);
  } : e[Tn] = () => r(!0), Ia();
}
var at = !1, Tr = 0;
function yl(e, t = In) {
  at = e, Tr = t;
}
var Oa = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, B = null, je = !1;
function Oe(e) {
  B = e;
}
var D = null;
function nt(e) {
  D = e;
}
var De = null;
function Ra(e) {
  if (B !== null && (!U && (B.f & 2097152) !== 0 || (B.f & 2) !== 0)) {
    var t;
    ((t = De) !== null && t !== void 0 ? t : De = /* @__PURE__ */ new Set()).add(e);
  }
}
var se = null, Te = 0, vt = null, Ae = null;
function Qo(e) {
  Ae = e;
}
var In = 1, Lt = 0, Bt = Lt;
function bl(e) {
  Bt = e;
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
function Ji(e, t, n = null) {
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
      if (Ji(l.deps, t, n)) return !0;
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
    if (Ji(e.deps, e.wv)) return !0;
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
  if (r !== null && !(!U && De !== null && De.has(e)))
    for (var i = 0; i < r.length; i++) {
      var l = r[i];
      if ((l.f & 2) !== 0) {
        var a, s = l;
        if ((a = n) !== null && a !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(s)) continue;
        n.add(s), qa(s, t, n);
      } else t === l && T.schedule(t, n === void 0 ? tt : ye);
    }
}
var he = null, Ke = !1;
function Mt(e) {
  Ke && e && fr(() => e.abort(li));
}
function vr(e, t, n = !1) {
  if (!(!Ke || !(t != null && t.ac))) {
    for (var r = ge; r !== null; r = r.next) {
      var i;
      if (((i = r.records) === null || i === void 0 ? void 0 : i.get(e)) === t && !(n && (r === X || Ki(T, r)))) return;
    }
    Mt(t.ac), t.ac = null;
  }
}
function nu(e, t) {
  var n, r = T, i = (t & 2) !== 0;
  if (!(i && at)) {
    var l = r === null || !r.is_fork;
    vr(e, X == null || (n = X.records) === null || n === void 0 ? void 0 : n.get(e), !0), (i ? E === null || l && fi(e) : l) && Mt(e.ac);
    for (var a = ge; a !== null; a = a.next) {
      var s;
      Ki(r, a) && vr(e, (s = a.records) === null || s === void 0 ? void 0 : s.get(e), !0);
    }
  }
}
function ja(e) {
  Mt(e.ac), e.ac = he;
}
function fi({ deps: e, dv: t }) {
  return t === null || t.some((n, r) => e[r].wv !== n);
}
function Ki(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (E === null || t.previous.size === 0 || e.folded.includes(t));
}
function Gi(e) {
  if (!Ke || (e.f & 134217728) === 0) return !1;
  e.f ^= Is, Mt(e.ac), e.ac = null;
  for (var t = ge; t !== null; t = t.next) {
    var n, r = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    r != null && r.ac && (Mt(r.ac), r.ac = null);
  }
  return !0;
}
function ru(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : X !== null && X === T;
}
function Ba(e) {
  const t = T;
  var n = se, r = Te, i = vt, l = Ae, a = B, s = De, o = ce, c = je, f = Bt, p = e.f;
  se = null, Te = 0, vt = null, Ae = null, B = (p & 96) === 0 ? e : null, De = null, un(e.ctx), je = !1, Bt = ++Lt;
  var v = he;
  he = null, Ke && (p & 134217728) !== 0 && nu(e, p);
  try {
    e.f |= sl;
    var m = e.fn, _ = m();
    if (e.f |= $i, kl(e, p, _, !1), jn() && Ae !== null && !je && (se !== null || Te > 0) && (e.f & 6146) === 0) for (var y = 0; y < Ae.length; y++) qa(Ae[y], e);
    if (a !== null && a !== e) {
      if (Lt++, a.deps !== null) for (let g = 0; g < r; g += 1) a.deps[g].rv = Lt;
      if (n !== null) for (const g of n) g.rv = Lt;
      Ae !== null && (l === null ? l = Ae : l.push(...Ae));
    }
    return _;
  } catch (g) {
    var u = g;
    try {
      u = Bo(g);
    } finally {
      kl(e, p, u, u === g);
    }
    return u;
  } finally {
    var h = he == null ? void 0 : he.signal;
    Ke && t !== null && h !== void 0 && h.addEventListener("abort", () => {
      if (T !== null) {
        const g = Pe(t);
        g !== T && g.linked && !g.is_fork && T.merge_requests.add(g);
      }
    }), e.f ^= sl, se = n, Te = r, vt = i, Ae = l, B = a, De = s, un(o), je = c, Bt = f, he = v;
  }
}
function kl(e, t, n, r) {
  var i = e.deps, l = Te + (se === null ? 0 : se.length), a = e.dv;
  if ((e.f & 16384) !== 0) {
    Mt(he);
    return;
  }
  if (Ke && he !== null && (e.f & 134217728) === 0 && (Mt(he), he = null), (t & 2) !== 0 && at) {
    for (var s = 0, o = 0; o < l; o++) {
      var c = o < Te ? i[o] : se[o - Te];
      s = Math.max(s, Ua(c));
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
    a.length !== l && (a.length = l), (t & 2) !== 0 && Wa(e, n, r), Ke && (e.ac || he) && ja(e);
    return;
  }
  iu(e, t, l, n, r);
}
function Wa(e, t, n) {
  var r = e.f & ~Ft;
  (n || (r & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Di(!0), r = n ? r | Jt : r & ~Jt), e.f = r, Ln(e);
}
function iu(e, t, n, r, i) {
  var l = ru(t);
  if (E !== null && (t & 2) !== 0) {
    var a = E.get(e);
    a !== void 0 && a.wv !== e.wv && (l = !0);
  }
  var s = e.deps, o = s;
  if (se !== null || Te !== (s == null ? void 0 : s.length)) {
    var c;
    o = Te === 0 ? se : s.slice(0, Te).concat((c = se) !== null && c !== void 0 ? c : []);
  }
  for (var f = !l && E === null && e.dv !== null ? e.dv : [], p = 0; p < n; p++) {
    var v = o[p];
    f[p] = lu(v), E !== null && (t & 2) !== 0 && (f[p] !== v.wv || (v.f & 1026) === 2) && (l = !0);
  }
  f.length !== n && (f.length = n), !l && E !== null && (t & 2) !== 0 && Da(e, t);
  var m = l || Ka(e), _ = Jo() && (e.f & 512) !== 0, y = e.edges;
  if (l && y !== null) {
    if (se !== null) {
      e.edges = y = y.slice();
      for (v of se) if (!fn.call(y, v)) {
        var u, h;
        y.push(v), _ && ((h = (u = v).reactions) !== null && h !== void 0 ? h : u.reactions = []).push(e);
      }
    }
  } else if (!m && y === s) {
    if (y !== null) for (p = Te; p < y.length; p++) hr(e, y[p]);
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
    for (v of (k = y) !== null && k !== void 0 ? k : []) C.delete(v) || hr(e, v);
    if (_) {
      var oe, V;
      for (v of C) ((V = (oe = v).reactions) !== null && V !== void 0 ? V : oe.reactions = []).push(e);
    }
    e.edges = Q;
  }
  if (l) {
    var Z, K = X;
    ((Z = K.records) !== null && Z !== void 0 ? Z : K.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: f,
      v: r,
      e: i,
      wv: au(e, K, r, i),
      ac: he
    } : {
      deps: o,
      dv: f,
      ac: he
    });
  } else if (e.deps = o, e.dv = f, Ke && (e.ac || he) && ja(e), (t & 2) !== 0) {
    var pe;
    Wa(e, r, i), X == null || (pe = X.records) === null || pe === void 0 || pe.delete(e);
  }
}
function Da(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var r, i = Ke ? e.ac : null, l = i !== null && T !== null && T.is_fork && !i.signal.aborted, a = ge; a !== null; a = a.next) {
      var s;
      if (a !== X && !(!((s = a.records) === null || s === void 0) && s.has(e)) && (i === null || l || Ki(T, a))) {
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
function Ja(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | Jt : r.f & ~Jt) & ~Ft, Ln(r);
  }
  Ke && Mt(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function Ka(e) {
  for (var t = ge; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function su(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || Ka(e))) {
    for (var r of t) (n === null || !fn.call(n, r)) && hr(e, r);
    e.edges = n;
  }
}
function Ga(e, t) {
  var n, r = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  fn.call(r, t) || r.push(t);
}
function hr(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = $s.call(n, e);
    if (r !== -1) {
      var i = n.length - 1;
      i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (se === null || !fn.call(se, t))) {
    var l = t;
    if ((l.f & 512) !== 0 && (l.f ^= 512, le == null || le.delete(l)), l.v !== de && Ln(l), Ke && Gi(l)) {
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
      (t & 16777232) !== 0 ? Uo(e) : Bi(e), Aa(e);
      var s = Ba(e);
      if (e.teardown = typeof s == "function" ? s : null, e.wv = In, 0)
        for (var o of e.edges) ;
    } finally {
      D = n, re && _t(r);
    }
  }
}
async function ou() {
  if (U) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), Ni();
}
function w(e) {
  var t = e.f, n = (t & 2) !== 0, r = !1;
  Wr == null || Wr.add(e);
  var i = null;
  if (B !== null && !je && !(D !== null && (D.f & 16384) !== 0) && (De === null || !De.has(e))) {
    r = n && (e.f & 512) === 0 && (B.f & 512) !== 0;
    var l = B.deps;
    if ((B.f & 2097152) !== 0)
      e.rv < Lt && (e.rv = Lt, se === null && l !== null && l[Te] === e ? Te++ : se === null ? se = [e] : se.push(e));
    else {
      i = B;
      var a = B.edges;
      (a === null || !fn.call(a, e)) && (B.edges = a === null ? [e] : [...a, e]), Ga(e, B);
    }
  }
  if (0) {
    if (!je && X === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var s;
    if (tracing_mode_flag && !je && tracing_expressions !== null && B !== null && tracing_expressions.reaction === B && !e.trace) {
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
    var v = e, m = (v.f & $i) === 0;
    if (r && (v.f |= 512), (t & 512) === 0 && !m && Ze === 0) {
      Ze = 1;
      try {
        E === null ? An(v) : p = rr(v);
      } finally {
        Zo();
      }
    } else E === null ? An(v) : p = rr(v);
    if (p !== void 0 && (v.f & 512) === 0 && B !== null && !je && (B.f & 2097152) !== 0) {
      var _, y = ((_ = vt) !== null && _ !== void 0 ? _ : vt = /* @__PURE__ */ new Map()).get(v);
      vt.set(v, y === void 0 || y === p.wv ? p.wv : -1);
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
      Ga(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (oa(t), Ha(t));
}
function Fa(e) {
  var t, n, r, i = e.wv > Tr || W == null ? void 0 : W.reverted_values.get(e);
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
    var y = Ua(p[_]);
    v = f === null ? y <= o.wv : y === f[_];
  }
  return v ? s = o : (kr(l), s = Oa, o.wv < s.wv && !o.e && !s.e && l.equals.call(o, s.v) && (s.wv = o.wv)), a.set(l, s), s;
}
function Ua(e) {
  var t, n;
  return ((t = (n = Fa(e)) !== null && n !== void 0 ? n : E == null ? void 0 : E.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Ar(e) {
  var t = je;
  try {
    return je = !0, e();
  } finally {
    je = t;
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
], an = /* @__PURE__ */ Symbol("events"), er = /* @__PURE__ */ Symbol("propagation stopped at"), Va = /* @__PURE__ */ new Set(), di = /* @__PURE__ */ new Set();
function hu(e, t, n, r = {}) {
  var i = b != null;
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
  b == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && qi(() => {
    qo(t, e, a, l);
  });
}
function z(e, t, n) {
  var r;
  ((r = t[an]) !== null && r !== void 0 ? r : t[an] = {})[e] = n;
}
function hn(e) {
  for (var t = 0; t < e.length; t++) Va.add(e[t]);
  for (var n of di) n(e);
}
var Kn = /* @__PURE__ */ new Map();
function _u(e) {
  var t = /* @__PURE__ */ new Set(), n = (r) => {
    for (var i = 0; i < r.length; i++) {
      var l = r[i];
      if (!t.has(l)) {
        t.add(l);
        var a = du(l);
        for (const c of [e, document]) {
          var s = Kn.get(c);
          s === void 0 && (s = /* @__PURE__ */ new Map(), Kn.set(c, s));
          var o = s.get(l);
          o === void 0 ? (c.addEventListener(l, vi, { passive: a }), s.set(l, 1)) : s.set(l, o + 1);
        }
      }
    }
  };
  return n(gr(Va)), di.add(n), () => {
    for (var r of t) for (const a of [e, document]) {
      var i = Kn.get(a), l = i.get(r);
      --l == 0 ? (a.removeEventListener(r, vi), i.delete(r), i.size === 0 && Kn.delete(a)) : i.set(r, l);
    }
    di.delete(n);
  };
}
var Dr = null, Jr = !1;
function vi(e) {
  var t, n = this, r = e.cancelBubble;
  if (!(r && e[er] === n)) {
    r || delete e[er];
    var i = n.ownerDocument, l = e.type, a = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], s = a[0] || e.target;
    Dr = e, Jr || (Jr = !0, setTimeout(() => {
      Jr = !1, Dr = null;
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
      var v = B, m = D;
      Oe(null), nt(null);
      try {
        for (var _, y = []; s !== null && s !== n; ) {
          try {
            var u, h = (u = s[an]) === null || u === void 0 ? void 0 : u[l];
            h != null && (!s.disabled || e.target === s) && h.call(s, e);
          } catch (g) {
            _ ? y.push(g) : _ = g;
          }
          if (e.cancelBubble) {
            r || (e[er] = n);
            break;
          }
          o++, s = o < a.length ? a[o] : null;
        }
        if (_) {
          for (let g of y) queueMicrotask(() => {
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
var Zt, Kr = ((Zt = globalThis) === null || Zt === void 0 || (Zt = Zt.window) === null || Zt === void 0 ? void 0 : Zt.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function gu(e) {
  var t;
  return (t = Kr == null ? void 0 : Kr.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function mu(e) {
  var t = ba("template");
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
  var e = Ht(), t = Ao(""), n = Gt();
  return Je(e, t), Je(e, n), on(t, n), e;
}
function ee(e, t) {
  if (q) {
    var n = D;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = F), br();
    return;
  }
  e !== null && Ut(e, t);
}
var wu = wr | dn, Xa = !1, Xe = /* @__PURE__ */ new WeakMap(), hi = /* @__PURE__ */ new WeakMap(), ft = /* @__PURE__ */ new WeakMap(), Rn = /* @__PURE__ */ new WeakMap(), _e = /* @__PURE__ */ new WeakMap(), Be = /* @__PURE__ */ new WeakMap(), qe = /* @__PURE__ */ new WeakMap(), We = /* @__PURE__ */ new WeakMap(), sn = /* @__PURE__ */ new WeakMap(), Gn = /* @__PURE__ */ new WeakMap(), Hn = /* @__PURE__ */ new WeakMap(), ue = /* @__PURE__ */ new WeakSet(), yu = class {
  constructor(e, t, n, r) {
    var i, l;
    Ci(this, ue), J(this, "parent", void 0), J(this, "is_pending", !1), J(this, "transform_error", void 0), j(this, Xe, void 0), j(this, hi, q ? F : null), j(this, ft, void 0), j(this, Rn, void 0), j(this, _e, void 0), j(this, Be, null), j(this, qe, null), j(this, We, null), j(this, sn, null), J(this, "local_pending_count", 0), j(this, Gn, !1), j(this, Hn, []), J(this, "effect_pending", null), J(this, "effect_pending_subscriber", null), H(Xe, this, e), H(ft, this, t), H(Rn, this, (a) => {
      var s = D;
      s.b = this, s.f |= 128, n(a);
    }), this.parent = D.b, this.transform_error = (i = r != null ? r : (l = this.parent) === null || l === void 0 ? void 0 : l.transform_error) !== null && i !== void 0 ? i : ((a) => a), H(_e, this, $r(() => {
      if (q) {
        const a = Ei(d(hi, this));
        br();
        const s = U && a === "[!";
        if (a.startsWith("[?")) {
          const o = JSON.parse(a.slice(2));
          S(ue, this, ku).call(this, o);
        } else s ? S(ue, this, xu).call(this) : S(ue, this, bu).call(this);
      } else S(ue, this, Za).call(this);
      if (U && t.pending) return () => {
        Kt.delete(this);
      };
    }, wu)), q && H(Xe, this, F);
  }
  defer_effect(e) {
    d(Hn, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(d(Be, this));
  }
  reveal() {
    if (this.is_pending = !1, U && Kt.delete(this), d(qe, this) && vn(d(qe, this), () => {
      H(qe, this, null);
    }), d(sn, this)) {
      var e = re ? pt(d(_e, this).r) : null;
      try {
        Ut(d(Xe, this), d(sn, this)), H(sn, this, null);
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
    U && (this.local_pending_count += e, !(!this.effect_pending || d(Gn, this)) && (H(Gn, this, !0), Et(() => {
      H(Gn, this, !1), this.effect_pending && or(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === Tt || !Xa || !d(ft, this).onerror && !d(ft, this).failed) throw e;
    U && (T != null && T.is_fork) ? (d(Be, this) && T.skip_effect(d(Be, this)), d(qe, this) && T.skip_effect(d(qe, this)), d(We, this) && T.skip_effect(d(We, this)), T.oncommit(() => {
      S(ue, this, Wt).call(this) || S(ue, this, xl).call(this, e);
    })) : S(ue, this, xl).call(this, e);
  }
};
function bu() {
  var e = q;
  try {
    H(Be, this, Ee(() => d(Rn, this).call(this, d(Xe, this))));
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
  !U || !e || (this.is_pending = !0, H(qe, this, Ee(() => e(d(Xe, this)))), Et(() => {
    if (!S(ue, this, Wt).call(this)) {
      var t = re ? pt(d(_e, this).r) : null, n = H(sn, this, Ht()), r = Gt();
      Je(n, r);
      try {
        H(Be, this, S(ue, this, Fi).call(this, () => Ee(() => d(Rn, this).call(this, r))));
        var i = gt.ensure();
        !U || this.is_ready(i) ? this.reveal() : Kt.add(this);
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
    this.local_pending_count = 0, H(Be, this, Ee(() => {
      d(Rn, this).call(this, d(Xe, this));
    }));
    const n = U ? d(ft, this).pending : void 0;
    var e = gt.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = H(sn, this, Ht());
      Wi(d(Be, this), t), H(qe, this, Ee(() => n(d(Xe, this)))), Kt.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function Fi(e) {
  var t = D, n = B, r = ce;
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
  U && this.is_pending && (this.is_pending = !1, Kt.delete(this)), d(Be, this) && (be(d(Be, this)), H(Be, this, null)), d(qe, this) && (be(d(qe, this)), H(qe, this, null)), d(We, this) && (be(d(We, this)), H(We, this, null)), q && (Se(d(hi, this)), Ie(), Se(tr()));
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
  r !== ((n = e[Un]) !== null && n !== void 0 ? n : e[Un] = Vt(e)) && (e[Un] = r, Io(e, `${r}`));
}
function Yt(e, t) {
  return es(e, t);
}
function Su(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const r = t.target, i = q, l = F;
  try {
    for (var a = /* @__PURE__ */ ht(r); a && (it(a) !== 8 || Vt(a) !== "["); ) a = /* @__PURE__ */ rt(a);
    if (!a) throw Tt;
    Ne(!0), Se(a);
    const s = es(e, {
      ...t,
      anchor: a
    });
    return U && T !== null && T.commit_writes(), Ne(!1), s;
  } catch (s) {
    if (s instanceof Error && s.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw s;
    return s !== Tt && console.warn("Failed to hydrate: ", s), t.recover === !1 && Fs(), Oi(r), Ne(!1), Yt(e, t);
  } finally {
    Ne(i), Se(l);
  }
}
function es(e, t) {
  if (re && t.renderer) {
    var n = pt(t.renderer);
    try {
      return $l(e, t);
    } finally {
      _t(n);
    }
  }
  return $l(e, t);
}
function $l(e, { target: t, anchor: n, props: r = {}, events: i, context: l, intro: a = !0, transformError: s, renderer: o }) {
  var c = void 0, f = Go(() => {
    var p = n != null ? n : Je(t, Gt());
    new yu(p, { pending: () => {
    } }, (m) => {
      zn({});
      var _ = ce;
      if (l && (_.c = l), i && (r.$$events = i), q && on(m, null), Sl = a, c = e(m, r) || Ai(), Sl = !0, q && (D.nodes.end = F, F === null || it(F) !== 8 || Vt(F) !== "]"))
        throw yr(), Tt;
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
function $u(e, t) {
  const n = pi.get(e);
  return n ? (pi.delete(e), n(t)) : Promise.resolve();
}
var yt = /* @__PURE__ */ new WeakMap(), bt = /* @__PURE__ */ new WeakMap(), st = /* @__PURE__ */ new WeakMap(), bn = /* @__PURE__ */ new WeakMap(), Gr = /* @__PURE__ */ new WeakMap(), Hr = /* @__PURE__ */ new WeakMap(), Fr = /* @__PURE__ */ new WeakMap(), Ur = /* @__PURE__ */ new WeakMap(), Tu = class {
  constructor(e, t = !0) {
    J(this, "anchor", void 0), j(this, yt, /* @__PURE__ */ new Map()), j(this, bt, /* @__PURE__ */ new Map()), j(this, st, /* @__PURE__ */ new Map()), j(this, bn, /* @__PURE__ */ new Set()), j(this, Gr, !0), j(this, Hr, null), j(this, Fr, (n) => {
      if (d(yt, this).has(n)) {
        var r = re ? pt(d(Hr, this)) : null;
        try {
          var i = d(yt, this).get(n), l = d(bt, this).get(i);
          if (l)
            cr(l), d(bn, this).delete(i);
          else {
            var a = d(st, this).get(i);
            a && (cr(a.effect), d(bt, this).set(i, a.effect), d(st, this).delete(i), zi(xa(a.fragment)), Ut(this.anchor, a.fragment), l = a.effect, l.f &= ~qt);
          }
          d(Ur, this).call(this, n);
          for (const [s, o] of d(bt, this)) {
            if (s === i || d(bn, this).has(s)) continue;
            const c = () => {
              if (Array.from(d(yt, this).values()).includes(s)) {
                var f = Ht();
                Wi(o, f), Je(f, Gt()), d(st, this).set(s, {
                  effect: o,
                  fragment: f
                });
              } else be(o);
              d(bn, this).delete(s), d(bt, this).delete(s);
            };
            d(Gr, this) || !l ? (d(bn, this).add(s), vn(o, c, !1)) : c();
          }
        } finally {
          re && _t(r);
        }
      }
    }), j(this, Ur, (n) => {
      for (const i of d(yt, this).keys()) (i === n || !i.linked) && d(yt, this).delete(i);
      const r = Array.from(d(yt, this).values());
      for (const [i, l] of d(st, this)) r.includes(i) || (be(l.effect), d(st, this).delete(i));
    }), this.anchor = e, H(Gr, this, t), H(Hr, this, b);
  }
  ensure(e, t) {
    var n = T, r = ya();
    if (t && !d(bt, this).has(e) && !d(st, this).has(e))
      if (r) {
        var i = Ht(), l = Gt();
        Je(i, l);
        var a = Ee(() => t(l));
        a.f |= qt, n.unskip_new_effect(a), d(st, this).set(e, {
          effect: a,
          fragment: i
        });
      } else d(bt, this).set(e, Ee(() => t(this.anchor)));
    if (d(yt, this).set(n, e), r) {
      for (const [s, o] of d(bt, this)) s === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [s, o] of d(st, this)) s === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(d(Fr, this)), n.ondiscard(d(Ur, this));
    } else
      q && (this.anchor = F), d(Fr, this).call(this, n);
  }
};
function Ye(e, t, n = !1) {
  var r;
  q && (r = F, br());
  var i = new Tu(e), l = n ? wr : 0;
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
  $r(() => {
    var s = !1;
    t((o, c = 0) => {
      s = !0, a(c, o);
    }), s || a(-1, null);
  }, l);
}
var Tl = [...` 	
\r\f \v\uFEFF`];
function Eu(e, t, n) {
  var r = e == null ? "" : "" + e;
  if (t && (r = r ? r + " " + t : t), n) {
    for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
    else if (r.length)
      for (var l = i.length, a = 0; (a = r.indexOf(i, a)) >= 0; ) {
        var s = a + l;
        (a === 0 || Tl.includes(r[a - 1])) && (s === r.length || Tl.includes(r[s])) ? r = (a === 0 ? "" : r.substring(0, a)) + r.substring(s + 1) : a = s;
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
      Oi(c), Je(c, o), e.items.clear();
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
    } else be(t[i], n);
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
  var e = El.get(b != null ? b : Ml);
  if (e) return e;
  var t = Gt();
  if (b) {
    var n = Ht();
    Je(n, t);
  }
  return El.set(b != null ? b : Ml, t), t;
}
function gi(e, t, n, r, i, l = null) {
  var a = e, s = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = b;
  if (o) {
    var f = e;
    a = q ? Se(/* @__PURE__ */ ht(f)) : Je(f, Gt());
  }
  q && br();
  var p = null, v = /* @__PURE__ */ sa(() => {
    var x = n();
    return Fl(x) ? x : x == null ? [] : gr(x);
  }), m = /* @__PURE__ */ new Map(), _ = !0;
  function y(x) {
    if ((g.effect.f & 16384) === 0) {
      var k = re ? pt(c) : null;
      try {
        g.pending.delete(x);
        var C = w(v);
        g.fallback = p, Pu(g, C, a, t, r), p !== null && (C.length === 0 ? (p.f & 33554432) === 0 ? cr(p) : (p.f ^= qt, $n(p, null, a)) : vn(p, () => {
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
        (R = x) !== null && R !== void 0 || (x = ts(g)), !x.has(k) && !Cu(g, k) && be(k);
      }
      k = C;
    }
  }
  var g = {
    effect: $r(() => {
      var x = w(v), k = x.length;
      let C = !1;
      q && Ei(a) === "[!" != (k === 0) && (a = tr(), Se(a), Ne(!1), C = !0);
      for (var R = /* @__PURE__ */ new Set(), O = T, I = ya(), Q = 0; Q < k; Q += 1) {
        q && it(F) === 8 && Vt(F) === "]" && (a = F, C = !0, Ne(!1));
        var oe = x[Q], V = r(oe, Q);
        if (0)
          var Z;
        var K = _ ? null : s.get(V);
        K ? (K.v && or(K.v, oe), K.i && or(K.i, Q), I && O.unskip_effect(K.e)) : (K = Nu(s, _ ? a : Al(), oe, V, Q, i, t, n), _ || (K.e.f |= qt, I && O.unskip_new_effect(K.e)), s.set(V, K)), R.add(V);
      }
      if (k === 0 && l && !p && (_ ? p = Ee(() => l(a)) : (p = Ee(() => l(Al())), p.f |= qt, I && O.unskip_new_effect(p))), I && p !== null && (k === 0 ? O.unskip_effect(p) : O.skip_effect(p)), k > R.size && Ds("", "", ""), q && k > 0 && Se(tr()), !_)
        if (m.set(O, R), I) {
          for (const [pe, Ge] of s) R.has(pe) || O.skip_effect(Ge.e);
          O.oncommit(y), O.ondiscard(u);
        } else y(O);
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
  var l = (r & 8) !== 0, a = t.length, s = e.items, o = kn(e.effect.first), c, f = null, p, v = [], m = [], _, y, u, h;
  if (l) {
    for (h = 0; h < a; h += 1)
      if (_ = t[h], y = i(_, h), u = s.get(y).e, (u.f & 33554432) === 0) {
        var g, x;
        (g = u.nodes) === null || g === void 0 || (g = g.a) === null || g === void 0 || g.measure(), ((x = p) !== null && x !== void 0 ? x : p = /* @__PURE__ */ new Set()).add(u);
      }
  }
  for (h = 0; h < a; h += 1) {
    if (_ = t[h], y = i(_, h), u = s.get(y).e, e.outrogroups !== null) for (const we of e.outrogroups)
      we.pending.delete(u), we.done.delete(u);
    if ((u.f & 8192) !== 0 && (cr(u), l)) {
      var k, C;
      (k = u.nodes) === null || k === void 0 || (k = k.a) === null || k === void 0 || k.unfix(), ((C = p) !== null && C !== void 0 ? C : p = /* @__PURE__ */ new Set()).delete(u);
    }
    if ((u.f & 33554432) !== 0)
      if (u.f ^= qt, u === o) $n(u, null, n);
      else {
        var R = f ? f.next : o;
        u === e.effect.last && (e.effect.last = u.prev), u.prev && (u.prev.next = u.next), u.next && (u.next.prev = u.prev), ze(e, f, u), ze(e, u, R), $n(u, R, n), f = u, v = [], m = [], o = kn(f.next);
        continue;
      }
    if (u !== o) {
      if (c !== void 0 && c.has(u)) {
        if (v.length < m.length) {
          var O = m[0], I;
          f = O.prev;
          var Q = v[0], oe = v[v.length - 1];
          for (I = 0; I < v.length; I += 1) $n(v[I], O, n);
          for (I = 0; I < m.length; I += 1) c.delete(m[I]);
          ze(e, Q.prev, oe.next), ze(e, f, Q), ze(e, oe, O), o = O, f = oe, h -= 1, v = [], m = [];
        } else
          c.delete(u), $n(u, o, n), ze(e, u.prev, u.next), ze(e, u, f === null ? e.effect.first : f.next), ze(e, f, u), f = u;
        continue;
      }
      for (v = [], m = []; o !== null && o !== u; ) {
        var V;
        ((V = c) !== null && V !== void 0 ? V : c = /* @__PURE__ */ new Set()).add(o), m.push(o), o = kn(o.next);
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
    var K = [];
    if (c !== void 0)
      for (u of c) (u.f & 8192) === 0 && K.push(u);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && K.push(o), o = kn(o.next);
    var pe = K.length;
    if (pe > 0) {
      var Ge = (r & 4) !== 0 && a === 0 ? n : null;
      if (l) {
        var Re, mt;
        for (h = 0; h < pe; h += 1) {
          var pn, wt = (pn = K[h].nodes) === null || pn === void 0 ? void 0 : pn.a;
          wt == null || wt.measure(), wt == null || wt.capture_size();
        }
        for (h = 0; h < pe; h += 1) (Re = K[h].nodes) === null || Re === void 0 || (Re = Re.a) === null || Re === void 0 || Re.set_position();
        for (h = 0; h < pe; h += 1) (mt = K[h].nodes) === null || mt === void 0 || (mt = mt.a) === null || mt === void 0 || mt.set_transform();
      }
      Au(e, K, Ge);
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
function $n(e, t, n) {
  if (e.nodes)
    for (var r = e.nodes.start, i = e.nodes.end, l = t && (t.f & 33554432) === 0 ? t.nodes.start : n; r !== null; ) {
      var a = /* @__PURE__ */ rt(r);
      if (Ut(l, r), r === i) return;
      r = a;
    }
}
function ze(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function Ot(e, t, n, r, i, l) {
  var a = e[ii];
  if (q || a !== n || a === void 0 || re && b !== null) {
    var s = Eu(n, r, l);
    (!q || s !== Sr(e, "class")) && (s == null ? Ta(e, "class") : t ? e.className = s : ka(e, "class", s)), e[ii] = n;
  } else if (l && i !== l) for (var o in l) {
    var c = !!l[o];
    (i == null || c !== !!i[o]) && jo(e, o, c);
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
    e[Tn] = n, Et(n), Ia();
  }
}
function Cl(e, t) {
  var n = Ui(e);
  n.value === (n.value = t != null ? t : void 0) || b == null && typeof t == "string" && e.value === t || Oo(e, t);
}
function Lu(e, t) {
  var n = Ui(e);
  n.checked !== (n.checked = t != null ? t : void 0) && Ro(e, t);
}
function Dt(e, t, n, r) {
  var i = Ui(e);
  if (q && (i[t] = Sr(e, t), t === "src" || t === "srcset" || t === "href" && Li(e) === Ru)) {
    r || ju(e, t, n != null ? n : "");
    return;
  }
  var l = i[t];
  l !== (i[t] = n) && (n == null ? Ta(e, t) : typeof n != "string" && qu(e).has(t) ? e[t] = n : q && (typeof n == "number" || typeof n == "boolean") && l === String(n) || ka(e, t, n));
}
function Ui(e) {
  var t;
  return (t = e[ri]) !== null && t !== void 0 ? t : e[ri] = {
    [Iu]: Li(e).includes("-"),
    [Ou]: b == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var Pl = /* @__PURE__ */ new Map(), zu = /* @__PURE__ */ new Set();
function qu(e) {
  if (b) return zu;
  var t = Sr(e, "is"), n = t || Li(e), r = Pl.get(n);
  if (r) return r;
  r = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && Pl.set(n, r);
  for (var i, l = e, a = Element.prototype; a !== l; ) {
    i = Ts(l);
    for (var s in i) i[s].set && s !== "innerHTML" && s !== "textContent" && s !== "innerText" && r.add(s);
    l = Ul(l);
  }
  return r;
}
function ju(e, t, n) {
  var r;
}
function mi(e, t) {
  return e === t || b != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function Nl(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function Bu(e, t) {
  if (b != null) return !0;
  var n = Nl(e.srcset), r = Nl(t);
  return r.length === n.length && r.every(([i, l], a) => l === n[a][1] && (mi(n[a][0], i) || mi(i, n[a][0])));
}
function ns(e, t, n = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Xo(e, "input", async (i) => {
    var l = i ? e.defaultValue : e.value;
    if (l = Vr(e) ? Yr(l) : l, n(l), T !== null && r.add(T), await ou(), l !== (l = t())) {
      var a, s = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (a = l) !== null && a !== void 0 ? a : "", o !== null) {
        var f = e.value.length;
        s === o && o === c && f > c ? (e.selectionStart = f, e.selectionEnd = f) : (e.selectionStart = s, e.selectionEnd = Math.min(o, f));
      }
    }
  }), (q && e.defaultValue !== e.value || Ar(t) == null && e.value) && (n(Vr(e) ? Yr(e.value) : e.value), T !== null && r.add(T)), ji(() => {
    var i = t();
    e === document.activeElement && r.has(X) || Vr(e) && i === Yr(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i != null ? i : "");
  });
}
function Vr(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Yr(e) {
  return e === "" ? null : +e;
}
var rs, nn = /* @__PURE__ */ new WeakMap(), _r = /* @__PURE__ */ new WeakMap(), Xr = /* @__PURE__ */ new WeakMap(), Il = /* @__PURE__ */ new WeakSet(), is = class {
  constructor(e) {
    Ci(this, Il), j(this, nn, /* @__PURE__ */ new WeakMap()), j(this, _r, void 0), j(this, Xr, void 0), H(Xr, this, e);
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
J(is, "entries", /* @__PURE__ */ new WeakMap());
function Qr(e, t) {
  return e === t || (e == null ? void 0 : e[Fn]) === t;
}
function Cr(e = Ai(), t, n, r) {
  var i = ce.r, l = D;
  return Ho(() => {
    var a, s;
    return ji(() => {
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
function Ju(e) {
  let t;
  return ls(e, (n) => t = n)(), t;
}
var wi = /* @__PURE__ */ Symbol("unmounted");
function Ku(e, t, n) {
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
  return e && wi in n ? Ju(e) : w(i.source);
}
function Gu() {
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
    j(this, Pt, void 0), j(this, Fe, void 0);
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
    H(Fe, this, e.hydrate ? Su(e.component, a) : Yt(e.component, a)), !U && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && Ni(), H(Pt, this, l.$$events);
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
      $u(d(Fe, this));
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
}, Uu;
typeof HTMLElement == "function" && (Uu = class extends HTMLElement {
  constructor(e, t, n) {
    super(), J(this, "$$ctor", void 0), J(this, "$$s", void 0), J(this, "$$c", void 0), J(this, "$$cn", !1), J(this, "$$d", {}), J(this, "$$r", !1), J(this, "$$p_d", {}), J(this, "$$l", {}), J(this, "$$l_u", /* @__PURE__ */ new Map()), J(this, "$$me", void 0), J(this, "$$shadowRoot", null), this.$$ctor = e, this.$$s = t, n && (this.$$shadowRoot = this.attachShadow(n));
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
          const l = ba("slot");
          r !== "default" && (l.name = r), ee(i, l);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = Vu(this);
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
      }), this.$$me = Ko(() => {
        ji(() => {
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
function Vu(e) {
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
  const a = /* @__PURE__ */ jt(() => Xu(w(r)));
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
    const y = w(a)[_];
    if (y) {
      o();
      try {
        y.run();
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
  $t(() => (window.addEventListener("keydown", f), () => window.removeEventListener("keydown", f)));
  var p = Ya(), v = Bn(p), m = (_) => {
    var y = tc(), u = A(y), h = $(u, 2), g = A(h);
    pr(g), Cr(g, (k) => L(l, k), () => w(l));
    var x = $(g, 2);
    gi(x, 23, () => w(a), (k) => k.id, (k, C, R) => {
      var O = Zu(), I = A(O);
      let Q;
      var oe = A(I), V = St(oe, !0), Z = $(oe, 2), K = (pe) => {
        var Ge = Qu(), Re = St(Ge, !0);
        Ve(() => Le(Re, w(C).keywords)), ee(pe, Ge);
      };
      Ye(Z, (pe) => {
        w(C).keywords && pe(K);
      }), M(I), M(O), Ve(() => {
        Q = Ot(I, 1, "cp-item svelte-43etrz", null, Q, { active: w(R) === w(i) }), Dt(I, "aria-selected", w(R) === w(i)), Le(V, w(C).title);
      }), pu("mouseenter", I, () => L(i, w(R), !0)), z("click", I, () => c(w(R))), ee(k, O);
    }, (k) => {
      var C = ec();
      ee(k, C);
    }), M(x), Ie(2), M(h), M(y), z("click", u, o), z("input", g, () => L(i, 0)), ns(g, () => w(r), (k) => L(r, k)), ee(_, y);
  };
  Ye(v, (_) => {
    w(n) && _(m);
  }), ee(e, p), qn();
}
hn(["click", "input"]);
var Vi = Du([]), rc = 0;
function ql(e, t, n) {
  return new Promise((r) => {
    Vi.update((i) => [...i, {
      id: ++rc,
      type: e,
      message: t,
      defaultValue: n,
      resolve: r
    }]);
  });
}
function ic(e) {
  Vi.update((t) => {
    const [, ...n] = t, r = t[0];
    return r && r.resolve(e), n;
  });
}
var lc = /* @__PURE__ */ fe('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), ac = /* @__PURE__ */ fe('<div class="cm-overlay svelte-t7iaem" role="dialog" aria-modal="true"><button class="cm-backdrop svelte-t7iaem" aria-label="Đóng"></button> <div class="cm-box svelte-t7iaem" role="document" tabindex="-1"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div></div>');
function sc(e, t) {
  zn(t, !0);
  const n = () => Ku(Vi, "$confirmQueue", r), [r, i] = Gu();
  let l = /* @__PURE__ */ ae(""), a = /* @__PURE__ */ ae(void 0);
  const s = /* @__PURE__ */ jt(() => {
    var u;
    return (u = n()[0]) !== null && u !== void 0 ? u : null;
  }), o = /* @__PURE__ */ jt(() => {
    var u;
    return ((u = w(s)) === null || u === void 0 ? void 0 : u.type) === "prompt";
  });
  $t(() => {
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
  var m = Ya(), _ = Bn(m), y = (u) => {
    var h = ac(), g = A(h), x = $(g, 2), k = A(x), C = St(k, !0), R = $(k, 2), O = (V) => {
      var Z = lc();
      pr(Z), Cr(Z, (K) => L(a, K), () => w(a)), ns(Z, () => w(l), (K) => L(l, K)), ee(V, Z);
    };
    Ye(R, (V) => {
      w(o) && V(O);
    });
    var I = $(R, 2), Q = A(I), oe = $(Q, 2);
    M(I), M(x), M(h), Ve(() => {
      Dt(h, "aria-label", w(s).message), Le(C, w(s).message);
    }), z("click", g, p), z("keydown", x, v), z("click", Q, p), z("click", oe, f), ee(u, h);
  };
  Ye(_, (u) => {
    w(s) && u(y);
  }), ee(e, m), qn(), i();
}
hn(["click", "keydown"]);
var oc = /* @__PURE__ */ fe("<!> <!> <!>", 1);
function uc(e) {
  var t = oc(), n = Bn(t);
  var r = $(n, 2);
  nc(r, {});
  var i = $(r, 2);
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
function yi(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return rn(e);
  if (Array.isArray(e)) return e.map((n) => yi(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [r, i] of Object.entries(e))
      vc(r) || (n[r] = yi(i, t + 1));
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
  return e.tool != null && (t.tool = rn(String(e.tool))), e.result != null && (t.result = rn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = yi(e.args)), e.model != null && (t.model = rn(String(e.model))), e.sessionId != null && (t.sessionId = rn(String(e.sessionId))), t;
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
var bi = 280, ki = 560, ss = 360, jl = "jarvis_side_panel_width", Bl = "jarvis_side_panel_open", xi = /* @__PURE__ */ new Set();
function wc(e, t, n, r) {
  try {
    const i = Number(localStorage.getItem(e));
    if (Number.isFinite(i) && i >= n && i <= r) return i;
  } catch (i) {
  }
  return t;
}
function yc(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function bc() {
  const e = xt({
    rightPanelOpen: yc(Bl, !1),
    rightPanelWidth: wc(jl, ss, bi, ki),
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
      localStorage.setItem(jl, String(e.rightPanelWidth)), localStorage.setItem(Bl, String(e.rightPanelOpen));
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
      e.rightPanelWidth = Math.min(ki, Math.max(bi, Math.round(r))), n(), t();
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
var ne = bc();
function os(e) {
  return xi.add(e), () => xi.delete(e);
}
function kc() {
  return { ...ne.state };
}
var xc = {
  min: bi,
  max: ki,
  default: ss
}, Sc = /* @__PURE__ */ fe("<span>Dừng</span> 🛑", 1), $c = /* @__PURE__ */ fe('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), Tc = /* @__PURE__ */ fe('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function Ec(e, t) {
  zn(t, !0);
  let n = /* @__PURE__ */ ae(null), r = /* @__PURE__ */ jt(() => ne.state.composerSending);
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
  $t(() => {
    var u, h;
    if (w(n)) {
      try {
        w(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (g) {
      }
      i(), (u = (h = window).updateTokenCount) === null || u === void 0 || u.call(h);
    }
  }), $t(() => {
    const u = (h) => {
      const g = h.detail;
      typeof g != "string" || !w(n) || (w(n).value = g, w(n).focus(), l());
    };
    return window.addEventListener("jarvis:composer-set-text", u), () => window.removeEventListener("jarvis:composer-set-text", u);
  }), $t(() => {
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
  var c = Tc(), f = A(c);
  Cr(f, (u) => L(n, u), () => w(n));
  var p = $(f, 2);
  let v;
  var m = A(p), _ = (u) => {
    var h = Sc();
    Ie(), ee(u, h);
  }, y = (u) => {
    var h = $c();
    Ie(2), ee(u, h);
  };
  Ye(m, (u) => {
    w(r) ? u(_) : u(y, -1);
  }), M(p), M(c), Ve(() => v = Ot(p, 1, "svelte-1wgvafh", null, v, { "send-danger": w(r) })), z("input", f, l), z("keydown", f, a), z("click", p, s), ee(e, c), qn();
}
hn([
  "input",
  "keydown",
  "click"
]);
var Mc = /* @__PURE__ */ fe('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú">🗑️</button></div></div>', 1), Wl = /* @__PURE__ */ fe("<li><code> </code> </li>"), Ac = /* @__PURE__ */ fe('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), Cc = /* @__PURE__ */ fe('<div class="agent-result"> </div>'), Pc = /* @__PURE__ */ fe('<button class="link-btn">xoá</button>'), Nc = /* @__PURE__ */ fe('<li class="muted">Chưa có bước nào.</li>'), Ic = /* @__PURE__ */ fe(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), Oc = /* @__PURE__ */ fe('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button></div> <button class="icon-btn panel-close" title="Đóng panel">×</button></div> <!></div>');
function Rc(e, t) {
  zn(t, !0);
  const n = "jarvis_side_notes";
  let r = /* @__PURE__ */ ae(""), i = /* @__PURE__ */ ae(!1), l = /* @__PURE__ */ ae(null), a = /* @__PURE__ */ ae(xt([])), s = /* @__PURE__ */ ae("(12*8+5)/2"), o = /* @__PURE__ */ ae(0), c = /* @__PURE__ */ ae(""), f = /* @__PURE__ */ ae(!1);
  const p = /* @__PURE__ */ jt(() => ne.state.panelTab), v = /* @__PURE__ */ jt(() => ne.state.agentTrace);
  $t(() => {
    const P = () => {
      try {
        var G, te;
        L(f, !!(!((G = window.JarvisAgentChat) === null || G === void 0 || (te = G.isEnabled) === null || te === void 0) && te.call(G)));
      } catch (Me) {
        L(f, !1);
      }
    };
    return P(), window.addEventListener("jarvis:agent-mode", P), () => window.removeEventListener("jarvis:agent-mode", P);
  });
  function m(P) {
    var G, te, Me, He;
    const At = P.currentTarget.checked;
    (G = window.JarvisAgentChat) === null || G === void 0 || (te = G.setEnabled) === null || te === void 0 || te.call(G, At), L(f, !!(!((Me = window.JarvisAgentChat) === null || Me === void 0 || (He = Me.isEnabled) === null || He === void 0) && He.call(Me)));
  }
  $t(() => {
    try {
      L(r, localStorage.getItem(n) || "", !0);
    } catch (P) {
    }
  });
  const _ = /* @__PURE__ */ jt(() => w(r).trim() ? w(r).trim().split(/\s+/).length : 0);
  function y(P) {
    L(r, P.currentTarget.value, !0);
    try {
      localStorage.setItem(n, w(r));
    } catch (G) {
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
      var G, te;
      L(a, ((G = P.listTools) === null || G === void 0 ? void 0 : G.call(P)) || [], !0), L(o, (((te = P.mcpServers) === null || te === void 0 ? void 0 : te.call(P)) || []).length, !0);
    } catch (Me) {
      L(a, [], !0), L(o, 0);
    }
  }
  $t(() => {
    w(p) === "agent" && g();
  });
  async function x() {
    const P = window.JarvisAgent;
    if (!P) {
      L(c, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    L(c, "…");
    const G = await P.runTool("calculate", { expression: w(s) });
    L(c, G.ok ? `= ${G.result.value}` : `Lỗi: ${G.error}`, !0), ne.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: w(s) },
      result: w(c),
      ok: !!G.ok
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
    const G = w(l).parentElement;
    G && ne.setRightPanelWidth(G.getBoundingClientRect().right - P.clientX);
  }
  function O(P) {
    var G, te;
    L(i, !1), (G = (te = P.currentTarget).releasePointerCapture) === null || G === void 0 || G.call(te, P.pointerId);
  }
  var I = Oc();
  Ot(I, 1, "side-panel", null, {}, { open });
  var Q = A(I);
  let oe;
  var V = $(Q, 2), Z = A(V), K = A(Z);
  let pe;
  var Ge = $(K, 2);
  let Re;
  M(Z);
  var mt = $(Z, 2);
  M(V);
  var pn = $(V, 2), wt = (P) => {
    var G = Mc(), te = Bn(G);
    Yo(te);
    var Me = $(te, 2), He = A(Me), At = St(He), _n = $(He, 2), Wn = A(_n), Dn = $(Wn, 2);
    M(_n), M(Me), Ve(() => {
      var Xt;
      Cl(te, w(r)), Le(At, `${(Xt = w(_)) !== null && Xt !== void 0 ? Xt : ""} từ`);
    }), z("input", te, y), z("click", Wn, u), z("click", Dn, h), ee(P, G);
  }, we = (P) => {
    var G = Ic(), te = A(G), Me = A(te), He = A(Me);
    pr(He), Ie(2), M(Me), Ie(2), M(te);
    var At = $(te, 2), _n = A(At), Wn = St(_n), Dn = $(_n, 2), Xt = A(Dn);
    gi(Xt, 17, () => w(a), (Y) => Y.name, (Y, ie) => {
      var ke = Wl(), mn = A(ke), Jn = St(mn, !0), Or = $(mn);
      M(ke), Ve(() => {
        var wn;
        Le(Jn, w(ie).name), Le(Or, ` — ${(wn = w(ie).description) !== null && wn !== void 0 ? wn : ""}`);
      }), ee(Y, ke);
    });
    var _s = $(Xt, 2), gs = (Y) => {
      var ie = Ac();
      ee(Y, ie);
    };
    Ye(_s, (Y) => {
      w(a).length === 0 && Y(gs);
    }), M(Dn), M(At);
    var Pr = $(At, 2), Nr = $(A(Pr), 2), gn = A(Nr);
    pr(gn);
    var ms = $(gn, 2);
    M(Nr);
    var ws = $(Nr, 2), ys = (Y) => {
      var ie = Cc(), ke = St(ie, !0);
      Ve(() => Le(ke, w(c))), ee(Y, ie);
    };
    Ye(ws, (Y) => {
      w(c) && Y(ys);
    }), M(Pr);
    var tl = $(Pr, 2), Ir = A(tl), nl = A(Ir), bs = $(nl), ks = (Y) => {
      var ie = Pc();
      z("click", ie, k), ee(Y, ie);
    };
    Ye(bs, (Y) => {
      w(v).length && Y(ks);
    }), M(Ir);
    var rl = $(Ir, 2), il = A(rl);
    gi(il, 17, () => w(v), Mu, (Y, ie) => {
      var ke = Wl();
      let mn;
      var Jn = A(ke), Or = St(Jn, !0), wn = $(Jn);
      M(ke), Ve((Rr) => {
        mn = Ot(ke, 1, "", null, mn, { err: w(ie).ok === !1 }), Le(Or, w(ie).tool || w(ie).step), Le(wn, ` → ${Rr != null ? Rr : ""}`);
      }, [() => String(w(ie).result).slice(0, 120)]), ee(Y, ke);
    });
    var xs = $(il, 2), Ss = (Y) => {
      var ie = Nc();
      ee(Y, ie);
    };
    Ye(xs, (Y) => {
      w(v).length === 0 && Y(Ss);
    }), M(rl), M(tl), M(G), Ve(() => {
      var Y, ie, ke;
      Lu(He, w(f)), Le(Wn, `Tool đã đăng ký (${(Y = w(a).length) !== null && Y !== void 0 ? Y : ""}) · MCP server: ${(ie = w(o)) !== null && ie !== void 0 ? ie : ""}`), Cl(gn, w(s)), Le(nl, `Trace (${(ke = w(v).length) !== null && ke !== void 0 ? ke : ""}) `);
    }), z("change", He, m), z("input", gn, (Y) => L(s, Y.currentTarget.value, !0)), z("keydown", gn, (Y) => Y.key === "Enter" && x()), z("click", ms, x), ee(P, G);
  };
  Ye(pn, (P) => {
    w(p) === "notes" ? P(wt) : P(we, -1);
  }), M(I), Cr(I, (P) => L(l, P), () => w(l)), Ve(() => {
    var P;
    oe = Ot(Q, 1, "panel-resize-handle", null, oe, { dragging: w(i) }), Dt(Q, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(P = xc.min) !== null && P !== void 0 ? P : ""}px)`), pe = Ot(K, 1, "panel-tab", null, pe, { active: w(p) === "notes" }), Dt(K, "aria-selected", w(p) === "notes"), Re = Ot(Ge, 1, "panel-tab", null, Re, { active: w(p) === "agent" }), Dt(Ge, "aria-selected", w(p) === "agent");
  }), z("pointerdown", Q, C), z("pointermove", Q, R), z("pointerup", Q, O), z("click", K, () => ne.setPanelTab("notes")), z("click", Ge, () => ne.setPanelTab("agent")), z("click", mt, () => ne.setRightPanelOpen(!1)), ee(e, I), qn();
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
function zc(e) {
  var t = Lc(), n = $(A(t), 2), r = $(A(n), 2), i = $(A(r), 6), l = $(A(i), 4), a = A(l), s = A(a);
  s.value = s.__value = "tavily";
  var o = $(s);
  o.value = o.__value = "serper", M(a), M(l), Ie(12), M(i);
  var c = $(i, 2), f = $(c, 4), p = $(A(f), 2), v = A(p);
  v.value = v.__value = "stream";
  var m = $(v);
  m.value = m.__value = "interactions", M(p), M(f);
  var _ = $(f, 2), y = $(A(_), 2), u = A(y);
  u.value = u.__value = "minimal";
  var h = $(u);
  h.value = h.__value = "low";
  var g = $(h);
  g.value = g.__value = "medium";
  var x = $(g);
  x.value = x.__value = "high", M(y), M(_);
  var k = $(_, 2), C = $(A(k), 2), R = A(C);
  R.value = R.__value = "auto", M(C), Ie(2), M(k), Ie(6), M(r), M(n);
  var O = $(n, 2), I = $(A(O), 2), Q = A(I), oe = $(Q, 2);
  Ie(2), M(I), M(O), M(t), z("click", c, () => {
    var V, Z;
    return (V = (Z = window).openKnowledgeModal) === null || V === void 0 ? void 0 : V.call(Z);
  }), z("click", Q, () => {
    var V, Z;
    return (V = (Z = window).openCloudSyncModal) === null || V === void 0 ? void 0 : V.call(Z);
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
function jc(e) {
  var t = qc(), n = Bn(t), r = $(A(n), 2), i = A(r), l = $(i, 2), a = $(l, 2), s = $(a, 6), o = A(s), c = $(o, 2), f = A(c), p = $(f, 2), v = $(p, 2);
  Ie(6), M(c), M(s), M(r), M(n);
  var m = $(n, 10), _ = $(A(m), 2), y = $(A(_), 8), u = $(y, 2);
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
  }), z("click", y, () => {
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
function Bc(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let r;
  for (; r = n.exec(e); ) t.push(r[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function cs(e) {
  const t = Bc(String(e));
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
    const y = `${c}

${p}`;
    let u;
    try {
      u = await n(y);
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
function Jl(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? Yt(Ec, { target: t }) : null;
}
function Kl(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? Yt(zc, { target: t }) : null;
}
function Gl(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? Yt(jc, { target: t }) : null;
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
  }, window.mountJarvisIsland = Dl, window.mountJarvisComposer = Jl, window.mountJarvisSidePanel = Hl, window.mountJarvisSidebar = Kl, window.mountJarvisChatView = Gl;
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
        document.getElementById("sidebar-root") && Kl();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && Gl();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && Jl();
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
  Gl as mountJarvisChatView,
  Jl as mountJarvisComposer,
  Dl as mountJarvisIsland,
  Hl as mountJarvisSidePanel,
  Kl as mountJarvisSidebar
};
