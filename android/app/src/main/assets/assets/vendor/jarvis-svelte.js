var os = Array.isArray, Pa = Array.prototype.indexOf, Bn = Array.prototype.includes, Lr = Array.from, bl = Object.keys, Rr = Object.defineProperty, Zt = Object.getOwnPropertyDescriptor, Ba = Object.getOwnPropertyDescriptors, Na = Object.prototype, Ia = Array.prototype, us = Object.getPrototypeOf, yl = Object.isExtensible, rn = () => {
};
function Oa(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function cs() {
  var e, t;
  return {
    promise: new Promise((n, r) => {
      e = n, t = r;
    }),
    resolve: e,
    reject: t
  };
}
function Vn(e) {
  "@babel/helpers - typeof";
  return Vn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Vn(e);
}
function La(e, t) {
  if (Vn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || "default");
    if (Vn(r) != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Ra(e) {
  var t = La(e, "string");
  return Vn(t) == "symbol" ? t : t + "";
}
function X(e, t, n) {
  return (t = Ra(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var Zr, Qc = 1 << 24, dt = 1024, ht = 2048, Be = 4096, Di = 8192, vs = 16384, Ki = 32768, wi = 1 << 25, qr = 65536, Zc = 1 << 17, ev = 1 << 18, Nn = 1 << 19, qa = 1 << 20, ln = 1 << 25, kl = 1 << 21, Wi = 1 << 22, on = 1 << 23, ja = 1 << 27, fn = 1 << 26, dr = /* @__PURE__ */ Symbol("$state"), fs = /* @__PURE__ */ Symbol("component"), Da = /* @__PURE__ */ Symbol("legacy props"), Ka = /* @__PURE__ */ Symbol("proxy path"), bi = /* @__PURE__ */ Symbol("attributes"), yi = /* @__PURE__ */ Symbol("class"), Wa = /* @__PURE__ */ Symbol("style"), hr = /* @__PURE__ */ Symbol("text"), Fn = /* @__PURE__ */ Symbol("form reset");
var ki = new class extends Error {
  constructor(...t) {
    super(...t), X(this, "name", "StaleReactionError"), X(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), za = !!(!((Zr = globalThis.document) === null || Zr === void 0) && Zr.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var Ga = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, zt = {}, ye = /* @__PURE__ */ Symbol("uninitialized");
function Ja() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Ha(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function jr(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Fa() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var J = !1;
function He(e) {
  J = e;
}
var Z;
function Re(e) {
  if (e === null)
    throw jr(), zt;
  return Z = e;
}
function Dr() {
  return Re(/* @__PURE__ */ _t(Z));
}
function M(e) {
  if (J) {
    if (/* @__PURE__ */ _t(Z) !== null)
      throw jr(), zt;
    Z = e;
  }
}
function je(e = 1) {
  if (J) {
    for (var t = e, n = Z; t--; ) n = /* @__PURE__ */ _t(n);
    Z = n;
  }
}
function yr(e = !0) {
  for (var t = 0, n = Z; ; ) {
    if (gt(n) === 8) {
      var r, i = (r = _n(n)) !== null && r !== void 0 ? r : "";
      if (i === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (i === "[" || i === "[!" || i.startsWith("[?") || i[0] === "[" && !isNaN(Number(i.slice(1)))) && (t += 1);
    }
    var l = /* @__PURE__ */ _t(n);
    e && Zi(n), n = l;
  }
}
function zi(e) {
  var t;
  if (!e || gt(e) !== 8)
    throw jr(), zt;
  return (t = _n(e)) !== null && t !== void 0 ? t : "";
}
function ds(e) {
  return e === this.v;
}
function hs(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function ps(e) {
  return !hs(e, this.v);
}
function _s(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function Ua(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Va(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Ya() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Xa(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Qa() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Za() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function gs() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function eo() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function to() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function no() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function ro() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var ee = !1, Gi = !1;
var he = !1, tn = [];
function ms() {
  var e = tn;
  tn = [], Oa(e);
}
function Gt(e) {
  if (tn.length === 0 && !Un) {
    var t = tn;
    queueMicrotask(() => {
      t === tn && ms();
    });
  }
  tn.push(e);
}
function io() {
  for (; tn.length > 0; ) ms();
}
var lo = ~(ht | Be | dt);
function Ee(e, t) {
  e.f = e.f & lo | t;
}
function ir(e) {
  (e.f & 512) !== 0 || e.edges === null ? Ee(e, dt) : Ee(e, Be);
}
var me = null;
function Cn(e) {
  me = e;
}
function dn(e, t = !1, n) {
  me = {
    p: me,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: Y,
    l: Gi && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function hn(e) {
  var t = me, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n) zs(r);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, me = t.p, 0)
    var i;
  return Ji(e);
}
function Ji(e = {}) {
  return Rr(e, fs, { value: !0 }), e;
}
function lr() {
  return !Gi || me !== null && me.l === null;
}
var k = null;
function ws(e) {
  k = e;
}
var kr = 0, pr = [];
function Bt(e) {
  var t = k;
  return k = e, kr += 1, J && e !== null && (He(!1), pr.push(kr)), t;
}
function Nt(e) {
  pr[pr.length - 1] === kr && (pr.pop(), He(!0)), kr -= 1, k = e;
}
function bs(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function Hi(e, t) {
  bs(e, t), t.add(e);
}
function F(e, t, n) {
  bs(e, t), t.set(e, n);
}
function $(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function Q(e, t, n) {
  return e.set($(e, t), n), n;
}
function f(e, t) {
  return e.get($(e, t));
}
function so(e, t, n, r) {
  var i = Y, l = t.map(lr() ? Fi : ks);
  if (!ee) {
    r(l);
    return;
  }
  var s = e.filter((v) => !v.settled);
  if (s.length > 0) {
    var a = ao(), o = ys();
    (s.length === 1 ? s[0].promise : Promise.all(s.map((v) => v.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        a(s[0].run.get_batch());
        try {
          c();
        } catch (v) {
          vt(v, i);
        }
        Si();
      }
    }).finally(o);
  } else c();
  function c() {
    if (!e.some((d) => d.failed)) {
      if (n.length === 0) {
        r(l);
        return;
      }
      var v = n.map((d) => /* @__PURE__ */ co(d)), h = null;
      Gr(() => {
        for (var d of v) if (vo(d)) {
          p(d);
          return;
        }
        h !== null ? P.revalidate_branch(h) : h = Ke(() => {
          try {
            r([...l, ...v]);
          } catch (g) {
            vt(g, i);
          }
        });
      }, qr);
    }
  }
}
function ao() {
  var e = Y, t = U, n = me, r = P, i = he ? k : null;
  if (0) var l;
  return function(a = r) {
    pt(e), Fe(t), Cn(n), he && ws(i), a !== null && (e.f & 16384) === 0 && Je(a).activate();
  };
}
var oo = !1;
function Si(e = !0) {
  oo = !1, pt(null), Fe(null), Cn(null), he && ws(null), e && (P == null || P.deactivate());
}
var uo = null;
function ys() {
  var e = Y, t = e.b, n = Je(P);
  return n.increment(e), t == null || t.update_effect_pending(1), () => {
    t == null || t.update_effect_pending(-1), Je(n).decrement(e);
  };
}
function Je(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function Fi(e) {
  var t = 2 | ht;
  return Y !== null && (Y.f |= Nn), {
    ctx: me,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: ds,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: ye,
    wv: 0,
    parent: Y,
    ac: null
  };
}
var ut = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function co(e, t, n, r) {
  var i = Zn(ye);
  i.f |= Wi;
  var l = /* @__PURE__ */ new Set(), s = uo, a = s && P, o = s && [];
  function c(v = !1) {
    var h = o;
    if (h !== null) {
      o = v ? null : [], v && (a = null);
      for (const d of h) d();
    }
  }
  return Zo(() => {
    var v, h = Y, d = cs();
    try {
      var g = e();
      if (g === ye) return;
      var _ = Promise.resolve(g), b = Se == null ? void 0 : Se.signal;
      _.then((T) => {
        Si(), b != null && b.aborted || d.resolve(T);
      }, (T) => {
        Si(), !(b != null && b.aborted || T === ki && s === null) && d.reject(T === ki ? ut : T);
      });
    } catch (T) {
      d.reject(T);
    }
    var u = P, m = ys();
    (v = u.async_deriveds.get(h)) === null || v === void 0 || v.reject(ut), l.add(d), u.async_deriveds.set(h, d);
    const w = (T, S = void 0) => {
      if (o !== null && S !== ut) {
        var I;
        if ((I = a) !== null && I !== void 0 || (a = u), Je(u) !== Je(a)) {
          o.push(() => {
            var K = (h.f & 16384) !== 0 || (u.linked ? u.async_deriveds.get(h) !== d : !Je(u).linked);
            w(T, K ? ut : S);
          });
          return;
        }
      }
      if (m(), l.delete(d), S) {
        if (o !== null && a !== null && (l.size > 0 || S === ut) && Je(a) === Je(u) && Je(u).async_deriveds.get(h) === d) {
          a = null, c();
          return;
        } else if (S === ut) return;
      }
      var W = i.equals(T) && !S && (i.f & 8388608) === 0;
      Je(u).capture(i, S != null ? S : T, W, !!S), s !== null && (s.switch(u), s.continued.push(() => c(!0)), s = null), r == null || r(S), r = void 0;
    };
    d.promise.then(w, (T) => w(null, T || "unknown"));
  }), el(() => {
    r == null || r(ut), r = void 0;
    for (const v of l) v.reject(ut);
    o !== null && queueMicrotask(() => c(!0));
  }), i;
}
function vo(e) {
  var t;
  return ((t = B == null ? void 0 : B.get(e)) !== null && t !== void 0 ? t : e).v === ye;
}
// @__NO_SIDE_EFFECTS__
function Wt(e) {
  const t = /* @__PURE__ */ Fi(e);
  return ee || Ys(t), t;
}
// @__NO_SIDE_EFFECTS__
function ks(e) {
  const t = /* @__PURE__ */ Fi(e);
  return t.equals = ps, t;
}
function fo(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) Ne(t[n]);
  }
}
function Kr(e) {
  var t = Y, n = e.parent;
  if (!wt && n !== null && e.v !== ye && (n.f & 24576) !== 0)
    return Ja(), ir(e), e.v;
  pt(n);
  var r = Qn;
  try {
    return fo(e), ta(e);
  } finally {
    pt(t);
  }
}
function Yn(e) {
  var t = e;
  if (Fr(t)) {
    var n = se == null ? void 0 : se.records, r = n == null ? void 0 : n.get(t);
    r !== void 0 && Br(r.deps, r.dv) ? (n.delete(t), ia(t, r)) : Kr(t);
  }
}
function Sr(e) {
  var t = pe, n = t.get(e);
  if (n !== void 0 || ke !== null && (e.f & 512) === 0 && (n = su(e), n !== void 0))
    return n;
  var r = tr, i = se, l = B.get(e), s = l != null ? l : e, a = l === void 0 ? (e.f & fn) !== 0 : l.assigned, o = i.get_record(e);
  if (a && !ll((o != null ? o : e).deps, s.wv)) n = s;
  else if (o !== void 0 && Br(o.deps, o.dv)) n = o;
  else if (l === void 0 && !a && e.dv !== null && Br(e.deps, e.dv)) n = e;
  else {
    var c, v;
    Kr(e), n = (c = (v = i.records) === null || v === void 0 ? void 0 : v.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : ke !== null && au(e, n, r), n;
}
function ho(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), al(n), n.fn !== null && (n.teardown = rn), ol(n), nl(n);
    }
  }
}
function Ss(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && Pn(t);
}
var xs, $e = null, en = null, P = null, _r = null, V = null;
function xi(e) {
  V = e;
}
function Wr(e) {
  var t = V = {
    reverted_values: new Map(V == null ? void 0 : V.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: V
  };
  for (const [n, r] of e != null ? e : []) t.reverted_values.set(n, r);
  return t;
}
function Ts(e) {
  for (var t = V; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var B = null, pe = null, se = null, Ti = null, gr = /* @__PURE__ */ new Set(), un = /* @__PURE__ */ new Set(), Un = !1, Xn = null, xr = null, $s = 0;
var Xt = null, ei = 0, po = 1, Tr = null, $i = /* @__PURE__ */ new WeakMap(), ti = /* @__PURE__ */ new WeakMap(), Le = /* @__PURE__ */ new WeakMap(), $t = /* @__PURE__ */ new WeakMap(), Gn = /* @__PURE__ */ new WeakMap(), Mt = /* @__PURE__ */ new WeakMap(), kt = /* @__PURE__ */ new WeakMap(), Tn = /* @__PURE__ */ new WeakMap(), kn = /* @__PURE__ */ new WeakMap(), ni = /* @__PURE__ */ new WeakMap(), Kn = /* @__PURE__ */ new WeakMap(), D = /* @__PURE__ */ new WeakSet(), It = class Es {
  constructor() {
    Hi(this, D), X(this, "id", po++), X(this, "started", !1), X(this, "linked", !0), X(this, "prev", null), X(this, "next", null), X(this, "async_deriveds", /* @__PURE__ */ new Map()), X(this, "current", /* @__PURE__ */ new Map()), X(this, "previous", /* @__PURE__ */ new Map()), X(this, "records", null), X(this, "folded", []), F(this, $i, /* @__PURE__ */ new Map()), F(this, ti, /* @__PURE__ */ new Map()), F(this, Le, /* @__PURE__ */ new Map()), F(this, $t, []), F(this, Gn, null), F(this, Mt, /* @__PURE__ */ new Map()), F(this, kt, []), F(this, Tn, /* @__PURE__ */ new Set()), F(this, kn, /* @__PURE__ */ new Set()), X(this, "is_fork", !1), X(this, "merged", null), X(this, "merge_requests", /* @__PURE__ */ new Set()), F(this, ni, !1), F(this, Kn, !1), en === null ? $e = en = this : (en.next = this, this.prev = en), en = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if ($(D, this, Jn).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!ee) return !1;
    for (var r = t; r !== null && r !== n; r = r.parent)
      if ($(D, this, Jn).call(this, r) || (r.f & 16512) === 128 && r.b.is_pending) return !1;
    return r === n;
  }
  is_boundary_ready(t) {
    if (!ee) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || $(D, this, Jn).call(this, n)) return !1;
    for (var r = $e; r !== null; r = r.next)
      if (!(r !== this && !f(ni, r))) {
        for (const i of f(Le, r).keys()) if (this.is_blocked_by(i, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    f(Tn, this).add(t), f(kn, this).delete(t);
  }
  unskip_effect(t) {
    (f(Tn, this).delete(t) || !f(kn, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((n) => f(Tn, n).has(t)))) && this.revalidate_branch(t), f(kn, this).add(t);
  }
  unskip_new_effect(t) {
    f(kn, this).add(t);
  }
  revalidate_branch(t) {
    for (var n = t.first; n !== null; n = n.next) {
      var r = n.f;
      (r & 24576) === 0 && !$(D, this, Jn).call(this, n) && ((r & 131168) === 0 && n.fn !== null && this.schedule(n, Be), this.revalidate_branch(n));
    }
  }
  capture(t, n, r, i = !1, l = null) {
    var s = this.previous.get(t), a = xo(this, t);
    s === void 0 && (s = a == null ? void 0 : a.previous.get(t), s === void 0 && (t.v !== ye || (t.f & 4194306) === 0) && (s = {
      v: t.v,
      wv: t.wv,
      e: (t.f & on) !== 0,
      assigned: (t.f & fn) !== 0
    }), s !== void 0 && this.previous.set(t, s)), wt ? Ts(t) : s !== void 0 && (V == null || V.reverted_values.set(t, s), V == null || V.derived_cache.clear());
    var o = {
      v: n,
      wv: r ? t.wv : il(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & Wi) !== 0
    };
    if (this.current.set(t, o), mr) {
      var c;
      ((c = St) !== null && c !== void 0 ? c : St = /* @__PURE__ */ new Set()).add(t);
    }
    B == null || B.set(t, o), r && Hr(), pe == null || pe.delete(t), !this.is_fork && a !== null && a.previous.set(t, o), !this.is_fork && !r && a === null && To(t, o), r || (Xt = null, ei = 0, this.mark(t, ht, l), Xt = null, Nl && Qn.size > 0 && Mo === 0 && Ao());
  }
  deactivate() {
    P = _r = B = pe = se = null;
  }
  flush() {
    var t = Wr(this.previous);
    try {
      if ($(D, this, xl).call(this), gr.size > 0) for (const n of gr)
        gr.delete(n), n.linked && !f(Kn, n) && $(D, n, xl).call(n);
    } finally {
      $s = 0, Ti = null, Xn = null, xr = null, V = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    $(D, this, Cs).call(this, f(ti, this));
    for (const n of this.async_deriveds.values()) n.reject(ut);
    $(D, this, Er).call(this), (t = f(Gn, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    ee && (Q(ni, this, !0), $(D, this, bo).call(this), this.linked && this.prev !== null && $(D, this, yo).call(this));
  }
  increment(t) {
    var n;
    if (ee) {
      var r = (n = f(Le, this).get(t)) !== null && n !== void 0 ? n : 0;
      f(Le, this).set(t, r + 1);
    }
  }
  decrement(t) {
    ee && (f($t, this).push(t), !f(Kn, this) && (Q(Kn, this, !0), Gt(() => {
      Q(Kn, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    f($i, this).set(t, Ge != null && Ge.size ? Ge : null);
  }
  ondiscard(t) {
    f(ti, this).set(t, Ge != null && Ge.size ? Ge : null);
  }
  settled() {
    var t;
    return ((t = f(Gn, this)) !== null && t !== void 0 ? t : Q(Gn, this, cs())).promise;
  }
  static ensure() {
    if (P === null) {
      const t = P = new Es();
      _r === null && !Un && Gt(() => {
        t.started || t.flush();
      });
    }
    return P;
  }
  activate() {
    if (P = this, se = this, Tr !== this.id && (Tr = null), !ee) {
      B = pe = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      B = pe = null;
      return;
    }
    B = new Map(this.current), pe = /* @__PURE__ */ new Map();
    for (let t = $e; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && $(D, t, As).call(t, this)) this.folded.push(t);
        else for (const [n, r] of t.previous) !B.has(n) && ((n.f & 2) !== 0 || !n.equals(r.v)) && B.set(n, r);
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
      var l = lr(), s = i.length;
      if (ei += s, ei > 1e5 && Xt === null && (Xt = /* @__PURE__ */ new Set()), Xt !== null) {
        if (Xt.has(t)) return;
        Xt.add(t);
      }
      for (var a = 0; a < s; a++) {
        var o = i[a], c = o.f;
        if (!(!l && o === Y)) {
          var v = (c & ht) === 0;
          if (Nl && (c & 131072) !== 0)
            this.is_fork || (v && Ee(o, n), Qn.add(o));
          else if ((c & 2) !== 0) {
            v && Ee(o, n);
            var h = o;
            pe == null || pe.delete(h), this.mark(h, Be, r);
          } else if (v) {
            var d = o;
            (c & 16) !== 0 && qe !== null && (Ee(d, n), qe.add(d)), r !== null ? (Ee(d, n), r.push(d)) : this.schedule(d, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (Ti = t, se !== null && se !== this && t !== U) {
      $(D, this, $r).call(this, t, (t.f & 2097152) !== 0 ? n : Be);
      return;
    }
    if (_r !== this && U === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        $(D, this, $r).call(this, t, Be);
        return;
      }
      n = Be;
    }
    $(D, this, Ps).call(this, t, n);
  }
};
xs = It;
function Sl() {
  if (!ee) return !1;
  if (this.is_fork) return !0;
  for (const e of f(Le, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function Jn(e) {
  return f(Tn, this).has(e) || (e.f & 33554432) !== 0 && !f(kn, this).has(e);
}
function _o() {
  var e = [];
  for (const i of f(kt, this))
    if (!((i.f & 16384) !== 0 || (i.f & 6144) === 0)) {
      for (var t = i, n = !1; t.parent !== null; ) {
        t = t.parent;
        var r = t.f;
        if ((r & 96) !== 0) {
          if ((r & 1024) === 0) {
            n = !0;
            break;
          }
          t.f ^= dt;
        }
      }
      n || e.push(t);
    }
  return Q(kt, this, []), e;
}
function xl() {
  for (var e = this; e !== null; ) e = $(D, e, go).call(e);
}
function go() {
  var e;
  if (P = _r = this, f($t, this).length > 0) {
    for (const u of f($t, this)) {
      var t, n = (t = f(Le, this).get(u)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? f(Le, this).delete(u) : f(Le, this).set(u, n - 1);
    }
    f($t, this).length = 0;
  }
  if (V == null || V.derived_cache.clear(), ee && this.started && Tr !== this.id && $(D, this, Ms).call(this, this.current.keys()), this.started = !0, Tr = this.id, f(Mt, this).size > 0) {
    for (const [u, m] of f(Mt, this)) $(D, this, Ps).call(this, u, m);
    f(Mt, this).clear();
  }
  this.activate();
  for (var r = Xn = [], i = [], l = xr = []; f(kt, this).length > 0; ) {
    $s++ > 1e3 && ($(D, this, Er).call(this), ko());
    for (const u of $(D, this, _o).call(this)) try {
      $(D, this, mo).call(this, u, r, i);
    } catch (m) {
      throw Ei(u, !0), $(D, this, Sl).call(this) || this.discard(), m;
    }
    if (f(kt, this).length > 0) {
      for (const u of i) f(kt, this).push(u);
      for (const u of r) f(kt, this).push(u);
      i.length = 0, r.length = 0;
    }
  }
  if (P = null, l.length > 0) {
    var s = xs.ensure();
    for (const u of l) (u.f & 1024) === 0 && s.schedule(u, Be);
  }
  if (Xn = null, xr = null, this.merge_requests.size > 0) {
    const u = Array.from(this.merge_requests, Je).filter((m) => m !== this && m.linked && !m.is_fork).sort((m, w) => m.id - w.id);
    if (this.merge_requests.clear(), u.length > 0) {
      $(D, this, wn).call(this, i), $(D, this, wn).call(this, r);
      for (var a = this, o = u.length; o--; ) {
        var c = u[o];
        c !== a && ($(D, c, Tl).call(c, a), a = c);
      }
      return a;
    }
  }
  if ($(D, this, Sl).call(this)) {
    $(D, this, wn).call(this, i), $(D, this, wn).call(this, r);
    for (const u of f(Tn, this)) Ei(u);
    return l.length > 0 ? P : null;
  }
  const v = $(D, this, wo).call(this);
  if (v)
    return $(D, this, wn).call(this, i), $(D, this, wn).call(this, r), $(D, v, Tl).call(v, this), v;
  if (ee && un.size > 0)
    for (const u of un) u.is_ready(this) && (u.reveal(), u.queue_effects(r));
  $(D, this, Bs).call(this, !0), $(D, this, Cs).call(this, f($i, this));
  var h = mr, d = St;
  try {
    mr = !0;
    var g = El(i);
    he && $l !== null && $l(), El(r, g);
  } finally {
    mr = h, St = d;
  }
  (e = f(Gn, this)) === null || e === void 0 || e.resolve();
  var _ = P;
  if (f(Le, this).size === 0 && (f(kt, this).length === 0 || _ !== null) && $(D, this, Er).call(this), ee && this.commit_writes(), _ !== null && V !== null)
    for (const [u, m] of V.reverted_values) {
      var b;
      ((b = _.previous.get(u)) === null || b === void 0 ? void 0 : b.wv) !== m.wv && V.reverted_values.delete(u);
    }
  return _;
}
function Ms(e) {
  if (ee) {
    var t = new Set(e), n = /* @__PURE__ */ new Set();
    for (const s of t) {
      var r = s.reactions;
      if (r !== null)
        for (const a of r) {
          var i = a.f;
          if ((i & 2) !== 0) {
            (i & 1024) !== 0 && Ee(a, Be), t.add(a);
            continue;
          }
          var l = a;
          n.has(l) || (n.add(l), (i & 155648) === 0 && !this.is_skipped(l) && this.schedule(l, Be));
        }
    }
  }
}
function mo(e, t, n) {
  e.f ^= dt;
  for (var r = e.first; r !== null; ) {
    var i = r.f, l = (i & 96) !== 0;
    if (!(l && (i & 1024) !== 0 || (i & 139264) !== 0 || $(D, this, Jn).call(this, r)) && r.fn !== null) {
      l ? r.f ^= dt : (i & 4) !== 0 ? t.push(r) : ee && (i & 16777224) !== 0 ? n.push(r) : Fr(r) && Pn(r);
      var s = r.first;
      if (s !== null) {
        r = s;
        continue;
      }
    }
    for (; r !== null; ) {
      var a = r.next;
      if (a !== null) {
        r = a;
        break;
      }
      r = r.parent;
    }
  }
}
function wo() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && $(D, this, As).call(this, e)) return e;
  return null;
}
function As(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function Tl(e) {
  var t;
  for (const o of e.merge_requests) this.merge_requests.add(o);
  e.merge_requests.clear();
  for (const [o, c] of e.current) {
    if (!this.previous.has(o)) {
      const v = e.previous.get(o);
      v && this.previous.set(o, v);
    }
    this.current.set(o, c);
  }
  for (const [o, c] of e.async_deriveds) {
    const v = this.async_deriveds.get(o);
    v && v !== c && c.promise.then(v.resolve, v.reject), this.async_deriveds.set(o, c);
  }
  for (const [o, c] of (t = e.records) !== null && t !== void 0 ? t : []) if ((o.f & 16) === 0) {
    var n, r, i, l = (n = this.records) === null || n === void 0 ? void 0 : n.get(o);
    ((r = this.records) !== null && r !== void 0 ? r : this.records = /* @__PURE__ */ new Map()).set(o, c), (i = e.records) === null || i === void 0 || i.delete(o), Nr(o, l);
  }
  if (e.async_deriveds.clear(), f(Le, e).size > 0) {
    for (const [o, c] of f(Le, e)) {
      var s;
      f(Le, this).set(o, ((s = f(Le, this).get(o)) !== null && s !== void 0 ? s : 0) + c);
    }
    f(Le, e).clear();
  }
  if (f($t, e).length > 0) {
    for (const o of f($t, e)) f($t, this).push(o);
    f($t, e).length = 0;
  }
  if (f(Mt, e).size > 0) {
    for (const [o, c] of f(Mt, e)) $(D, this, $r).call(this, o, c);
    f(Mt, e).clear();
  }
  const a = () => e.discard();
  this.oncommit(a), this.ondiscard(a), e.merged = this, $(D, e, Er).call(e);
}
function $r(e, t) {
  (t === 2048 || f(Mt, this).get(e) !== 2048) && f(Mt, this).set(e, t);
}
function wn(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], r = n.f & (ht | Be);
    r !== 0 && ($(D, this, $r).call(this, n, n.dv === null ? Be : r), Ee(n, dt));
  }
}
function bo() {
  if (ee) {
    for (let i = $e; i !== null; i = i.next)
      if (i !== this) {
        var e = i.id < this.id, t = [];
        for (const [l, s] of this.current) {
          var n = i.current.get(l);
          if (n !== void 0)
            if (e && s.v !== n.v && !n.async) i.current.set(l, s);
            else continue;
          t.push(l);
        }
        if (!(!i.started || i.current.size === 0)) {
          var r = !0;
          for (const l of i.current.keys()) if (!this.current.has(l)) {
            r = !1;
            break;
          }
          r && e ? i.discard() : t.length > 0 && ($(D, i, Ms).call(i, t), gr.add(i));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function Cs(e) {
  Ur(() => {
    for (const [n, r] of e) {
      if (r === null) {
        n(this);
        continue;
      }
      var t = Wr();
      for (const [i, l] of r) t.reverted_values.has(i) && t.reverted_values.set(i, l);
      try {
        n(this);
      } finally {
        V = t.parent;
      }
    }
  }), e.clear();
}
function Ps(e, t) {
  (e.f & 2048) === 0 && Ee(e, t), f(kt, this).push(e);
}
function Bs(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [l, s] of t) {
      if ((l.f & 16386) === 0) {
        var n = (l.f & 4194304) !== 0 && Mi(s) && !Mi(l);
        if (e && !n && (ia(l, s), (l.f & 4194304) !== 0))
          for (let a = $e; a !== null; a = a.next) {
            var r;
            if (a !== this && !(!((r = a.records) === null || r === void 0) && r.has(l))) {
              var i;
              (i = a.async_deriveds.get(l)) === null || i === void 0 || i.reject(ut);
            }
          }
        du(l);
      }
      Nr(l, s);
    }
  }
}
function yo() {
  if (ee) {
    var e = this.prev, t = $e;
    e.next = this.next, this.next === null ? en = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = $e = this, this.id = t.id - 1;
  }
}
function Er() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? $e = t : e.next = t, t === null ? en = e : t.prev = e, this.linked = !1, $(D, this, Bs).call(this);
  }
}
var $l = null;
function Ui(e) {
  var t = Un, n = se !== P ? se : null;
  Un = !0;
  try {
    var r;
    for (e && (Ui(), r = e()); ; ) {
      if (io(), P === null) return r;
      P.flush();
    }
  } finally {
    Un = t, se = n;
  }
}
function ko() {
  if (0) {
    var e;
    for (const r of P.current.keys()) {
      var t;
      for (const [i, l] of (t = r.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    Qa();
  } catch (r) {
    vt(r, Ti);
  }
}
var mr = !1, St = null, qe = null, Ge = null;
function So(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function El(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var r = 0; r < n; ) {
    var i = e[r++];
    if ((i.f & 24576) === 0 && !(P != null && P.is_skipped(i)) && !So(i) && Fr(i)) {
      qe = /* @__PURE__ */ new Set();
      var l = er;
      if (Pn(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Js(i), (qe == null ? void 0 : qe.size) > 0) {
        var s = V;
        t !== null && Wr(t);
        var a = Ge;
        Ge = new Map(t);
        try {
          for (const v of qe) {
            if ((v.f & 24576) !== 0 || P != null && P.is_skipped(v)) continue;
            const h = [v];
            let d = v.parent;
            for (; d !== null; )
              qe.has(d) && (qe.delete(d), h.push(d)), d = d.parent;
            for (let g = h.length - 1; g >= 0; g--) {
              const _ = h[g];
              (_.f & 24576) !== 0 || P != null && P.is_skipped(_) || Pn(_);
            }
          }
        } finally {
          Ge = a, qe == null || qe.clear(), V = s;
        }
      }
      if (er !== l && P !== null && St !== null) for (const v of St) {
        var o = P.current.get(v);
        if (o !== void 0 && o.wv > l) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(v, o);
        }
      }
    }
    St == null || St.clear();
  }
  return qe = null, t;
}
function xo(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function To(e, t) {
  Hr(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | on : e.f & ~on, (e.f & 2) !== 0 && (e.f |= fn, ir(e));
}
function $o(e) {
  var t = B, n = pe, r = se;
  B = pe = se = null;
  try {
    e();
  } finally {
    B = t, pe = n, se = r;
  }
}
function Ei(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    Ee(e, dt);
    for (var n = e.first; n !== null; )
      Ei(n, t), n = n.next;
  }
}
function Ml(e, t) {
  return e.label = t, Eo(e.v, t), e;
}
function Eo(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[Ka];
  } catch (r) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var Qn = /* @__PURE__ */ new Set();
var Mo = 0;
function Zn(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: ds,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function oe(e, t) {
  const n = Zn(e, t);
  return Ys(n), n;
}
// @__NO_SIDE_EFFECTS__
function Vi(e, t = !1, n = !0) {
  const r = Zn(e);
  if (t || (r.equals = ps), Gi && n && me !== null && me.l !== null) {
    var i, l;
    ((l = (i = me.l).s) !== null && l !== void 0 ? l : i.s = []).push(r);
  }
  return r;
}
function wr(e) {
  U !== null && (!Ze || (U.f & 131072) !== 0) && lr() && (U.f & 4325394) !== 0 && (rt === null || !rt.has(e)) && no();
}
function q(e, t, n = !1) {
  return wr(e), Kt(e, t, n);
}
function Kt(e, t, n = !1) {
  let r = n ? xt(t) : t;
  return Mr(e, r, xr);
}
function Mr(e, t, n = null) {
  var r = e.equals(t) && (e.f & 8388608) === 0, i = B == null ? void 0 : B.get(e);
  if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var l = It.ensure();
    if ((e.f & 67110914) === 2050 && Kr(e), l.capture(e, t, r, !1, n), 0 && (tracing_mode_flag || Y !== null))
      var s, a, o;
    lr() && Y !== null && (Y.f & 1024) !== 0 && (Y.f & 96) === 0 && (ze === null ? iu([e]) : ze.push(e));
  } else wt && Ts(e);
  return t;
}
function Ao() {
  $o(Co);
}
function Co() {
  for (const e of Qn) {
    (e.f & 1024) !== 0 && Ee(e, Be);
    let t;
    try {
      t = Fr(e);
    } catch (n) {
      t = !0;
    }
    t && Pn(e);
  }
  Qn.clear();
}
function Al(e) {
  Kt(e, e.v + 1);
}
var Po = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function ri(e) {
  var t;
  return ((t = B == null ? void 0 : B.get(e)) !== null && t !== void 0 ? t : e).v;
}
function Cl(e) {
  var t, n = wt && e.wv <= Jr ? V == null ? void 0 : V.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : B == null ? void 0 : B.get(e)) !== null && t !== void 0 ? t : e).v;
}
function xt(e) {
  if (typeof e != "object" || e === null || dr in e || fs in e) return e;
  const t = us(e);
  if (t !== Na && t !== Ia) return e;
  var n = /* @__PURE__ */ new Map(), r = os(e), i = /* @__PURE__ */ oe(0), l = null, s = sn, a = (d) => {
    if (sn === s) return d();
    var g = U, _ = sn;
    Fe(null), Ll(s);
    var b = d();
    return Fe(g), Ll(_), b;
  };
  r && n.set("length", /* @__PURE__ */ oe(e.length, l));
  var o = "";
  let c = !1;
  function v(d) {
    if (!c) {
      c = !0, o = d, Ml(i, `${o} version`);
      for (const [g, _] of n) Ml(_, Bo(o, g));
      c = !1;
    }
  }
  var h = (d, g) => a(() => {
    var _ = g != null && g.writable ? g.value : ye, b = /* @__PURE__ */ oe(_, l);
    try {
      b.v = xt(_);
    } catch (u) {
    }
    return b;
  });
  return new Proxy(e, {
    defineProperty(d, g, _) {
      (!("value" in _) || _.configurable === !1 || _.enumerable === !1 || _.writable === !1) && eo(), wr(i);
      var b = n.get(g);
      return b === void 0 ? a(() => {
        var u = /* @__PURE__ */ oe(_.value, l);
        return n.set(g, u), u;
      }) : Kt(b, _.value, !0), !0;
    },
    deleteProperty(d, g) {
      wr(i);
      var _ = n.get(g);
      return _ === void 0 && g in d && (_ = h(g, Zt(d, g)), n.set(g, _)), _ !== void 0 && (Kt(_, ye), Al(i)), !0;
    },
    get(d, g, _) {
      var b;
      if (g === dr) return e;
      var u = n.get(g), m = g in d;
      if (u === void 0 && (!m || !((b = Zt(d, g)) === null || b === void 0) && b.writable) && (u = a(() => {
        var T = xt(m ? d[g] : ye), S = /* @__PURE__ */ oe(T, l);
        return S;
      }), n.set(g, u)), u !== void 0) {
        var w = p(u);
        return w === ye ? void 0 : w;
      }
      return Reflect.get(d, g, _);
    },
    getOwnPropertyDescriptor(d, g) {
      var _;
      (_ = this.has) === null || _ === void 0 || _.call(this, d, g);
      var b = Reflect.getOwnPropertyDescriptor(d, g), u = n.get(g);
      if (u !== void 0) {
        var m = p(u);
        if (m === ye) return;
        if (b && "value" in b) b.value = m;
        else return {
          enumerable: !0,
          configurable: !0,
          value: m,
          writable: !0
        };
      }
      return b;
    },
    has(d, g) {
      var _;
      if (g === dr) return !0;
      var b = n.get(g), u = b === void 0 && Reflect.has(d, g);
      return b !== void 0 || (Y !== null || U !== null) && (!u || !((_ = Zt(d, g)) === null || _ === void 0) && _.writable) ? (b === void 0 && (b = a(() => {
        var m = u ? xt(d[g]) : ye, w = /* @__PURE__ */ oe(m, l);
        return w;
      }), n.set(g, b)), p(b) !== ye) : u;
    },
    set(d, g, _, b) {
      wr(i);
      var u = n.get(g), m = g in d;
      if (r && g === "length") for (var w = _; w < ri(u); w += 1) {
        var T = n.get(w + "");
        T === void 0 && w in d && (T = h(w + "", Zt(d, w)), n.set(w + "", T)), T !== void 0 && Kt(T, ye);
      }
      var S = Zt(d, g);
      if (u === void 0)
        (!m || S != null && S.writable) && (u = h(g, S), Kt(u, xt(_)), n.set(g, u));
      else {
        m = ri(u) !== ye;
        var I = a(() => xt(_));
        Kt(u, I);
      }
      if (S != null && S.set && S.set.call(b, _), !m) {
        if (r && typeof g == "string") {
          var W = n.get("length"), K = Number(g);
          Number.isInteger(K) && K >= ri(W) && Kt(W, K + 1);
        }
        Al(i);
      }
      return !0;
    },
    ownKeys(d) {
      p(i);
      var g = Reflect.ownKeys(d).filter((u) => {
        var m = n.get(u);
        return m === void 0 || Cl(m) !== ye;
      });
      for (var [_, b] of n) Cl(b) !== ye && !(_ in d) && g.push(_);
      return g;
    },
    setPrototypeOf() {
      to();
    }
  });
}
function Bo(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : Po.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var Pl, No;
var Ns = gs, Is = gs;
function Io() {
  if (Pl === void 0) {
    Pl = window, No = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    Ns = Zt(t, "firstChild").get, Is = Zt(t, "nextSibling").get, yl(e) && (e[yi] = void 0, e[bi] = null, e[Wa] = void 0, e.__e = void 0), yl(n) && (n[hr] = void 0);
  }
}
function Ar() {
  return k ? k.createText("") : document.createTextNode("");
}
function cn() {
  return k ? k.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Pt(e) {
  return k ? k.getFirstChild(e) : Ns.call(e);
}
// @__NO_SIDE_EFFECTS__
function _t(e) {
  return k ? k.getNextSibling(e) : Is.call(e);
}
function C(e, t) {
  if (!J) return /* @__PURE__ */ Pt(e);
  var n = /* @__PURE__ */ Pt(Z);
  if (n === null) n = it(Z, Ar());
  else if (t && gt(n) !== 3) {
    var r = Ar();
    return pn(n, r), Re(r), r;
  }
  return t && Xi(n), Re(n), n;
}
function In(e, t = !1) {
  if (!J) {
    var n = /* @__PURE__ */ Pt(e);
    return Lo(n) && _n(n) === "" ? /* @__PURE__ */ _t(n) : n;
  }
  if (t) {
    if (gt(Z) !== 3) {
      var r = Ar();
      return Z && pn(Z, r), Re(r), r;
    }
    Xi(Z);
  }
  return Z;
}
function Ce(e, t = !1) {
  if (!J) return /* @__PURE__ */ Pt(e);
  var n = C(e, t);
  return M(e), n;
}
function x(e, t = 1, n = !1) {
  let r = J ? Z : e;
  for (var i; t--; )
    i = r, r = /* @__PURE__ */ _t(r);
  if (!J) return r;
  if (n) {
    if (gt(r) !== 3) {
      var l = Ar();
      return r === null ? i && Ro(i, l) : pn(r, l), Re(l), l;
    }
    Xi(r);
  }
  return Re(r), r;
}
function Yi(e) {
  if (k) {
    for (var t = k.getFirstChild(e); t !== null; ) {
      var n = k.getNextSibling(t);
      k.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function Os() {
  return !ee && Ge === null ? !1 : (Y.f & Ki) !== 0;
}
function Ls(e, t, n) {
  return k ? k.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function vn() {
  return k ? k.createFragment() : document.createDocumentFragment();
}
function Oo(e = "") {
  return k ? k.createComment(e) : document.createComment(e);
}
function Rs(e, t, n = "") {
  if (k) {
    k.setAttribute(e, t, n);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function Xi(e) {
  if (k || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && gt(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Lo(e) {
  return k ? !!e && gt(e) === 8 : e instanceof Comment;
}
function gt(e) {
  if (e != null) {
    if (k) {
      const t = k.getNodeType(e);
      return Ga[t];
    }
    return e.nodeType;
  }
}
function Qi(e) {
  return k ? "" : e.nodeName;
}
function qs(e) {
  return k ? k.getLastChild(e) : e.lastChild;
}
function js(e) {
  return k ? k.getParent(e) : e.parentNode;
}
function it(e, t) {
  return k ? (k.insert(e, t, null), t) : e.appendChild(t);
}
function pn(e, t) {
  if (k) {
    var n = k.getParent(e);
    k.insert(n, t, e);
    return;
  }
  e.before(t);
}
function Ro(e, t) {
  if (k) {
    var n = k.getParent(e), r = k.getNextSibling(e);
    k.insert(n, t, r);
    return;
  }
  e.after(t);
}
function Zi(e) {
  if (k) {
    k.remove(e);
    return;
  }
  e.remove();
}
function qo(e, t) {
  return k ? (k.remove(t), t) : e.removeChild(t);
}
function jo(e, t) {
  if (k) {
    k.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function _n(e) {
  return k ? k.getText(e) : e.nodeValue;
}
function Ds(e, t, n, r) {
  r == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, r);
}
function Do(e, t) {
  if (k) {
    Ds(k, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function Ko(e, t) {
  if (k) {
    Ds(k, e, "checked", t);
    return;
  }
  e.checked = t;
}
function zr(e, t) {
  return k ? k.getAttribute(e, t) : e.getAttribute(t);
}
function Ks(e, t) {
  if (k) {
    k.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Bl(e, t) {
  return k ? k.hasAttribute(e, t) : e.hasAttribute(t);
}
function Wo(e, t) {
  k && _s("innerHTML"), e.innerHTML = t;
}
function zo(e, t) {
  return k && _s("importNode"), document.importNode(e, t);
}
function Ws(e, t, n, r) {
  if (k) {
    k.addEventListener(e, t, n, r);
    return;
  }
  e.addEventListener(t, n, r);
}
function Go(e, t, n, r) {
  if (k) {
    k.removeEventListener(e, t, n, r);
    return;
  }
  e.removeEventListener(t, n, r);
}
function Jo(e, t, n) {
  e.classList.toggle(t, n);
}
function Ho(e) {
  var t = Y;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  vt(e, t);
}
function vt(e, t) {
  if (e === zt) throw e;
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
function Fo(e) {
  Y === null && (U === null && Xa(e), Ya()), wt && Va(e);
}
function Uo(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function mt(e, t) {
  var n = Y;
  n !== null && (n.f & 8192) !== 0 && (e |= Di);
  var r = {
    ctx: me,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | ht | 512,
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
    r: k
  }, i = r;
  if ((e & 4) !== 0)
    Xn !== null ? Xn.push(r) : It.ensure().schedule(r, ht);
  else if (t !== null) {
    try {
      Pn(r);
    } catch (a) {
      throw Ne(r), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= qr));
  }
  if (i !== null && (i.parent = n, n !== null && Uo(i, n), U !== null && (U.f & 2) !== 0 && (e & 64) === 0)) {
    var l, s = U;
    ((l = s.effects) !== null && l !== void 0 ? l : s.effects = []).push(i);
  }
  return r;
}
function Vo() {
  return U !== null && !Ze;
}
function el(e) {
  const t = mt(8, null);
  return Ee(t, dt), t.teardown = e, t;
}
function nt(e) {
  Fo("$effect");
  var t = Y.f;
  if (!U && (t & 32) !== 0 && me !== null && !me.i) {
    var n, r = me;
    ((n = r.e) !== null && n !== void 0 ? n : r.e = []).push(e);
  } else return zs(e);
}
function zs(e) {
  return mt(4 | qa, e);
}
var Nl = !1;
function Yo(e) {
  It.ensure();
  const t = mt(64 | Nn, e);
  return () => {
    Ne(t);
  };
}
function Xo(e) {
  It.ensure();
  const t = mt(64 | Nn, e);
  return (n = {}) => new Promise((r) => {
    n.outro ? On(t, () => {
      Ne(t), r(void 0);
    }) : (Ne(t), r(void 0));
  });
}
function Qo(e) {
  return mt(4, e);
}
function Zo(e) {
  return mt(Wi | Nn, e);
}
function tl(e, t = 0) {
  return mt(8 | t, e);
}
function Pe(e, t = [], n = [], r = []) {
  so(r, t, n, (i) => {
    mt(8, () => {
      e(...i.map(p));
    });
  });
}
function Gr(e, t = 0) {
  var n = mt(16 | t, e);
  return n;
}
function Ke(e) {
  return mt(32 | Nn, e);
}
function Gs(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = wt, r = Jr, i = V, l = U;
    Ol(!0), Fe(null);
    try {
      t.call(null);
    } catch (s) {
      vt(s, e.parent);
    } finally {
      Ol(n, r), xi(i), Fe(l);
    }
  }
}
function nl(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    al(n);
    var r = n.next;
    (n.f & 64) !== 0 ? n.parent = null : Ne(n, t), n = r;
  }
}
function eu(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && Ne(t), t = n;
  }
}
function Ne(e, t = !0) {
  var n = !1, r = he ? Bt(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (tu(e.nodes.start, e.nodes.end), n = !0), e.f |= wi, nl(e, t && !n), ol(e);
    var i = e.nodes && e.nodes.t;
    if (i !== null) for (const s of i) s.stop();
    Gs(e);
  } finally {
    he && Nt(r);
  }
  e.f ^= wi, e.f |= vs;
  var l = e.parent;
  l !== null && l.first !== null && Js(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function tu(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ _t(e);
    Zi(e), e = n;
  }
}
function Js(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function On(e, t, n = !0) {
  var r = [];
  e.f |= 256, Hs(e, r, !0);
  var i = () => {
    n && Ne(e), t && t();
  }, l = r.length;
  if (l > 0) {
    var s = V, a = () => {
      if (!--l) {
        var c = V;
        try {
          s && (s.derived_cache.clear(), xi(s)), i();
        } finally {
          s && xi(c);
        }
      }
    };
    for (var o of r) o.out(a);
  } else i();
}
function Hs(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= Di;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const a of r) (a.is_global || n) && t.push(a);
    for (var i = e.first; i !== null; ) {
      var l = i.next;
      if ((i.f & 64) === 0) {
        var s = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        Hs(i, t, s ? n : !1);
      }
      i = l;
    }
  }
}
function Cr(e) {
  e.f &= -257, Fs(e, !0);
}
function Fs(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= Di;
    var r = ee && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || r) && It.ensure().schedule(e, Be);
    for (var i = e.first; i !== null; ) {
      var l = i.next, s = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
      Fs(i, s ? t : !1), i = l;
    }
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const o of a) (o.is_global || t) && o.in();
  }
}
function rl(e, t) {
  if (e.nodes) {
    var n = he ? Bt(e.r) : null;
    try {
      for (var r = e.nodes.start, i = e.nodes.end; r !== null; ) {
        var l = r === i ? null : /* @__PURE__ */ _t(r);
        it(t, r), r = l;
      }
    } finally {
      he && Nt(n);
    }
  }
}
var ii = null;
function nu(e) {
  J && /* @__PURE__ */ Pt(e) !== null && Yi(e);
}
var Il = !1;
function Us() {
  Il || (Il = !0, Ws(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const n of e.target.elements) {
        var t;
        (t = n[Fn]) === null || t === void 0 || t.call(n);
      }
    });
  }, { capture: !0 }));
}
function Pr(e) {
  var t = U, n = Y;
  Fe(null), pt(null);
  try {
    return e();
  } finally {
    Fe(t), pt(n);
  }
}
function ru(e, t, n, r = n) {
  e.addEventListener(t, () => Pr(n));
  const i = e[Fn];
  i ? e[Fn] = () => {
    i(), r(!0);
  } : e[Fn] = () => r(!0), Us();
}
var wt = !1, Jr = 0;
function Ol(e, t = er) {
  wt = e, Jr = t;
}
var Vs = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, U = null, Ze = !1;
function Fe(e) {
  U = e;
}
var Y = null;
function pt(e) {
  Y = e;
}
var rt = null;
function Ys(e) {
  if (U !== null && (!ee && (U.f & 2097152) !== 0 || (U.f & 2) !== 0)) {
    var t;
    ((t = rt) !== null && t !== void 0 ? t : rt = /* @__PURE__ */ new Set()).add(e);
  }
}
var _e = null, De = 0, At = null, ze = null;
function iu(e) {
  ze = e;
}
var er = 1, nn = 0, sn = nn;
function Ll(e) {
  sn = e;
}
var ft = 0, ke = null, tr = 0;
function Hr() {
  ft !== 0 && (ke == null || ke.clear(), tr++);
}
function lu() {
  ft = 0, ke = null;
}
function su(e) {
  if (ke !== null) {
    var t = ke.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function au(e, t, n) {
  ke !== null && n === tr && ke.set(e, {
    entry: t,
    wv: t.wv
  });
}
function il(e = !1) {
  return e || Hr(), ++er;
}
function Xs(e) {
  var t;
  return B === null ? (Yn(e), e.wv) : (e.f & 2) !== 0 ? Sr(e).wv : ((t = B.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Br(e, t) {
  if (e !== null) {
    if (ft !== 0 && B !== null) {
      var n;
      ft += t.length, ft > 1e5 && ((n = ke) !== null && n !== void 0 || (ke = /* @__PURE__ */ new Map()));
    }
    for (var r = 0; r < t.length; r++) if (Xs(e[r]) !== t[r]) return !1;
  }
  return !0;
}
function ll(e, t, n = null) {
  if (e !== null) for (var r = 0; r < e.length; r++) {
    var i = e[r];
    if ((i.f & 2) === 0) {
      if (Xs(i) > t) return !0;
      continue;
    }
    var l = i;
    if (B === null ? Yn(i) : l = Sr(i), l.wv > t) {
      if (l === i ? (i.f & 67108864) !== 0 : !("dv" in l)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(l)) continue;
      if (ll(l.deps, t, n)) return !0;
      n.add(l);
    }
  }
  return !1;
}
function Qs(e) {
  return (e.f & 4194320) !== 0 && (se == null ? void 0 : se.get_record(e)) || e;
}
function Fr(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (ll(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = Qs(e), r = n.deps, i = n.dv;
    if (i === null) return !0;
    if (B === null) {
      var l = ft !== 0, s = tr;
      if (l && (ft += i.length, ft > 1e5)) {
        var a;
        if ((a = ke) !== null && a !== void 0 || (ke = /* @__PURE__ */ new Map()), (t & 512) === 0 && ke.get(e) === null) return !1;
      }
      for (var o = 0, c = i.length; o < c; o++) {
        var v = r[o];
        if (Yn(v), v.wv !== i[o]) return !0;
      }
      l && (t & 514) === 2 && s === tr && (ke == null || ke.set(e, null));
    } else if (!Br(r, i)) return !0;
  }
  return (t & 512) !== 0 && Ee(e, dt), !1;
}
function Zs(e, t, n) {
  var r = e.reactions;
  if (r !== null && !(!ee && rt !== null && rt.has(e)))
    for (var i = 0; i < r.length; i++) {
      var l = r[i];
      if ((l.f & 2) !== 0) {
        var s, a = l;
        if ((s = n) !== null && s !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(a)) continue;
        n.add(a), Zs(a, t, n);
      } else t === l && P.schedule(t, n === void 0 ? ht : Be);
    }
}
var Se = null, lt = !1;
function Jt(e) {
  lt && e && Pr(() => e.abort(ki));
}
function Nr(e, t, n = !1) {
  if (!(!lt || !(t != null && t.ac))) {
    for (var r = $e; r !== null; r = r.next) {
      var i;
      if (((i = r.records) === null || i === void 0 ? void 0 : i.get(e)) === t && !(n && (r === se || sl(P, r)))) return;
    }
    Jt(t.ac), t.ac = null;
  }
}
function ou(e, t) {
  var n, r = P, i = (t & 2) !== 0;
  if (!(i && wt)) {
    var l = r === null || !r.is_fork;
    Nr(e, se == null || (n = se.records) === null || n === void 0 ? void 0 : n.get(e), !0), (i ? B === null || l && Mi(e) : l) && Jt(e.ac);
    for (var s = $e; s !== null; s = s.next) {
      var a;
      sl(r, s) && Nr(e, (a = s.records) === null || a === void 0 ? void 0 : a.get(e), !0);
    }
  }
}
function ea(e) {
  Jt(e.ac), e.ac = Se;
}
function Mi({ deps: e, dv: t }) {
  return t === null || t.some((n, r) => e[r].wv !== n);
}
function sl(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (B === null || t.previous.size === 0 || e.folded.includes(t));
}
function al(e) {
  if (!lt || (e.f & 134217728) === 0) return !1;
  e.f ^= ja, Jt(e.ac), e.ac = null;
  for (var t = $e; t !== null; t = t.next) {
    var n, r = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    r != null && r.ac && (Jt(r.ac), r.ac = null);
  }
  return !0;
}
function uu(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : se !== null && se === P;
}
function ta(e) {
  const t = P;
  var n = _e, r = De, i = At, l = ze, s = U, a = rt, o = me, c = Ze, v = sn, h = e.f;
  _e = null, De = 0, At = null, ze = null, U = (h & 96) === 0 ? e : null, rt = null, Cn(e.ctx), Ze = !1, sn = ++nn;
  var d = Se;
  Se = null, lt && (h & 134217728) !== 0 && ou(e, h);
  try {
    e.f |= kl;
    var g = e.fn, _ = g();
    if (e.f |= Ki, Rl(e, h, _, !1), lr() && ze !== null && !Ze && (_e !== null || De > 0) && (e.f & 6146) === 0) for (var b = 0; b < ze.length; b++) Zs(ze[b], e);
    if (s !== null && s !== e) {
      if (nn++, s.deps !== null) for (let w = 0; w < r; w += 1) s.deps[w].rv = nn;
      if (n !== null) for (const w of n) w.rv = nn;
      ze !== null && (l === null ? l = ze : l.push(...ze));
    }
    return _;
  } catch (w) {
    var u = w;
    try {
      u = Ho(w);
    } finally {
      Rl(e, h, u, u === w);
    }
    return u;
  } finally {
    var m = Se == null ? void 0 : Se.signal;
    lt && t !== null && m !== void 0 && m.addEventListener("abort", () => {
      if (P !== null) {
        const w = Je(t);
        w !== P && w.linked && !w.is_fork && P.merge_requests.add(w);
      }
    }), e.f ^= kl, _e = n, De = r, At = i, ze = l, U = s, rt = a, Cn(o), Ze = c, sn = v, Se = d;
  }
}
function Rl(e, t, n, r) {
  var i = e.deps, l = De + (_e === null ? 0 : _e.length), s = e.dv;
  if ((e.f & 16384) !== 0) {
    Jt(Se);
    return;
  }
  if (lt && Se !== null && (e.f & 134217728) === 0 && (Jt(Se), Se = null), (t & 2) !== 0 && wt) {
    for (var a = 0, o = 0; o < l; o++) {
      var c = o < De ? i[o] : _e[o - De];
      a = Math.max(a, ua(c));
    }
    Vs = {
      v: n,
      wv: a,
      e: r,
      assigned: (t & fn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && B === null && $e !== null && $e.next !== null && ra(e, t), _e === null && B === null && s !== null && l === (i == null ? void 0 : i.length) && e.edges === i && (t & 4194320) === 0) {
    for (var v = 0; v < l; v++) s[v] = i[v].wv;
    s.length !== l && (s.length = l), (t & 2) !== 0 && na(e, n, r), lt && (e.ac || Se) && ea(e);
    return;
  }
  cu(e, t, l, n, r);
}
function na(e, t, n) {
  var r = e.f & ~fn;
  (n || (r & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = il(!0), r = n ? r | on : r & ~on), e.f = r, ir(e);
}
function cu(e, t, n, r, i) {
  var l = uu(t);
  if (B !== null && (t & 2) !== 0) {
    var s = B.get(e);
    s !== void 0 && s.wv !== e.wv && (l = !0);
  }
  var a = e.deps, o = a;
  if (_e !== null || De !== (a == null ? void 0 : a.length)) {
    var c;
    o = De === 0 ? _e : a.slice(0, De).concat((c = _e) !== null && c !== void 0 ? c : []);
  }
  for (var v = !l && B === null && e.dv !== null ? e.dv : [], h = 0; h < n; h++) {
    var d = o[h];
    v[h] = vu(d), B !== null && (t & 2) !== 0 && (v[h] !== d.wv || (d.f & 1026) === 2) && (l = !0);
  }
  v.length !== n && (v.length = n), !l && B !== null && (t & 2) !== 0 && ra(e, t);
  var g = l || la(e), _ = Vo() && (e.f & 512) !== 0, b = e.edges;
  if (l && b !== null) {
    if (_e !== null) {
      e.edges = b = b.slice();
      for (d of _e) if (!Bn.call(b, d)) {
        var u, m;
        b.push(d), _ && ((m = (u = d).reactions) !== null && m !== void 0 ? m : u.reactions = []).push(e);
      }
    }
  } else if (!g && b === a) {
    if (b !== null) for (h = De; h < b.length; h++) Ir(e, b[h]);
    if (_ && _e !== null) {
      var w, T;
      for (d of _e) ((T = (w = d).reactions) !== null && T !== void 0 ? T : w.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var S, I = new Set(o);
    if (g) for (var W = $e; W !== null; W = W.next) {
      var K, j;
      for (d of (K = (j = W.records) === null || j === void 0 || (j = j.get(e)) === null || j === void 0 ? void 0 : j.deps) !== null && K !== void 0 ? K : []) I.add(d);
    }
    var re = g ? Array.from(I) : o;
    for (d of (S = b) !== null && S !== void 0 ? S : []) I.delete(d) || Ir(e, d);
    if (_) {
      var ce, te;
      for (d of I) ((te = (ce = d).reactions) !== null && te !== void 0 ? te : ce.reactions = []).push(e);
    }
    e.edges = re;
  }
  if (l) {
    var ve, z = se;
    ((ve = z.records) !== null && ve !== void 0 ? ve : z.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: v,
      v: r,
      e: i,
      wv: fu(e, z, r, i),
      ac: Se
    } : {
      deps: o,
      dv: v,
      ac: Se
    });
  } else if (e.deps = o, e.dv = v, lt && (e.ac || Se) && ea(e), (t & 2) !== 0) {
    var y;
    na(e, r, i), se == null || (y = se.records) === null || y === void 0 || y.delete(e);
  }
}
function ra(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var r, i = lt ? e.ac : null, l = i !== null && P !== null && P.is_fork && !i.signal.aborted, s = $e; s !== null; s = s.next) {
      var a;
      if (s !== se && !(!((a = s.records) === null || a === void 0) && a.has(e)) && (i === null || l || sl(P, s))) {
        var o, c, v;
        (o = r) !== null && o !== void 0 || (r = {
          deps: e.deps,
          dv: n.slice(),
          v: e.v,
          wv: e.wv,
          e: (t & 8388608) !== 0
        }), ((v = (c = s).records) !== null && v !== void 0 ? v : c.records = /* @__PURE__ */ new Map()).set(e, r);
      }
    }
    l && r !== void 0 && (r.ac = i, e.ac = null);
  }
}
function vu(e) {
  var t;
  if (B === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, r = pe.get(e);
    return r !== void 0 ? r.wv : (n = At == null ? void 0 : At.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = B.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function fu(e, t, n, r) {
  if (!r) {
    var i = t.get_record(e);
    if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return il(!0);
}
function ia(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | on : r.f & ~on) & ~fn, ir(r);
  }
  lt && Jt(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function la(e) {
  for (var t = $e; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function du(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || la(e))) {
    for (var r of t) (n === null || !Bn.call(n, r)) && Ir(e, r);
    e.edges = n;
  }
}
function sa(e, t) {
  var n, r = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  Bn.call(r, t) || r.push(t);
}
function Ir(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = Pa.call(n, e);
    if (r !== -1) {
      var i = n.length - 1;
      i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (_e === null || !Bn.call(_e, t))) {
    var l = t;
    if ((l.f & 512) !== 0 && (l.f ^= 512, pe == null || pe.delete(l)), l.v !== ye && ir(l), lt && al(l)) {
      var s;
      Hr(), Ee(l, ht), l.dv = null;
      for (var a = $e; a !== null; a = a.next) (s = a.records) === null || s === void 0 || s.delete(l);
      pe == null || pe.delete(l);
    }
    ho(l), ol(l);
  }
}
function ol(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++) Ir(e, t[n]);
}
function Pn(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    Ee(e, dt);
    var n = Y;
    Y = e;
    var r = he ? Bt(e.r) : null;
    if (0)
      var i, l, s;
    try {
      (t & 16777232) !== 0 ? eu(e) : nl(e), Gs(e);
      var a = ta(e);
      if (e.teardown = typeof a == "function" ? a : null, e.wv = er, 0)
        for (var o of e.edges) ;
    } finally {
      Y = n, he && Nt(r);
    }
  }
}
async function hu() {
  if (ee) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), Ui();
}
function p(e) {
  var t = e.f, n = (t & 2) !== 0, r = !1;
  ii == null || ii.add(e);
  var i = null;
  if (U !== null && !Ze && !(Y !== null && (Y.f & 16384) !== 0) && (rt === null || !rt.has(e))) {
    r = n && (e.f & 512) === 0 && (U.f & 512) !== 0;
    var l = U.deps;
    if ((U.f & 2097152) !== 0)
      e.rv < nn && (e.rv = nn, _e === null && l !== null && l[De] === e ? De++ : _e === null ? _e = [e] : _e.push(e));
    else {
      i = U;
      var s = U.edges;
      (s === null || !Bn.call(s, e)) && (U.edges = s === null ? [e] : [...s, e]), sa(e, U);
    }
  }
  if (0) {
    if (!Ze && se === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var a;
    if (tracing_mode_flag && !Ze && tracing_expressions !== null && U !== null && tracing_expressions.reaction === U && !e.trace) {
      if (a)
        var o, c;
    }
  }
  if (wt) {
    var v = oa(e);
    if (v !== void 0) {
      if (v.e) throw v.v;
      return v.v;
    }
  }
  var h;
  if (n) {
    var d = e, g = (d.f & Ki) === 0;
    if (r && (d.f |= 512), (t & 512) === 0 && !g && ft === 0) {
      ft = 1;
      try {
        B === null ? Yn(d) : h = Sr(d);
      } finally {
        lu();
      }
    } else B === null ? Yn(d) : h = Sr(d);
    if (h !== void 0 && (d.f & 512) === 0 && U !== null && !Ze && (U.f & 2097152) !== 0) {
      var _, b = ((_ = At) !== null && _ !== void 0 ? _ : At = /* @__PURE__ */ new Map()).get(d);
      At.set(d, b === void 0 || b === h.wv ? h.wv : -1);
    }
    r && !g && (Ss(d), aa(d));
  } else B !== null && (h = B.get(e));
  if (i !== null && pu(i, e, h === void 0 ? e.wv : h.wv), h !== void 0 && h !== e) {
    if (h.e) throw h.v;
    return h.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function pu(e, t, n) {
  var r = Qs(e), i = r.deps;
  r.dv !== null && (i === null || !Bn.call(i, t)) && (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
}
function aa(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      sa(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Ss(t), aa(t));
}
function oa(e) {
  var t, n, r, i = e.wv > Jr || V == null ? void 0 : V.reverted_values.get(e);
  if ((e.f & 2) === 0) return i;
  var l = e, s = (V != null ? V : Wr()).derived_cache, a = s.get(l);
  if (a !== void 0) return a;
  var o = i != null ? i : B == null ? void 0 : B.get(l), c = o === void 0 ? (l.f & fn) !== 0 : o.assigned, v = o === void 0 && !c ? l.dv : null, h = (t = l.deps) !== null && t !== void 0 ? t : [], d = c || v !== null, g = (n = v == null ? void 0 : v.length) !== null && n !== void 0 ? n : h.length;
  (r = o) !== null && r !== void 0 || (o = {
    v: l.v,
    wv: l.wv,
    e: (l.f & 8388608) !== 0,
    assigned: (l.f & 67108864) !== 0
  });
  for (var _ = 0; d && _ < g; _++) {
    var b = ua(h[_]);
    d = v === null ? b <= o.wv : b === v[_];
  }
  return d ? a = o : (Kr(l), a = Vs, o.wv < a.wv && !o.e && !a.e && l.equals.call(o, a.v) && (a.wv = o.wv)), s.set(l, a), a;
}
function ua(e) {
  var t, n;
  return ((t = (n = oa(e)) !== null && n !== void 0 ? n : B == null ? void 0 : B.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Ur(e) {
  var t = Ze;
  try {
    return Ze = !0, e();
  } finally {
    Ze = t;
  }
}
var _u = [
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
], nv = [
  ..._u,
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
], gu = ["touchstart", "touchmove"];
function mu(e) {
  return gu.includes(e);
}
var wu = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], rv = [
  ...wu,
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
], $n = /* @__PURE__ */ Symbol("events"), br = /* @__PURE__ */ Symbol("propagation stopped at"), ca = /* @__PURE__ */ new Set(), Ai = /* @__PURE__ */ new Set();
function bu(e, t, n, r = {}) {
  var i = k != null;
  function l(...s) {
    if (i) return Pr(() => n == null ? void 0 : n.apply(this, s));
    var a = s[0];
    if (r.capture || Ci.call(t, a), r.capture || a[br] !== t) return Pr(() => n == null ? void 0 : n.call(this, a));
  }
  return Ws(t, e, l, r), l;
}
function yu(e, t, n, r, i) {
  var l = {
    capture: r,
    passive: i
  }, s = bu(e, t, n, l);
  k == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && el(() => {
    Go(t, e, s, l);
  });
}
function R(e, t, n) {
  var r;
  ((r = t[$n]) !== null && r !== void 0 ? r : t[$n] = {})[e] = n;
}
function Ln(e) {
  for (var t = 0; t < e.length; t++) ca.add(e[t]);
  for (var n of Ai) n(e);
}
var cr = /* @__PURE__ */ new Map();
function ku(e) {
  var t = /* @__PURE__ */ new Set(), n = (r) => {
    for (var i = 0; i < r.length; i++) {
      var l = r[i];
      if (!t.has(l)) {
        t.add(l);
        var s = mu(l);
        for (const c of [e, document]) {
          var a = cr.get(c);
          a === void 0 && (a = /* @__PURE__ */ new Map(), cr.set(c, a));
          var o = a.get(l);
          o === void 0 ? (c.addEventListener(l, Ci, { passive: s }), a.set(l, 1)) : a.set(l, o + 1);
        }
      }
    }
  };
  return n(Lr(ca)), Ai.add(n), () => {
    for (var r of t) for (const s of [e, document]) {
      var i = cr.get(s), l = i.get(r);
      --l == 0 ? (s.removeEventListener(r, Ci), i.delete(r), i.size === 0 && cr.delete(s)) : i.set(r, l);
    }
    Ai.delete(n);
  };
}
var li = null, si = !1;
function Ci(e) {
  var t, n = this, r = e.cancelBubble;
  if (!(r && e[br] === n)) {
    r || delete e[br];
    var i = n.ownerDocument, l = e.type, s = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], a = s[0] || e.target;
    li = e, si || (si = !0, setTimeout(() => {
      si = !1, li = null;
    }));
    var o = 0, c = li === e && e[$n];
    if (c) {
      var v = s.indexOf(c);
      if (v !== -1 && (n === document || n === window)) {
        e[$n] = n;
        return;
      }
      var h = s.indexOf(n);
      if (h === -1) return;
      v <= h && (o = v);
    }
    if (a = s[o] || e.target, a !== n) {
      Rr(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || i;
        }
      });
      var d = U, g = Y;
      Fe(null), pt(null);
      try {
        for (var _, b = []; a !== null && a !== n; ) {
          try {
            var u, m = (u = a[$n]) === null || u === void 0 ? void 0 : u[l];
            m != null && (!a.disabled || e.target === a) && m.call(a, e);
          } catch (w) {
            _ ? b.push(w) : _ = w;
          }
          if (e.cancelBubble) {
            r || (e[br] = n);
            break;
          }
          o++, a = o < s.length ? s[o] : null;
        }
        if (_) {
          for (let w of b) queueMicrotask(() => {
            throw w;
          });
          throw _;
        }
      } finally {
        a = null, e[$n] = n, delete e.currentTarget, Fe(d), pt(g);
      }
    }
  }
}
var bn, ai = ((bn = globalThis) === null || bn === void 0 || (bn = bn.window) === null || bn === void 0 ? void 0 : bn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Su(e) {
  var t;
  return (t = ai == null ? void 0 : ai.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function xu(e) {
  var t = Ls("template");
  return Wo(t, Su(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Mn(e, t) {
  var n = Y;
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
    if (J)
      return Mn(Z, null), Z;
    r === void 0 && (r = xu(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ Pt(r)));
    var l = zo(r, !0);
    return n ? Mn(/* @__PURE__ */ Pt(l), qs(l)) : Mn(l, l), l;
  };
}
function va() {
  if (J)
    return Mn(Z, null), Z;
  var e = vn(), t = Oo(""), n = cn();
  return it(e, t), it(e, n), Mn(t, n), e;
}
function ae(e, t) {
  if (J) {
    var n = Y;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = Z), Dr();
    return;
  }
  e !== null && pn(e, t);
}
var Tu = qr | Nn, fa = !1, ct = /* @__PURE__ */ new WeakMap(), Pi = /* @__PURE__ */ new WeakMap(), Et = /* @__PURE__ */ new WeakMap(), nr = /* @__PURE__ */ new WeakMap(), Te = /* @__PURE__ */ new WeakMap(), et = /* @__PURE__ */ new WeakMap(), Xe = /* @__PURE__ */ new WeakMap(), tt = /* @__PURE__ */ new WeakMap(), En = /* @__PURE__ */ new WeakMap(), vr = /* @__PURE__ */ new WeakMap(), fr = /* @__PURE__ */ new WeakMap(), ge = /* @__PURE__ */ new WeakSet(), $u = class {
  constructor(e, t, n, r) {
    var i, l;
    Hi(this, ge), X(this, "parent", void 0), X(this, "is_pending", !1), X(this, "transform_error", void 0), F(this, ct, void 0), F(this, Pi, J ? Z : null), F(this, Et, void 0), F(this, nr, void 0), F(this, Te, void 0), F(this, et, null), F(this, Xe, null), F(this, tt, null), F(this, En, null), X(this, "local_pending_count", 0), F(this, vr, !1), F(this, fr, []), X(this, "effect_pending", null), X(this, "effect_pending_subscriber", null), Q(ct, this, e), Q(Et, this, t), Q(nr, this, (s) => {
      var a = Y;
      a.b = this, a.f |= 128, n(s);
    }), this.parent = Y.b, this.transform_error = (i = r != null ? r : (l = this.parent) === null || l === void 0 ? void 0 : l.transform_error) !== null && i !== void 0 ? i : ((s) => s), Q(Te, this, Gr(() => {
      if (J) {
        const s = zi(f(Pi, this));
        Dr();
        const a = ee && s === "[!";
        if (s.startsWith("[?")) {
          const o = JSON.parse(s.slice(2));
          $(ge, this, Mu).call(this, o);
        } else a ? $(ge, this, Au).call(this) : $(ge, this, Eu).call(this);
      } else $(ge, this, ha).call(this);
      if (ee && t.pending) return () => {
        un.delete(this);
      };
    }, Tu)), J && Q(ct, this, Z);
  }
  defer_effect(e) {
    f(fr, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(f(et, this));
  }
  reveal() {
    if (this.is_pending = !1, ee && un.delete(this), f(Xe, this) && On(f(Xe, this), () => {
      Q(Xe, this, null);
    }), f(En, this)) {
      var e = he ? Bt(f(Te, this).r) : null;
      try {
        pn(f(ct, this), f(En, this)), Q(En, this, null);
      } finally {
        he && Nt(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of f(fr, this))
      Ee(t, ht), e.push(t);
    f(fr, this).length = 0;
  }
  update_effect_pending(e) {
    ee && (this.local_pending_count += e, !(!this.effect_pending || f(vr, this)) && (Q(vr, this, !0), Gt(() => {
      Q(vr, this, !1), this.effect_pending && Mr(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === zt || !fa || !f(Et, this).onerror && !f(Et, this).failed) throw e;
    ee && (P != null && P.is_fork) ? (f(et, this) && P.skip_effect(f(et, this)), f(Xe, this) && P.skip_effect(f(Xe, this)), f(tt, this) && P.skip_effect(f(tt, this)), P.oncommit(() => {
      $(ge, this, an).call(this) || $(ge, this, ql).call(this, e);
    })) : $(ge, this, ql).call(this, e);
  }
};
function Eu() {
  var e = J;
  try {
    Q(et, this, Ke(() => f(nr, this).call(this, f(ct, this))));
  } catch (t) {
    e && He(!0), this.error(t);
  }
}
function Mu(e) {
  const t = f(Et, this).failed, { reset: n, invoke_onerror: r } = $(ge, this, da).call(this, e);
  Gt(r), t && Q(tt, this, Ke(() => {
    t(f(ct, this), () => e, () => n);
  }));
}
function da(e) {
  var t = !1, n = !1;
  const r = () => {
    if (!$(ge, this, an).call(this)) {
      if (t) {
        Fa();
        return;
      }
      t = !0, n && ro(), f(tt, this) !== null && On(f(tt, this), () => {
        Q(tt, this, null);
      }), $(ge, this, ul).call(this, () => {
        $(ge, this, ha).call(this);
      });
    }
  };
  return {
    reset: r,
    invoke_onerror: () => {
      if (!$(ge, this, an).call(this))
        try {
          var l, s;
          n = !0, (l = (s = f(Et, this)).onerror) === null || l === void 0 || l.call(s, e, r), n = !1;
        } catch (a) {
          vt(a, f(Te, this) && f(Te, this).parent);
        }
    }
  };
}
function an() {
  return (f(Te, this).f & (vs | wi)) !== 0;
}
function Au() {
  const e = f(Et, this).pending;
  !ee || !e || (this.is_pending = !0, Q(Xe, this, Ke(() => e(f(ct, this)))), Gt(() => {
    if (!$(ge, this, an).call(this)) {
      var t = he ? Bt(f(Te, this).r) : null, n = Q(En, this, vn()), r = cn();
      it(n, r);
      try {
        Q(et, this, $(ge, this, ul).call(this, () => Ke(() => f(nr, this).call(this, r))));
        var i = It.ensure();
        !ee || this.is_ready(i) ? this.reveal() : un.add(this);
      } catch (l) {
        try {
          this.error(l);
        } catch (s) {
          vt(s, f(Te, this).parent);
        }
      } finally {
        he && Nt(t);
      }
    }
  }));
}
function ha() {
  try {
    this.local_pending_count = 0, Q(et, this, Ke(() => {
      f(nr, this).call(this, f(ct, this));
    }));
    const n = ee ? f(Et, this).pending : void 0;
    var e = It.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = Q(En, this, vn());
      rl(f(et, this), t), Q(Xe, this, Ke(() => n(f(ct, this)))), un.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function ul(e) {
  var t = Y, n = U, r = me;
  pt(f(Te, this)), Fe(f(Te, this)), Cn(f(Te, this).ctx);
  var i = he ? Bt(f(Te, this).r) : null;
  try {
    return It.ensure(), e();
  } finally {
    pt(t), Fe(n), Cn(r), he && Nt(i);
  }
}
function ql(e) {
  if (!fa) return;
  ee && this.is_pending && (this.is_pending = !1, un.delete(this)), f(et, this) && (Ne(f(et, this)), Q(et, this, null)), f(Xe, this) && (Ne(f(Xe, this)), Q(Xe, this, null)), f(tt, this) && (Ne(f(tt, this)), Q(tt, this, null)), J && (Re(f(Pi, this)), je(), Re(yr()));
  let t = f(Et, this).failed;
  const n = (r) => {
    if ($(ge, this, an).call(this)) return;
    const { reset: i, invoke_onerror: l } = $(ge, this, da).call(this, r);
    l(), t && !$(ge, this, an).call(this) && Q(tt, this, $(ge, this, ul).call(this, () => {
      try {
        return Ke(() => {
          var s = Y;
          s.b = this, s.f |= 128, t(f(ct, this), () => r, () => i);
        });
      } catch (s) {
        return vt(s, f(Te, this).parent), null;
      }
    }));
  };
  Gt(() => {
    if (!$(ge, this, an).call(this)) {
      var r;
      try {
        r = this.transform_error(e);
      } catch (i) {
        vt(i, f(Te, this) && f(Te, this).parent);
        return;
      }
      r !== null && typeof r == "object" && typeof r.then == "function" ? r.then(n, (i) => vt(i, f(Te, this) && f(Te, this).parent)) : n(r);
    }
  });
}
var jl = !0;
function we(e, t) {
  var n, r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== ((n = e[hr]) !== null && n !== void 0 ? n : e[hr] = _n(e)) && (e[hr] = r, jo(e, `${r}`));
}
function gn(e, t) {
  return pa(e, t);
}
function Cu(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const r = t.target, i = J, l = Z;
  try {
    for (var s = /* @__PURE__ */ Pt(r); s && (gt(s) !== 8 || _n(s) !== "["); ) s = /* @__PURE__ */ _t(s);
    if (!s) throw zt;
    He(!0), Re(s);
    const a = pa(e, {
      ...t,
      anchor: s
    });
    return ee && P !== null && P.commit_writes(), He(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== zt && console.warn("Failed to hydrate: ", a), t.recover === !1 && Za(), Yi(r), He(!1), gn(e, t);
  } finally {
    He(i), Re(l);
  }
}
function pa(e, t) {
  if (he && t.renderer) {
    var n = Bt(t.renderer);
    try {
      return Dl(e, t);
    } finally {
      Nt(n);
    }
  }
  return Dl(e, t);
}
function Dl(e, { target: t, anchor: n, props: r = {}, events: i, context: l, intro: s = !0, transformError: a, renderer: o }) {
  var c = void 0, v = Xo(() => {
    var h = n != null ? n : it(t, cn());
    new $u(h, { pending: () => {
    } }, (g) => {
      dn({});
      var _ = me;
      if (l && (_.c = l), i && (r.$$events = i), J && Mn(g, null), jl = s, c = e(g, r) || Ji(), jl = !0, J && (Y.nodes.end = Z, Z === null || gt(Z) !== 8 || _n(Z) !== "]"))
        throw jr(), zt;
      hn();
    }, a);
    var d = o ? null : ku(t);
    return () => {
      if (d == null || d(), h !== n) {
        var g = js(h);
        g && qo(g, h);
      }
    };
  });
  return Bi.set(c, v), c;
}
var Bi = /* @__PURE__ */ new WeakMap();
function Pu(e, t) {
  const n = Bi.get(e);
  return n ? (Bi.delete(e), n(t)) : Promise.resolve();
}
var jt = /* @__PURE__ */ new WeakMap(), Dt = /* @__PURE__ */ new WeakMap(), yt = /* @__PURE__ */ new WeakMap(), Wn = /* @__PURE__ */ new WeakMap(), oi = /* @__PURE__ */ new WeakMap(), ui = /* @__PURE__ */ new WeakMap(), ci = /* @__PURE__ */ new WeakMap(), vi = /* @__PURE__ */ new WeakMap(), Bu = class {
  constructor(e, t = !0) {
    X(this, "anchor", void 0), F(this, jt, /* @__PURE__ */ new Map()), F(this, Dt, /* @__PURE__ */ new Map()), F(this, yt, /* @__PURE__ */ new Map()), F(this, Wn, /* @__PURE__ */ new Set()), F(this, oi, !0), F(this, ui, null), F(this, ci, (n) => {
      if (f(jt, this).has(n)) {
        var r = he ? Bt(f(ui, this)) : null;
        try {
          var i = f(jt, this).get(n), l = f(Dt, this).get(i);
          if (l)
            Cr(l), f(Wn, this).delete(i);
          else {
            var s = f(yt, this).get(i);
            s && (Cr(s.effect), f(Dt, this).set(i, s.effect), f(yt, this).delete(i), Zi(qs(s.fragment)), pn(this.anchor, s.fragment), l = s.effect, l.f &= ~ln);
          }
          f(vi, this).call(this, n);
          for (const [a, o] of f(Dt, this)) {
            if (a === i || f(Wn, this).has(a)) continue;
            const c = () => {
              if (Array.from(f(jt, this).values()).includes(a)) {
                var v = vn();
                rl(o, v), it(v, cn()), f(yt, this).set(a, {
                  effect: o,
                  fragment: v
                });
              } else Ne(o);
              f(Wn, this).delete(a), f(Dt, this).delete(a);
            };
            f(oi, this) || !l ? (f(Wn, this).add(a), On(o, c, !1)) : c();
          }
        } finally {
          he && Nt(r);
        }
      }
    }), F(this, vi, (n) => {
      for (const i of f(jt, this).keys()) (i === n || !i.linked) && f(jt, this).delete(i);
      const r = Array.from(f(jt, this).values());
      for (const [i, l] of f(yt, this)) r.includes(i) || (Ne(l.effect), f(yt, this).delete(i));
    }), this.anchor = e, Q(oi, this, t), Q(ui, this, k);
  }
  ensure(e, t) {
    var n = P, r = Os();
    if (t && !f(Dt, this).has(e) && !f(yt, this).has(e))
      if (r) {
        var i = vn(), l = cn();
        it(i, l);
        var s = Ke(() => t(l));
        s.f |= ln, n.unskip_new_effect(s), f(yt, this).set(e, {
          effect: s,
          fragment: i
        });
      } else f(Dt, this).set(e, Ke(() => t(this.anchor)));
    if (f(jt, this).set(n, e), r) {
      for (const [a, o] of f(Dt, this)) a === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [a, o] of f(yt, this)) a === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(f(ci, this)), n.ondiscard(f(vi, this));
    } else
      J && (this.anchor = Z), f(ci, this).call(this, n);
  }
};
function Qe(e, t, n = !1) {
  var r;
  J && (r = Z, Dr());
  var i = new Bu(e), l = n ? qr : 0;
  function s(a, o) {
    if (J) {
      var c = zi(r);
      if (a !== parseInt(c.substring(1))) {
        var v = yr();
        Re(v), i.anchor = v, He(!1), i.ensure(a, o), He(!0);
        return;
      }
    }
    i.ensure(a, o);
  }
  Gr(() => {
    var a = !1;
    t((o, c = 0) => {
      a = !0, s(c, o);
    }), a || s(-1, null);
  }, l);
}
var Kl = [...` 	
\r\f \v\uFEFF`];
function Nu(e, t, n) {
  var r = e == null ? "" : "" + e;
  if (t && (r = r ? r + " " + t : t), n) {
    for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
    else if (r.length)
      for (var l = i.length, s = 0; (s = r.indexOf(i, s)) >= 0; ) {
        var a = s + l;
        (s === 0 || Kl.includes(r[s - 1])) && (a === r.length || Kl.includes(r[a])) ? r = (s === 0 ? "" : r.substring(0, s)) + r.substring(a + 1) : s = a;
      }
  }
  return r === "" ? null : r;
}
function Iu(e, t) {
  return t;
}
function Ou(e, t, n) {
  for (var r = [], i = t.length, l, s = 0; s < i; s++) {
    let h = t[s];
    On(h, () => {
      if (l) {
        if (l.pending.delete(h), l.done.add(h), l.pending.size === 0) {
          var d = e.outrogroups;
          Ni(e, Lr(l.done)), d.delete(l), d.size === 0 && (e.outrogroups = null);
        }
      } else r.push(h);
    }, !1);
  }
  if (r.length === i) {
    var a = n !== null && e.pending.size === 0;
    if (a) {
      var o = n, c = js(o);
      Yi(c), it(c, o), e.items.clear();
    }
    Ni(e, t, !a);
  } else {
    var v;
    l = {
      pending: new Set(t),
      done: new Set(r)
    };
    for (const h of r) l.pending.delete(h);
    ((v = e.outrogroups) !== null && v !== void 0 ? v : e.outrogroups = /* @__PURE__ */ new Set()).add(l);
  }
}
function _a(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const r of n) t.add(e.items.get(r).e);
  return t;
}
function Ni(e, t, n = !0) {
  for (var r = e.pending.size > 0 ? _a(e) : void 0, i = 0; i < t.length; i++) {
    var l = t[i];
    if (r != null && r.has(l)) {
      l.f |= ln;
      const s = vn();
      rl(l, s), l !== e.effect.last && (Ye(e, l.prev, l.next), Ye(e, e.effect.last, l), Ye(e, l, null));
    } else Ne(t[i], n);
  }
}
function Lu(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var Wl = /* @__PURE__ */ new WeakMap(), zl = {};
function Gl() {
  var e = Wl.get(k != null ? k : zl);
  if (e) return e;
  var t = cn();
  if (k) {
    var n = vn();
    it(n, t);
  }
  return Wl.set(k != null ? k : zl, t), t;
}
function An(e, t, n, r, i, l = null) {
  var s = e, a = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = k;
  if (o) {
    var v = e;
    s = J ? Re(/* @__PURE__ */ Pt(v)) : it(v, cn());
  }
  J && Dr();
  var h = null, d = /* @__PURE__ */ ks(() => {
    var T = n();
    return os(T) ? T : T == null ? [] : Lr(T);
  }), g = /* @__PURE__ */ new Map(), _ = !0;
  function b(T) {
    if ((w.effect.f & 16384) === 0) {
      var S = he ? Bt(c) : null;
      try {
        w.pending.delete(T);
        var I = p(d);
        w.fallback = h, Ru(w, I, s, t, r), h !== null && (I.length === 0 ? (h.f & 33554432) === 0 ? Cr(h) : (h.f ^= ln, Hn(h, null, s)) : On(h, () => {
          h = null;
        }));
      } finally {
        he && Nt(S);
      }
      m();
    }
  }
  function u(T) {
    w.pending.delete(T), (w.effect.f & 16384) === 0 && m();
  }
  function m() {
    for (var T, S = w.effect.last; S !== null; ) {
      var I = S.prev;
      if ((S.f & 32) !== 0 && S !== h) {
        var W;
        if ((S.f & 33554432) === 0) break;
        (W = T) !== null && W !== void 0 || (T = _a(w)), !T.has(S) && !Lu(w, S) && Ne(S);
      }
      S = I;
    }
  }
  var w = {
    effect: Gr(() => {
      var T = p(d), S = T.length;
      let I = !1;
      J && zi(s) === "[!" != (S === 0) && (s = yr(), Re(s), He(!1), I = !0);
      for (var W = /* @__PURE__ */ new Set(), K = P, j = Os(), re = 0; re < S; re += 1) {
        J && gt(Z) === 8 && _n(Z) === "]" && (s = Z, I = !0, He(!1));
        var ce = T[re], te = r(ce, re);
        if (0)
          var ve;
        var z = _ ? null : a.get(te);
        z ? (z.v && Mr(z.v, ce), z.i && Mr(z.i, re), j && K.unskip_effect(z.e)) : (z = qu(a, _ ? s : Gl(), ce, te, re, i, t, n), _ || (z.e.f |= ln, j && K.unskip_new_effect(z.e)), a.set(te, z)), W.add(te);
      }
      if (S === 0 && l && !h && (_ ? h = Ke(() => l(s)) : (h = Ke(() => l(Gl())), h.f |= ln, j && K.unskip_new_effect(h))), j && h !== null && (S === 0 ? K.unskip_effect(h) : K.skip_effect(h)), S > W.size && Ua("", "", ""), J && S > 0 && Re(yr()), !_)
        if (g.set(K, W), j) {
          for (const [y, A] of a) W.has(y) || K.skip_effect(A.e);
          K.oncommit(b), K.ondiscard(u);
        } else b(K);
      I && He(!0), p(d);
    }),
    flags: t,
    items: a,
    pending: g,
    outrogroups: null,
    fallback: h
  };
  _ = !1, J && (s = Z);
}
function zn(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function Ru(e, t, n, r, i) {
  var l = (r & 8) !== 0, s = t.length, a = e.items, o = zn(e.effect.first), c, v = null, h, d = [], g = [], _, b, u, m;
  if (l) {
    for (m = 0; m < s; m += 1)
      if (_ = t[m], b = i(_, m), u = a.get(b).e, (u.f & 33554432) === 0) {
        var w, T;
        (w = u.nodes) === null || w === void 0 || (w = w.a) === null || w === void 0 || w.measure(), ((T = h) !== null && T !== void 0 ? T : h = /* @__PURE__ */ new Set()).add(u);
      }
  }
  for (m = 0; m < s; m += 1) {
    if (_ = t[m], b = i(_, m), u = a.get(b).e, e.outrogroups !== null) for (const xe of e.outrogroups)
      xe.pending.delete(u), xe.done.delete(u);
    if ((u.f & 8192) !== 0 && (Cr(u), l)) {
      var S, I;
      (S = u.nodes) === null || S === void 0 || (S = S.a) === null || S === void 0 || S.unfix(), ((I = h) !== null && I !== void 0 ? I : h = /* @__PURE__ */ new Set()).delete(u);
    }
    if ((u.f & 33554432) !== 0)
      if (u.f ^= ln, u === o) Hn(u, null, n);
      else {
        var W = v ? v.next : o;
        u === e.effect.last && (e.effect.last = u.prev), u.prev && (u.prev.next = u.next), u.next && (u.next.prev = u.prev), Ye(e, v, u), Ye(e, u, W), Hn(u, W, n), v = u, d = [], g = [], o = zn(v.next);
        continue;
      }
    if (u !== o) {
      if (c !== void 0 && c.has(u)) {
        if (d.length < g.length) {
          var K = g[0], j;
          v = K.prev;
          var re = d[0], ce = d[d.length - 1];
          for (j = 0; j < d.length; j += 1) Hn(d[j], K, n);
          for (j = 0; j < g.length; j += 1) c.delete(g[j]);
          Ye(e, re.prev, ce.next), Ye(e, v, re), Ye(e, ce, K), o = K, v = ce, m -= 1, d = [], g = [];
        } else
          c.delete(u), Hn(u, o, n), Ye(e, u.prev, u.next), Ye(e, u, v === null ? e.effect.first : v.next), Ye(e, v, u), v = u;
        continue;
      }
      for (d = [], g = []; o !== null && o !== u; ) {
        var te;
        ((te = c) !== null && te !== void 0 ? te : c = /* @__PURE__ */ new Set()).add(o), g.push(o), o = zn(o.next);
      }
      if (o === null) continue;
    }
    (u.f & 33554432) === 0 && d.push(u), v = u, o = zn(u.next);
  }
  if (e.outrogroups !== null) {
    for (const xe of e.outrogroups) if (xe.pending.size === 0) {
      var ve;
      Ni(e, Lr(xe.done)), (ve = e.outrogroups) === null || ve === void 0 || ve.delete(xe);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var z = [];
    if (c !== void 0)
      for (u of c) (u.f & 8192) === 0 && z.push(u);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && z.push(o), o = zn(o.next);
    var y = z.length;
    if (y > 0) {
      var A = (r & 4) !== 0 && s === 0 ? n : null;
      if (l) {
        var Me, Ue;
        for (m = 0; m < y; m += 1) {
          var Ht, st = (Ht = z[m].nodes) === null || Ht === void 0 ? void 0 : Ht.a;
          st == null || st.measure(), st == null || st.capture_size();
        }
        for (m = 0; m < y; m += 1) (Me = z[m].nodes) === null || Me === void 0 || (Me = Me.a) === null || Me === void 0 || Me.set_position();
        for (m = 0; m < y; m += 1) (Ue = z[m].nodes) === null || Ue === void 0 || (Ue = Ue.a) === null || Ue === void 0 || Ue.set_transform();
      }
      Ou(e, z, A);
    }
  }
  l && Gt(() => {
    if (h !== void 0)
      for (u of h) {
        var xe;
        (xe = u.nodes) === null || xe === void 0 || (xe = xe.a) === null || xe === void 0 || xe.apply();
      }
  });
}
function qu(e, t, n, r, i, l, s, a) {
  var o = (s & 1) !== 0 ? (s & 16) === 0 ? /* @__PURE__ */ Vi(n, !1, !1) : Zn(n) : null, c = (s & 2) !== 0 ? Zn(i) : null;
  return {
    v: o,
    i: c,
    e: Ke(() => (l(t, o != null ? o : n, c != null ? c : i, a), () => {
      e.delete(r);
    }))
  };
}
function Hn(e, t, n) {
  if (e.nodes)
    for (var r = e.nodes.start, i = e.nodes.end, l = t && (t.f & 33554432) === 0 ? t.nodes.start : n; r !== null; ) {
      var s = /* @__PURE__ */ _t(r);
      if (pn(l, r), r === i) return;
      r = s;
    }
}
function Ye(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function Tt(e, t, n, r, i, l) {
  var s = e[yi];
  if (J || s !== n || s === void 0 || he && k !== null) {
    var a = Nu(n, r, l);
    (!J || a !== zr(e, "class")) && (a == null ? Ks(e, "class") : t ? e.className = a : Rs(e, "class", a)), e[yi] = n;
  } else if (l && i !== l) for (var o in l) {
    var c = !!l[o];
    (i == null || c !== !!i[o]) && Jo(e, o, c);
  }
  return l;
}
var ju = /* @__PURE__ */ Symbol("is custom element"), Du = /* @__PURE__ */ Symbol("is html"), Ku = za ? "link" : "LINK";
function rr(e) {
  if (J) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, Bl(e, "value")) {
          var r = e.value;
          Ct(e, "value", null), e.value = r;
        }
        if (Bl(e, "checked")) {
          var i = e.checked;
          Ct(e, "checked", null), e.checked = i;
        }
      }
    };
    e[Fn] = n, Gt(n), Us();
  }
}
function Jl(e, t) {
  var n = cl(e);
  n.value === (n.value = t != null ? t : void 0) || k == null && typeof t == "string" && e.value === t || Do(e, t);
}
function Wu(e, t) {
  var n = cl(e);
  n.checked !== (n.checked = t != null ? t : void 0) && Ko(e, t);
}
function Ct(e, t, n, r) {
  var i = cl(e);
  if (J && (i[t] = zr(e, t), t === "src" || t === "srcset" || t === "href" && Qi(e) === Ku)) {
    r || Ju(e, t, n != null ? n : "");
    return;
  }
  var l = i[t];
  l !== (i[t] = n) && (n == null ? Ks(e, t) : typeof n != "string" && Gu(e).has(t) ? e[t] = n : J && (typeof n == "number" || typeof n == "boolean") && l === String(n) || Rs(e, t, n));
}
function cl(e) {
  var t;
  return (t = e[bi]) !== null && t !== void 0 ? t : e[bi] = {
    [ju]: Qi(e).includes("-"),
    [Du]: k == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var Hl = /* @__PURE__ */ new Map(), zu = /* @__PURE__ */ new Set();
function Gu(e) {
  if (k) return zu;
  var t = zr(e, "is"), n = t || Qi(e), r = Hl.get(n);
  if (r) return r;
  r = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && Hl.set(n, r);
  for (var i, l = e, s = Element.prototype; s !== l; ) {
    i = Ba(l);
    for (var a in i) i[a].set && a !== "innerHTML" && a !== "textContent" && a !== "innerText" && r.add(a);
    l = us(l);
  }
  return r;
}
function Ju(e, t, n) {
  var r;
}
function Ii(e, t) {
  return e === t || k != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function Fl(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function Hu(e, t) {
  if (k != null) return !0;
  var n = Fl(e.srcset), r = Fl(t);
  return r.length === n.length && r.every(([i, l], s) => l === n[s][1] && (Ii(n[s][0], i) || Ii(i, n[s][0])));
}
function vl(e, t, n = t) {
  var r = /* @__PURE__ */ new WeakSet();
  ru(e, "input", async (i) => {
    var l = i ? e.defaultValue : e.value;
    if (l = fi(e) ? di(l) : l, n(l), P !== null && r.add(P), await hu(), l !== (l = t())) {
      var s, a = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (s = l) !== null && s !== void 0 ? s : "", o !== null) {
        var v = e.value.length;
        a === o && o === c && v > c ? (e.selectionStart = v, e.selectionEnd = v) : (e.selectionStart = a, e.selectionEnd = Math.min(o, v));
      }
    }
  }), (J && e.defaultValue !== e.value || Ur(t) == null && e.value) && (n(fi(e) ? di(e.value) : e.value), P !== null && r.add(P)), tl(() => {
    var i = t();
    e === document.activeElement && r.has(se) || fi(e) && i === di(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i != null ? i : "");
  });
}
function fi(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function di(e) {
  return e === "" ? null : +e;
}
var ga, Sn = /* @__PURE__ */ new WeakMap(), Or = /* @__PURE__ */ new WeakMap(), hi = /* @__PURE__ */ new WeakMap(), Ul = /* @__PURE__ */ new WeakSet(), ma = class {
  constructor(e) {
    Hi(this, Ul), F(this, Sn, /* @__PURE__ */ new WeakMap()), F(this, Or, void 0), F(this, hi, void 0), Q(hi, this, e);
  }
  observe(e, t) {
    var n = f(Sn, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), f(Sn, this).set(e, n), $(Ul, this, Fu).call(this).observe(e, f(hi, this)), () => {
      var r = f(Sn, this).get(e);
      r.delete(t), r.size === 0 && (f(Sn, this).delete(e), f(Or, this).unobserve(e));
    };
  }
};
ga = ma;
function Fu() {
  var e;
  return (e = f(Or, this)) !== null && e !== void 0 ? e : Q(Or, this, new ResizeObserver((t) => {
    for (var n of t) {
      ga.entries.set(n.target, n);
      for (var r of f(Sn, this).get(n.target) || []) r(n);
    }
  }));
}
X(ma, "entries", /* @__PURE__ */ new WeakMap());
function pi(e, t) {
  return e === t || (e == null ? void 0 : e[dr]) === t;
}
function Vr(e = Ji(), t, n, r) {
  var i = me.r, l = Y;
  return Qo(() => {
    var s, a;
    return tl(() => {
      s = a, a = (r == null ? void 0 : r()) || [], Ur(() => {
        pi(n(...a), e) || (t(e, ...a), s && pi(n(...s), e) && t(null, ...s));
      });
    }), () => {
      let o = l;
      for (; o !== i && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const c = () => {
        a && pi(n(...a), e) && t(null, ...a);
      }, v = o.teardown;
      o.teardown = () => {
        c(), v == null || v();
      };
    };
  }), e;
}
function wa(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), rn;
  const r = Ur(() => e.subscribe(t, n));
  return r.unsubscribe ? () => r.unsubscribe() : r;
}
var yn = [];
function Uu(e, t = rn) {
  let n = null;
  const r = /* @__PURE__ */ new Set();
  function i(a) {
    if (hs(e, a) && (e = a, n)) {
      const o = !yn.length;
      for (const c of r)
        c[1](), yn.push(c, e);
      if (o) {
        for (let c = 0; c < yn.length; c += 2) yn[c][0](yn[c + 1]);
        yn.length = 0;
      }
    }
  }
  function l(a) {
    i(a(e));
  }
  function s(a, o = rn) {
    const c = [a, o];
    return r.add(c), r.size === 1 && (n = t(i, l) || rn), a(e), () => {
      r.delete(c), r.size === 0 && n && (n(), n = null);
    };
  }
  return {
    set: i,
    update: l,
    subscribe: s
  };
}
function Vu(e) {
  let t;
  return wa(e, (n) => t = n)(), t;
}
var Oi = /* @__PURE__ */ Symbol("unmounted");
function Yu(e, t, n) {
  var r;
  const i = (r = n[t]) !== null && r !== void 0 ? r : n[t] = {
    store: null,
    source: /* @__PURE__ */ Vi(void 0),
    unsubscribe: rn
  };
  if (i.store !== e && !(Oi in n))
    if (i.unsubscribe(), i.store = e != null ? e : null, e == null)
      i.source.v = void 0, i.unsubscribe = rn;
    else {
      var l = !0;
      i.unsubscribe = wa(e, (s) => {
        l ? i.source.v = s : q(i.source, s);
      }), l = !1;
    }
  return e && Oi in n ? Vu(e) : p(i.source);
}
function Xu() {
  const e = {};
  function t() {
    el(() => {
      for (var n in e) e[n].unsubscribe();
      Rr(e, Oi, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function Qu(e) {
  return new Zu(e);
}
var Qt = /* @__PURE__ */ new WeakMap(), ot = /* @__PURE__ */ new WeakMap(), Zu = class {
  constructor(e) {
    var t, n;
    F(this, Qt, void 0), F(this, ot, void 0);
    var r = /* @__PURE__ */ new Map(), i = (a, o) => {
      var c = /* @__PURE__ */ Vi(o, !1, !1);
      return r.set(a, c), c;
    };
    const l = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(a, o) {
        var c;
        return p((c = r.get(o)) !== null && c !== void 0 ? c : i(o, Reflect.get(a, o)));
      },
      has(a, o) {
        var c;
        return o === Da ? !0 : (p((c = r.get(o)) !== null && c !== void 0 ? c : i(o, Reflect.get(a, o))), Reflect.has(a, o));
      },
      set(a, o, c) {
        var v;
        return q((v = r.get(o)) !== null && v !== void 0 ? v : i(o, c), c), Reflect.set(a, o, c);
      }
    }), s = {
      target: e.target,
      anchor: e.anchor,
      props: l,
      context: e.context,
      intro: (t = e.intro) !== null && t !== void 0 ? t : !1,
      recover: e.recover,
      transformError: e.transformError
    };
    Q(ot, this, e.hydrate ? Cu(e.component, s) : gn(e.component, s)), !ee && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && Ui(), Q(Qt, this, l.$$events);
    for (const a of Object.keys(f(ot, this)))
      a === "$set" || a === "$destroy" || a === "$on" || Rr(this, a, {
        get() {
          return f(ot, this)[a];
        },
        set(o) {
          f(ot, this)[a] = o;
        },
        enumerable: !0
      });
    f(ot, this).$set = (a) => {
      Object.assign(l, a);
    }, f(ot, this).$destroy = () => {
      Pu(f(ot, this));
    };
  }
  $set(e) {
    f(ot, this).$set(e);
  }
  $on(e, t) {
    f(Qt, this)[e] = f(Qt, this)[e] || [];
    const n = (...r) => t.call(this, ...r);
    return f(Qt, this)[e].push(n), () => {
      f(Qt, this)[e] = f(Qt, this)[e].filter((r) => r !== n);
    };
  }
  $destroy() {
    f(ot, this).$destroy();
  }
}, ec;
typeof HTMLElement == "function" && (ec = class extends HTMLElement {
  constructor(e, t, n) {
    super(), X(this, "$$ctor", void 0), X(this, "$$s", void 0), X(this, "$$c", void 0), X(this, "$$cn", !1), X(this, "$$d", {}), X(this, "$$r", !1), X(this, "$$p_d", {}), X(this, "$$l", {}), X(this, "$$l_u", /* @__PURE__ */ new Map()), X(this, "$$me", void 0), X(this, "$$shadowRoot", null), this.$$ctor = e, this.$$s = t, n && (this.$$shadowRoot = this.attachShadow(n));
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
          const l = Ls("slot");
          r !== "default" && (l.name = r), ae(i, l);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = tc(this);
      for (const r of this.$$s) r in n && (r === "default" && !this.$$d.children ? (this.$$d.children = e(r), t.default = !0) : t[r] = e(r));
      for (const r of this.attributes) {
        const i = this.$$g_p(r.name);
        i in this.$$d || (this.$$d[i] = _i(i, r.value, this.$$p_d, "toProp"));
      }
      for (const r in this.$$p_d) !(r in this.$$d) && this[r] !== void 0 && (this.$$d[r] = this[r], delete this[r]);
      this.$$c = Qu({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = Yo(() => {
        tl(() => {
          this.$$r = !0;
          for (const i of bl(this.$$c)) {
            var r;
            if (!(!((r = this.$$p_d[i]) === null || r === void 0) && r.reflect)) continue;
            this.$$d[i] = this.$$c[i];
            const l = _i(i, this.$$d[i], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = _i(e, n, this.$$p_d, "toProp"), (r = this.$$c) === null || r === void 0 || r.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return bl(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function _i(e, t, n, r) {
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
function tc(e) {
  const t = {};
  return e.childNodes.forEach((n) => {
    t[n.slot || "default"] = !0;
  }), t;
}
Io();
if (typeof window != "undefined") {
  var Vl, gi, Yl, mi;
  ((gi = (Vl = (mi = (Yl = globalThis).__svelte) !== null && mi !== void 0 ? mi : Yl.__svelte = {}).v) !== null && gi !== void 0 ? gi : Vl.v = /* @__PURE__ */ new Set()).add("5");
}
var Xl = (e) => {
  var t;
  return (t = document.querySelector(e)) === null || t === void 0 ? void 0 : t.click();
}, nc = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, Ql = [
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
    run: () => nc("#toggle-search")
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
    run: () => Xl("#btn-migrate-sqlite")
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
    run: () => Xl("#tts-open-btn")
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
function rc(e) {
  const t = e.trim().toLowerCase();
  return t ? Ql.filter((n) => {
    var r;
    return `${n.title} ${(r = n.keywords) !== null && r !== void 0 ? r : ""}`.toLowerCase().includes(t);
  }) : Ql;
}
var ic = /* @__PURE__ */ fe('<span class="cp-hint svelte-43etrz"> </span>'), lc = /* @__PURE__ */ fe('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), sc = /* @__PURE__ */ fe('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), ac = /* @__PURE__ */ fe('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function oc(e, t) {
  dn(t, !0);
  let n = /* @__PURE__ */ oe(!1), r = /* @__PURE__ */ oe(""), i = /* @__PURE__ */ oe(0), l = /* @__PURE__ */ oe(void 0);
  const s = /* @__PURE__ */ Wt(() => rc(p(r)));
  function a() {
    q(n, !0), q(r, ""), q(i, 0), queueMicrotask(() => {
      var _;
      return (_ = p(l)) === null || _ === void 0 ? void 0 : _.focus();
    });
  }
  function o() {
    q(n, !1);
  }
  function c(_) {
    const b = p(s)[_];
    if (b) {
      o();
      try {
        b.run();
      } catch (u) {
        console.warn("[CommandPalette] command failed:", u);
      }
    }
  }
  function v(_) {
    if ((_.ctrlKey || _.metaKey) && (_.key === "k" || _.key === "K")) {
      _.preventDefault(), p(n) ? o() : a();
      return;
    }
    p(n) && (_.key === "Escape" ? (_.preventDefault(), o()) : _.key === "ArrowDown" ? (_.preventDefault(), q(i, (p(i) + 1) % Math.max(p(s).length, 1))) : _.key === "ArrowUp" ? (_.preventDefault(), q(i, (p(i) - 1 + Math.max(p(s).length, 1)) % Math.max(p(s).length, 1))) : _.key === "Enter" && (_.preventDefault(), c(p(i))));
  }
  nt(() => (window.addEventListener("keydown", v), () => window.removeEventListener("keydown", v)));
  var h = va(), d = In(h), g = (_) => {
    var b = ac(), u = C(b), m = x(u, 2), w = C(m);
    rr(w), Vr(w, (S) => q(l, S), () => p(l));
    var T = x(w, 2);
    An(T, 23, () => p(s), (S) => S.id, (S, I, W) => {
      var K = lc(), j = C(K);
      let re;
      var ce = C(j), te = Ce(ce, !0), ve = x(ce, 2), z = (y) => {
        var A = ic(), Me = Ce(A, !0);
        Pe(() => we(Me, p(I).keywords)), ae(y, A);
      };
      Qe(ve, (y) => {
        p(I).keywords && y(z);
      }), M(j), M(K), Pe(() => {
        re = Tt(j, 1, "cp-item svelte-43etrz", null, re, { active: p(W) === p(i) }), Ct(j, "aria-selected", p(W) === p(i)), we(te, p(I).title);
      }), yu("mouseenter", j, () => q(i, p(W), !0)), R("click", j, () => c(p(W))), ae(S, K);
    }, (S) => {
      var I = sc();
      ae(S, I);
    }), M(T), je(2), M(m), M(b), R("click", u, o), R("input", w, () => q(i, 0)), vl(w, () => p(r), (S) => q(r, S)), ae(_, b);
  };
  Qe(d, (_) => {
    p(n) && _(g);
  }), ae(e, h), hn();
}
Ln(["click", "input"]);
var fl = Uu([]), uc = 0;
function Zl(e, t, n) {
  return new Promise((r) => {
    fl.update((i) => [...i, {
      id: ++uc,
      type: e,
      message: t,
      defaultValue: n,
      resolve: r
    }]);
  });
}
function cc(e) {
  fl.update((t) => {
    const [, ...n] = t, r = t[0];
    return r && r.resolve(e), n;
  });
}
var vc = /* @__PURE__ */ fe('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), fc = /* @__PURE__ */ fe('<div class="cm-overlay svelte-t7iaem" role="dialog" aria-modal="true"><button class="cm-backdrop svelte-t7iaem" aria-label="Đóng"></button> <div class="cm-box svelte-t7iaem" role="document" tabindex="-1"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div></div>');
function dc(e, t) {
  dn(t, !0);
  const n = () => Yu(fl, "$confirmQueue", r), [r, i] = Xu();
  let l = /* @__PURE__ */ oe(""), s = /* @__PURE__ */ oe(void 0);
  const a = /* @__PURE__ */ Wt(() => {
    var u;
    return (u = n()[0]) !== null && u !== void 0 ? u : null;
  }), o = /* @__PURE__ */ Wt(() => {
    var u;
    return ((u = p(a)) === null || u === void 0 ? void 0 : u.type) === "prompt";
  });
  nt(() => {
    if (p(a) && p(a).type === "prompt") {
      var u;
      q(l, (u = p(a).defaultValue) !== null && u !== void 0 ? u : "", !0), queueMicrotask(() => {
        var m, w;
        (m = p(s)) === null || m === void 0 || m.focus(), (w = p(s)) === null || w === void 0 || w.select();
      });
    }
  });
  function c(u) {
    cc(u), q(l, "");
  }
  function v() {
    p(a) && c(p(o) ? p(l) : !0);
  }
  function h() {
    p(a) && c(p(o) ? null : !1);
  }
  function d(u) {
    u.key === "Enter" ? (u.preventDefault(), v()) : u.key === "Escape" && (u.preventDefault(), h());
  }
  var g = va(), _ = In(g), b = (u) => {
    var m = fc(), w = C(m), T = x(w, 2), S = C(T), I = Ce(S, !0), W = x(S, 2), K = (te) => {
      var ve = vc();
      rr(ve), Vr(ve, (z) => q(s, z), () => p(s)), vl(ve, () => p(l), (z) => q(l, z)), ae(te, ve);
    };
    Qe(W, (te) => {
      p(o) && te(K);
    });
    var j = x(W, 2), re = C(j), ce = x(re, 2);
    M(j), M(T), M(m), Pe(() => {
      Ct(m, "aria-label", p(a).message), we(I, p(a).message);
    }), R("click", w, h), R("keydown", T, d), R("click", re, h), R("click", ce, v), ae(u, m);
  };
  Qe(_, (u) => {
    p(a) && u(b);
  }), ae(e, g), hn(), i();
}
Ln(["click", "keydown"]);
var hc = /* @__PURE__ */ fe("<!> <!> <!>", 1);
function pc(e) {
  var t = hc(), n = In(t);
  var r = x(n, 2);
  oc(r, {});
  var i = x(r, 2);
  dc(i, {}), ae(e, t);
}
var dl = "jarvis_agent_traces", hl = [
  dl,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var _c = 2592e6, gc = /* @__PURE__ */ new Set([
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
]), mc = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function xn(e) {
  let t = String(e == null ? "" : e);
  for (const n of mc)
    n.lastIndex = 0, t = t.replace(n, "[REDACTED]");
  return t;
}
function pl() {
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
function wc(e) {
  return gc.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function Li(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return xn(e);
  if (Array.isArray(e)) return e.map((n) => Li(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [r, i] of Object.entries(e))
      wc(r) || (n[r] = Li(i, t + 1));
    return n;
  }
  return e;
}
function bc(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: xn(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = xn(String(e.tool))), e.result != null && (t.result = xn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = Li(e.args)), e.model != null && (t.model = xn(String(e.model))), e.sessionId != null && (t.sessionId = xn(String(e.sessionId))), t;
}
function yc(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function ba(e, t = Date.now()) {
  const n = t - _c, r = e.filter(yc).map(bc).filter(Boolean).filter((i) => !Number.isFinite(i.ts) || i.ts >= n);
  return r.length <= 100 ? r : r.slice(r.length - 100);
}
function kc() {
  const e = pl();
  if (!e) return [];
  for (const t of hl) try {
    const n = e.getItem(t);
    if (n == null) continue;
    let r;
    try {
      r = JSON.parse(n);
    } catch (l) {
      continue;
    }
    if (!Array.isArray(r)) return [];
    const i = ba(r);
    try {
      e.setItem(dl, JSON.stringify(i));
    } catch (l) {
    }
    return i;
  } catch (n) {
    return [];
  }
  return [];
}
function Sc(e) {
  const t = pl(), n = ba(Array.isArray(e) ? e : []);
  if (t) try {
    const r = JSON.stringify(n);
    t.setItem(dl, r);
    for (const i of hl) try {
      t.setItem(i, r);
    } catch (l) {
    }
  } catch (r) {
  }
  return n;
}
function xc() {
  const e = pl();
  if (e) for (const t of hl) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var Ri = 280, qi = 560, ya = 360, es = "jarvis_side_panel_width", ts = "jarvis_side_panel_open", ji = /* @__PURE__ */ new Set();
function Tc(e, t, n, r) {
  try {
    const i = Number(localStorage.getItem(e));
    if (Number.isFinite(i) && i >= n && i <= r) return i;
  } catch (i) {
  }
  return t;
}
function $c(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function Ec() {
  const e = xt({
    rightPanelOpen: $c(ts, !1),
    rightPanelWidth: Tc(es, ya, Ri, qi),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: kc()
  }), t = () => {
    const r = { ...e };
    ji.forEach((i) => {
      try {
        i(r);
      } catch (l) {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: r }));
  }, n = () => {
    try {
      localStorage.setItem(es, String(e.rightPanelWidth)), localStorage.setItem(ts, String(e.rightPanelOpen));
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
      e.rightPanelWidth = Math.min(qi, Math.max(Ri, Math.round(r))), n(), t();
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
        Sc(e.agentTrace);
      } catch (i) {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        xc();
      } catch (r) {
      }
      t();
    }
  };
}
var de = Ec();
function ka(e) {
  return ji.add(e), () => ji.delete(e);
}
function Mc() {
  return { ...de.state };
}
var Ac = {
  min: Ri,
  max: qi,
  default: ya
}, Cc = /* @__PURE__ */ fe("<span>Dừng</span> 🛑", 1), Pc = /* @__PURE__ */ fe('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), Bc = /* @__PURE__ */ fe('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function Nc(e, t) {
  dn(t, !0);
  let n = /* @__PURE__ */ oe(null), r = /* @__PURE__ */ Wt(() => de.state.composerSending);
  function i() {
    const u = p(n);
    u && (u.style.height = "auto", u.style.height = Math.min(u.scrollHeight, 150) + "px");
  }
  function l() {
    var u, m;
    const w = p(n);
    if (w) {
      try {
        localStorage.setItem("jarvis_draft", w.value);
      } catch (T) {
      }
      i(), (u = (m = window).updateTokenCount) === null || u === void 0 || u.call(m);
    }
  }
  function s(u) {
    const m = p(n);
    if (m && u.key === "Enter") {
      var w, T;
      const W = m.value.trim();
      if (W.startsWith("/") && (!((w = (T = window).executeChatSlashCommand) === null || w === void 0) && w.call(T, W))) {
        var S, I;
        u.preventDefault(), m.value = "", m.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (K) {
        }
        (S = (I = window).updateTokenCount) === null || S === void 0 || S.call(I);
        return;
      }
      (u.ctrlKey || u.metaKey) && (u.preventDefault(), o());
    }
  }
  function a() {
    o();
  }
  function o() {
    window.dispatchEvent(new CustomEvent("jarvis:composer-send"));
  }
  nt(() => {
    var u, m;
    if (p(n)) {
      try {
        p(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (w) {
      }
      i(), (u = (m = window).updateTokenCount) === null || u === void 0 || u.call(m);
    }
  }), nt(() => {
    const u = (m) => {
      const w = m.detail;
      typeof w != "string" || !p(n) || (p(n).value = w, p(n).focus(), l());
    };
    return window.addEventListener("jarvis:composer-set-text", u), () => window.removeEventListener("jarvis:composer-set-text", u);
  }), nt(() => {
    const u = () => {
      var m, w;
      if (p(n)) {
        p(n).value = "", p(n).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (T) {
        }
        (m = (w = window).updateTokenCount) === null || m === void 0 || m.call(w);
      }
    };
    return window.addEventListener("jarvis:composer-clear", u), () => window.removeEventListener("jarvis:composer-clear", u);
  });
  var c = Bc(), v = C(c);
  Vr(v, (u) => q(n, u), () => p(n));
  var h = x(v, 2);
  let d;
  var g = C(h), _ = (u) => {
    var m = Cc();
    je(), ae(u, m);
  }, b = (u) => {
    var m = Pc();
    je(2), ae(u, m);
  };
  Qe(g, (u) => {
    p(r) ? u(_) : u(b, -1);
  }), M(h), M(c), Pe(() => d = Tt(h, 1, "svelte-1wgvafh", null, d, { "send-danger": p(r) })), R("input", v, l), R("keydown", v, s), R("click", h, a), ae(e, c), hn();
}
Ln([
  "input",
  "keydown",
  "click"
]);
var Ic = /* @__PURE__ */ fe('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), ns = /* @__PURE__ */ fe("<li><code> </code> </li>"), Oc = /* @__PURE__ */ fe('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), Lc = /* @__PURE__ */ fe('<div class="agent-result"> </div>'), Rc = /* @__PURE__ */ fe('<button class="link-btn">xoá</button>'), qc = /* @__PURE__ */ fe('<li class="muted">Chưa có bước nào.</li>'), jc = /* @__PURE__ */ fe(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), Dc = /* @__PURE__ */ fe('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function Kc(e, t) {
  dn(t, !0);
  const n = "jarvis_side_notes";
  let r = /* @__PURE__ */ oe(""), i = /* @__PURE__ */ oe(!1), l = /* @__PURE__ */ oe(null), s = /* @__PURE__ */ oe(xt([])), a = /* @__PURE__ */ oe("(12*8+5)/2"), o = /* @__PURE__ */ oe(0), c = /* @__PURE__ */ oe(""), v = /* @__PURE__ */ oe(!1);
  const h = /* @__PURE__ */ Wt(() => de.state.panelTab), d = /* @__PURE__ */ Wt(() => de.state.agentTrace);
  nt(() => {
    const L = () => {
      try {
        var G, ue;
        q(v, !!(!((G = window.JarvisAgentChat) === null || G === void 0 || (ue = G.isEnabled) === null || ue === void 0) && ue.call(G)));
      } catch (Ie) {
        q(v, !1);
      }
    };
    return L(), window.addEventListener("jarvis:agent-mode", L), () => window.removeEventListener("jarvis:agent-mode", L);
  });
  function g(L) {
    var G, ue, Ie, We;
    const Ve = L.currentTarget.checked;
    (G = window.JarvisAgentChat) === null || G === void 0 || (ue = G.setEnabled) === null || ue === void 0 || ue.call(G, Ve), q(v, !!(!((Ie = window.JarvisAgentChat) === null || Ie === void 0 || (We = Ie.isEnabled) === null || We === void 0) && We.call(Ie)));
  }
  nt(() => {
    try {
      q(r, localStorage.getItem(n) || "", !0);
    } catch (L) {
    }
  });
  const _ = /* @__PURE__ */ Wt(() => p(r).trim() ? p(r).trim().split(/\s+/).length : 0);
  function b(L) {
    q(r, L.currentTarget.value, !0);
    try {
      localStorage.setItem(n, p(r));
    } catch (G) {
    }
  }
  function u() {
    const L = p(r).trim();
    L && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: L }));
  }
  function m() {
    q(r, "");
    try {
      localStorage.removeItem(n);
    } catch (L) {
    }
  }
  function w() {
    const L = window.JarvisAgent;
    if (!L) {
      q(s, [], !0), q(o, 0);
      return;
    }
    try {
      var G, ue;
      q(s, ((G = L.listTools) === null || G === void 0 ? void 0 : G.call(L)) || [], !0), q(o, (((ue = L.mcpServers) === null || ue === void 0 ? void 0 : ue.call(L)) || []).length, !0);
    } catch (Ie) {
      q(s, [], !0), q(o, 0);
    }
  }
  nt(() => {
    p(h) === "agent" && w();
  });
  async function T() {
    const L = window.JarvisAgent;
    if (!L) {
      q(c, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    q(c, "…");
    const G = await L.runTool("calculate", { expression: p(a) });
    q(c, G.ok ? `= ${G.result.value}` : `Lỗi: ${G.error}`, !0), de.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: p(a) },
      result: p(c),
      ok: !!G.ok
    });
  }
  function S() {
    de.clearAgentTrace();
  }
  function I(L) {
    L.preventDefault(), q(i, !0), L.currentTarget.setPointerCapture(L.pointerId);
  }
  function W(L) {
    if (!p(i) || !p(l)) return;
    const G = p(l).parentElement;
    G && de.setRightPanelWidth(G.getBoundingClientRect().right - L.clientX);
  }
  function K(L) {
    var G, ue;
    q(i, !1), (G = (ue = L.currentTarget).releasePointerCapture) === null || G === void 0 || G.call(ue, L.pointerId);
  }
  var j = Dc();
  Tt(j, 1, "side-panel", null, {}, { open });
  var re = C(j);
  let ce;
  var te = x(re, 2), ve = C(te), z = C(ve);
  let y;
  var A = x(z, 2);
  let Me;
  M(ve);
  var Ue = x(ve, 2);
  M(te);
  var Ht = x(te, 2), st = (L) => {
    var G = Ic(), ue = In(G);
    nu(ue);
    var Ie = x(ue, 2), We = C(Ie), Ve = Ce(We), Ot = x(We, 2), Lt = C(Ot), Ft = x(Lt, 2);
    M(Ot), M(Ie), Pe(() => {
      var at;
      Jl(ue, p(r)), we(Ve, `${(at = p(_)) !== null && at !== void 0 ? at : ""} từ`);
    }), R("input", ue, b), R("click", Lt, u), R("click", Ft, m), ae(L, G);
  }, xe = (L) => {
    var G = jc(), ue = C(G), Ie = C(ue), We = C(Ie);
    rr(We), je(2), M(Ie), je(2), M(ue);
    var Ve = x(ue, 2), Ot = C(Ve), Lt = Ce(Ot), Ft = x(Ot, 2), at = C(Ft);
    An(at, 17, () => p(s), (N) => N.name, (N, ie) => {
      var be = ns(), Ae = C(be), Oe = Ce(Ae, !0), bt = x(Ae);
      M(be), Pe(() => {
        var qt;
        we(Oe, p(ie).name), we(bt, ` — ${(qt = p(ie).description) !== null && qt !== void 0 ? qt : ""}`);
      }), ae(N, be);
    });
    var sr = x(at, 2), Rn = (N) => {
      var ie = Oc();
      ae(N, ie);
    };
    Qe(sr, (N) => {
      p(s).length === 0 && N(Rn);
    }), M(Ft), M(Ve);
    var Ut = x(Ve, 2), Vt = x(C(Ut), 2), Rt = C(Vt);
    rr(Rt);
    var ar = x(Rt, 2);
    M(Vt);
    var or = x(Vt, 2), ur = (N) => {
      var ie = Lc(), be = Ce(ie, !0);
      Pe(() => we(be, p(c))), ae(N, ie);
    };
    Qe(or, (N) => {
      p(c) && N(ur);
    }), M(Ut);
    var qn = x(Ut, 2), mn = C(qn), jn = C(mn), Yr = x(jn), E = (N) => {
      var ie = Rc();
      R("click", ie, S), ae(N, ie);
    };
    Qe(Yr, (N) => {
      p(d).length && N(E);
    }), M(mn);
    var O = x(mn, 2), le = C(O);
    An(le, 17, () => p(d), Iu, (N, ie) => {
      var be = ns();
      let Ae;
      var Oe = C(be), bt = Ce(Oe, !0), qt = x(Oe);
      M(be), Pe((Dn) => {
        Ae = Tt(be, 1, "", null, Ae, { err: p(ie).ok === !1 }), we(bt, p(ie).tool || p(ie).step), we(qt, ` → ${Dn != null ? Dn : ""}`);
      }, [() => String(p(ie).result).slice(0, 120)]), ae(N, be);
    });
    var H = x(le, 2), ne = (N) => {
      var ie = qc();
      ae(N, ie);
    };
    Qe(H, (N) => {
      p(d).length === 0 && N(ne);
    }), M(O), M(qn), M(G), Pe(() => {
      var N, ie, be;
      Wu(We, p(v)), we(Lt, `Tool đã đăng ký (${(N = p(s).length) !== null && N !== void 0 ? N : ""}) · MCP server: ${(ie = p(o)) !== null && ie !== void 0 ? ie : ""}`), Jl(Rt, p(a)), we(jn, `Trace (${(be = p(d).length) !== null && be !== void 0 ? be : ""}) `);
    }), R("change", We, g), R("input", Rt, (N) => q(a, N.currentTarget.value, !0)), R("keydown", Rt, (N) => N.key === "Enter" && T()), R("click", ar, T), ae(L, G);
  };
  Qe(Ht, (L) => {
    p(h) === "notes" ? L(st) : L(xe, -1);
  }), M(j), Vr(j, (L) => q(l, L), () => p(l)), Pe(() => {
    var L;
    ce = Tt(re, 1, "panel-resize-handle", null, ce, { dragging: p(i) }), Ct(re, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(L = Ac.min) !== null && L !== void 0 ? L : ""}px)`), y = Tt(z, 1, "panel-tab", null, y, { active: p(h) === "notes" }), Ct(z, "aria-selected", p(h) === "notes"), Me = Tt(A, 1, "panel-tab", null, Me, { active: p(h) === "agent" }), Ct(A, "aria-selected", p(h) === "agent");
  }), R("pointerdown", re, I), R("pointermove", re, W), R("pointerup", re, K), R("click", z, () => de.setPanelTab("notes")), R("click", A, () => de.setPanelTab("agent")), R("click", Ue, () => de.setRightPanelOpen(!1)), ae(e, j), hn();
}
Ln([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "change",
  "keydown"
]);
var Wc = /* @__PURE__ */ fe("<span> </span>"), zc = /* @__PURE__ */ fe('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), Gc = /* @__PURE__ */ fe('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), Jc = /* @__PURE__ */ fe('<div class="mp-empty">Không có model khớp.</div>'), Hc = /* @__PURE__ */ fe('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><svg class="icon icon-sm search-icon" viewBox="0 0 24 24"><use href="#i-search"></use></svg> <input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/></div> <div class="sidebar-search-actions"><button id="sidebar-search-btn" class="btn sidebar-search-btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg> Tìm sâu</button> <span id="sidebar-search-count" class="sidebar-search-count"></span></div></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"></select> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div class="field-block model-picker" id="model-picker"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot"></use></svg> Model chat chính:</span> <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <button type="button" id="model-picker-trigger" class="model-picker-trigger" aria-haspopup="listbox" aria-controls="model-picker-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="model-picker-popover" role="dialog" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <input type="text" id="model-picker-filter" class="model-picker-filter" placeholder="Lọc model… (tên hoặc id)" aria-label="Lọc model"/> <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"><!> <!></div></div></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt"></use></svg> Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div class="field-block"><span class="field-label" id="key-pool-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key"></use></svg> Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count">0 tin nhắn</div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function Fc(e, t) {
  dn(t, !0);
  let n = /* @__PURE__ */ oe(null), r = /* @__PURE__ */ oe(!1), i = /* @__PURE__ */ oe(""), l = /* @__PURE__ */ oe(xt([])), s = /* @__PURE__ */ oe("Đang tải…");
  function a(E) {
    const O = [], le = window;
    let H = null;
    try {
      var ne;
      H = ((ne = le.getModelMeta) === null || ne === void 0 || (ne = ne.call(le, E)) === null || ne === void 0 ? void 0 : ne.model) || null;
    } catch (Ae) {
      H = null;
    }
    const N = String(E || "").toLowerCase();
    ((Array.isArray(H == null ? void 0 : H.inputModalities) ? H.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(N)) && O.push({
      text: "Vision",
      cls: "b-vision"
    });
    const ie = !!H && (Array.isArray(H.thinkingLevels) || !!H.reasoning || !!H.reasoningBudgets || Array.isArray(H.levels) && H.noReasoning !== !0 || !!H.nvThinking), be = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(N);
    return (ie || be) && O.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(N) && O.push({
      text: "Fast",
      cls: "b-fast"
    }), O.slice(0, 3);
  }
  function o() {
    const E = window.apiKeys;
    if (Array.isArray(E)) return E.length;
    try {
      let O = 0;
      for (let le = 1; le <= 10; le++) (localStorage.getItem(`jarvis_api_${le}`) || "").trim() && O++;
      return O;
    } catch (O) {
      return 0;
    }
  }
  function c() {
    const E = p(n);
    if (!E) return;
    const O = E.options[E.selectedIndex];
    q(s, O ? O.textContent.trim() : "Chọn model", !0);
  }
  function v() {
    const E = p(n);
    if (!E) return;
    const O = [], le = (H, ne) => ({
      value: H.value,
      label: H.textContent.trim(),
      provider: ne,
      badges: a(H.value)
    });
    Array.from(E.children).forEach((H) => {
      if (H.tagName === "OPTGROUP") {
        const ne = H, N = Array.from(ne.querySelectorAll("option")).map((ie) => le(ie, ie.dataset.provider || ""));
        O.push({
          label: ne.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || ne.label,
          count: N.length,
          items: N
        });
      } else if (H.tagName === "OPTION") {
        const ne = H;
        let N = O.find((ie) => ie.label === "Khác");
        N || (N = {
          label: "Khác",
          count: 0,
          items: []
        }, O.push(N)), N.items.push(le(ne, ne.dataset.provider || "")), N.count = N.items.length;
      }
    }), q(l, O, !0), c();
  }
  const h = /* @__PURE__ */ Wt(() => {
    const E = p(i).trim().toLowerCase();
    return E ? p(l).map((O) => ({
      ...O,
      items: O.items.filter((le) => le.label.toLowerCase().includes(E) || le.value.toLowerCase().includes(E))
    })).filter((O) => O.items.length > 0) : p(l);
  });
  function d(E, O) {
    const le = p(n);
    if (!le) return;
    const H = Array.from(le.options), ne = H.find((N) => N.value === E && (!O || N.dataset.provider === O)) || H.find((N) => N.value === E);
    ne && (le.selectedIndex = H.indexOf(ne), le.dispatchEvent(new Event("change", { bubbles: !0 })), c(), _(), typeof window.renderKeyPoolMenu == "function" && window.renderKeyPoolMenu());
  }
  function g() {
    q(r, !0), q(i, ""), v(), setTimeout(() => {
      const E = document.getElementById("model-picker-filter");
      E == null || E.focus();
    }, 0);
  }
  function _() {
    q(r, !1);
  }
  function b() {
    p(r) ? _() : g();
  }
  function u(E) {
    E.key === "Escape" && (E.preventDefault(), _());
  }
  nt(() => {
    let E = null, O = 0, le = !1;
    const H = () => {
      if (le) return;
      const ne = document.getElementById("model-select");
      if (!ne) {
        O++ < 50 && setTimeout(H, 100);
        return;
      }
      q(n, ne, !0), v(), E = new MutationObserver(() => v()), E.observe(ne, {
        childList: !0,
        subtree: !0
      }), ne.addEventListener("change", c);
    };
    return H(), () => {
      le = !0, E && E.disconnect();
      const ne = document.getElementById("model-select");
      ne && ne.removeEventListener("change", c);
    };
  }), nt(() => {
    if (!p(r)) return;
    const E = (O) => {
      const le = document.getElementById("model-picker");
      le && !le.contains(O.target) && _();
    };
    return document.addEventListener("click", E, !0), () => document.removeEventListener("click", E, !0);
  });
  var m = Hc(), w = x(C(m), 2), T = x(C(w), 2), S = x(C(T), 6), I = x(C(S), 4), W = C(I), K = C(W);
  K.value = K.__value = "tavily";
  var j = x(K);
  j.value = j.__value = "serper", M(W), M(I), je(12), M(S);
  var re = x(S, 2), ce = x(re, 2), te = x(C(ce), 4), ve = C(te), z = Ce(ve, !0);
  je(2), M(te);
  var y = x(te, 2);
  let A;
  var Me = C(y), Ue = C(Me), Ht = Ce(Ue), st = x(Ue, 2), xe = Ce(st);
  M(Me);
  var L = x(Me, 2);
  rr(L);
  var G = x(L, 2), ue = C(G);
  An(ue, 17, () => p(h), (E) => E.label, (E, O) => {
    var le = Gc(), H = In(le), ne = C(H), N = x(ne), ie = Ce(N);
    M(H);
    var be = x(H, 2);
    An(be, 17, () => p(O).items, (Ae) => Ae.provider + "::" + Ae.value, (Ae, Oe) => {
      var bt = zc(), qt = C(bt), Dn = Ce(qt, !0), ml = x(qt, 2);
      An(ml, 21, () => p(Oe).badges, (Yt) => Yt.text, (Yt, wl) => {
        var Xr = Wc(), Ca = Ce(Xr, !0);
        Pe(() => {
          var Qr;
          Tt(Xr, 1, `mbadge ${(Qr = p(wl).cls) !== null && Qr !== void 0 ? Qr : ""}`), we(Ca, p(wl).text);
        }), ae(Yt, Xr);
      }), M(ml), M(bt), Pe(() => {
        var Yt;
        Ct(bt, "aria-selected", p(Oe).value === ((Yt = p(n)) === null || Yt === void 0 ? void 0 : Yt.value)), we(Dn, p(Oe).label);
      }), R("click", bt, () => d(p(Oe).value, p(Oe).provider)), ae(Ae, bt);
    }), Pe(() => {
      var Ae, Oe;
      we(ne, `${(Ae = p(O).label) !== null && Ae !== void 0 ? Ae : ""} `), we(ie, `(${(Oe = p(O).items.length) !== null && Oe !== void 0 ? Oe : ""})`);
    }), ae(E, le);
  });
  var Ie = x(ue, 2), We = (E) => {
    var O = Jc();
    ae(E, O);
  };
  Qe(Ie, (E) => {
    p(h).length === 0 && E(We);
  }), M(G), M(y), M(ce);
  var Ve = x(ce, 2), Ot = x(C(Ve), 2), Lt = C(Ot);
  Lt.value = Lt.__value = "stream";
  var Ft = x(Lt);
  Ft.value = Ft.__value = "interactions", M(Ot), M(Ve);
  var at = x(Ve, 2), sr = x(C(at), 2), Rn = C(sr);
  Rn.value = Rn.__value = "minimal";
  var Ut = x(Rn);
  Ut.value = Ut.__value = "low";
  var Vt = x(Ut);
  Vt.value = Vt.__value = "medium";
  var Rt = x(Vt);
  Rt.value = Rt.__value = "high", M(sr), M(at);
  var ar = x(at, 2), or = x(C(ar), 2), ur = C(or);
  ur.value = ur.__value = "auto", M(or), je(2), M(ar), je(6), M(T), M(w);
  var qn = x(w, 2), mn = x(C(qn), 2), jn = C(mn), Yr = x(jn, 2);
  je(2), M(mn), M(qn), M(m), Pe((E, O) => {
    Ct(te, "aria-expanded", p(r)), we(z, p(s)), A = Tt(y, 1, "model-picker-popover", null, A, { open: p(r) }), we(Ht, `Google: ${E != null ? E : ""} key`), we(xe, `${O != null ? O : ""} model`);
  }, [() => o(), () => p(h).reduce((E, O) => E + O.items.length, 0)]), R("click", re, () => {
    var E, O;
    return (E = (O = window).openKnowledgeModal) === null || E === void 0 ? void 0 : E.call(O);
  }), R("click", te, b), R("keydown", y, u), vl(L, () => p(i), (E) => q(i, E)), R("click", jn, () => {
    var E, O;
    return (E = (O = window).openCloudSyncModal) === null || E === void 0 ? void 0 : E.call(O);
  }), R("click", Yr, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), ae(e, m), hn();
}
Ln(["click", "keydown"]);
var Uc = /* @__PURE__ */ fe('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button> <div class="header-brand"><span class="header-brand-name">Jarvis AI</span> <span class="pulse-dot" title="Hệ thống trực tuyến"></span> <span class="version-badge mobile-hidden" title="Phiên bản ứng dụng"> </span></div></div> <div class="header-right"><button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function Vc(e, t) {
  dn(t, !0);
  let n = /* @__PURE__ */ oe("…");
  nt(() => {
    const y = document.querySelector('meta[name="jarvis-app-version"]');
    y && q(n, y.getAttribute("content") || "…", !0);
  });
  var r = Uc(), i = In(r), l = C(i), s = x(C(l), 2), a = x(C(s), 4), o = Ce(a);
  M(s), M(l);
  var c = x(l, 2), v = C(c), h = x(v, 2), d = x(h, 2), g = x(d, 6), _ = C(g), b = x(_, 2), u = C(b), m = x(u, 2), w = x(m, 2);
  je(6), M(b), M(g), M(c), M(i);
  var T = x(i, 10), S = x(C(T), 2), I = x(C(S), 10), W = x(I, 2), K = x(W, 2);
  M(S);
  var j = x(S, 2), re = C(j), ce = x(re, 2), te = x(ce, 2), ve = x(te, 2), z = x(ve, 2);
  M(j), je(6), M(T), Pe(() => {
    var y;
    return we(o, `v${(y = p(n)) !== null && y !== void 0 ? y : ""}`);
  }), R("click", v, () => {
    var y, A;
    return (y = (A = window).openCloudSyncModal) === null || y === void 0 ? void 0 : y.call(A);
  }), R("click", h, () => {
    var y, A;
    return (y = (A = window).startLiveVoiceCall) === null || y === void 0 ? void 0 : y.call(A);
  }), R("click", d, () => {
    var y, A;
    return (y = (A = window).openKnowledgeModal) === null || y === void 0 ? void 0 : y.call(A);
  }), R("click", _, () => {
    var y, A;
    return (y = (A = window).toggleHeaderMore) === null || y === void 0 ? void 0 : y.call(A);
  }), R("click", u, () => {
    var y, A;
    return (y = (A = window).openLiveTranslateModal) === null || y === void 0 ? void 0 : y.call(A);
  }), R("click", m, () => {
    var y, A;
    return (y = (A = window).openDailyBriefing) === null || y === void 0 ? void 0 : y.call(A);
  }), R("click", w, () => {
    var y, A;
    return (y = (A = window).openTTSStudioModal) === null || y === void 0 ? void 0 : y.call(A);
  }), R("click", I, () => {
    var y, A;
    return (y = (A = window).openKnowledgeModal) === null || y === void 0 ? void 0 : y.call(A);
  }), R("click", W, () => {
    var y, A;
    return (y = (A = window).openTTSStudioModal) === null || y === void 0 ? void 0 : y.call(A);
  }), R("click", K, () => {
    var y, A;
    return (y = (A = window).toggleComposerMore) === null || y === void 0 ? void 0 : y.call(A);
  }), R("click", re, () => {
    var y, A;
    return (y = (A = window).openKnowledgeModal) === null || y === void 0 ? void 0 : y.call(A);
  }), R("click", ce, () => {
    var y, A;
    return (y = (A = window).openTTSStudioModal) === null || y === void 0 ? void 0 : y.call(A);
  }), R("click", te, () => {
    var y, A;
    return (y = (A = window).openDailyBriefing) === null || y === void 0 ? void 0 : y.call(A);
  }), R("click", ve, () => {
    var y, A;
    return (y = (A = window).openLiveTranslateModal) === null || y === void 0 ? void 0 : y.call(A);
  }), R("click", z, () => {
    var y, A;
    return (y = (A = window).openCloudSyncModal) === null || y === void 0 ? void 0 : y.call(A);
  }), ae(e, r), hn();
}
Ln(["click"]);
var Sa = class {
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
    const s = Promise.resolve().then(() => i.handler(t)).then((c) => ({
      ok: !0,
      result: c
    })).catch((c) => ({
      ok: !1,
      error: String((c == null ? void 0 : c.message) || c)
    }));
    if (!n) return s;
    let a;
    const o = new Promise((c) => {
      a = setTimeout(() => c({
        ok: !1,
        error: `Tool ${e}: timeout ${n}ms`
      }), n);
    });
    try {
      return await Promise.race([s, o]);
    } finally {
      clearTimeout(a);
    }
  }
};
function Yc(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let r;
  for (; r = n.exec(e); ) t.push(r[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function xa(e) {
  const t = Yc(String(e));
  let n = 0;
  const r = () => t[n], i = () => t[n++];
  function l() {
    const h = r();
    if (h === "(") {
      i();
      const g = c();
      if (i() !== ")") throw new Error("Thiếu đóng ngoặc");
      return g;
    }
    if (h === void 0 || !/^[0-9.]+$/.test(h)) throw new Error(`Token lạ: ${h}`);
    i();
    const d = Number(h);
    if (!Number.isFinite(d)) throw new Error("Số không hợp lệ");
    return d;
  }
  function s() {
    return r() === "-" ? (i(), -s()) : r() === "+" ? (i(), s()) : a();
  }
  function a() {
    const h = l();
    return r() === "^" ? (i(), Math.pow(h, s())) : h;
  }
  function o() {
    let h = s();
    for (; r() === "*" || r() === "/" || r() === "%"; ) {
      const d = i(), g = s();
      d === "*" ? h *= g : d === "/" ? h /= g : h %= g;
    }
    return h;
  }
  function c() {
    let h = o();
    for (; r() === "+" || r() === "-"; ) {
      const d = i(), g = o();
      h = d === "+" ? h + g : h - g;
    }
    return h;
  }
  const v = c();
  if (n < t.length) throw new Error("Biểu thức còn dư");
  return v;
}
function Ta(e = {}) {
  const t = new Sa();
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
      value: xa(n)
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
      var l, s, a, o;
      return {
        text: ((l = i.item) === null || l === void 0 ? void 0 : l.text) || "",
        title: ((s = i.item) === null || s === void 0 ? void 0 : s.title) || ((a = i.item) === null || a === void 0 ? void 0 : a.docName) || "",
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
  ToolRegistry: Sa,
  createDefaultRegistry: Ta,
  safeCalc: xa
});
function _l(e = []) {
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
function $a(e) {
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
  const s = l.action === "final" || l.action === "tool" ? l.action : void 0, a = l.name || l.tool;
  return !s && !a && !l.answer ? null : {
    action: s,
    name: a,
    arguments: l.arguments || l.args || l.input || {},
    answer: (t = l.answer) !== null && t !== void 0 ? t : l.response
  };
}
async function Ea(e = {}) {
  const { goal: t, llm: n, registry: r, maxSteps: i = 5, onStep: l, systemPrompt: s, history: a = [] } = e;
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
  const o = typeof r.list == "function" ? r.list() : [], c = s || _l(o), v = [];
  let h = [
    ...a,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), d = 0;
  for (let _ = 1; _ <= Math.max(1, i); _++) {
    const b = `${c}

${h}`;
    let u;
    try {
      u = await n(b);
    } catch (I) {
      return v.push({
        step: _,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${(I == null ? void 0 : I.message) || I}`
      }), l == null || l(v[v.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: v
      };
    }
    const m = $a(u);
    if (!m) {
      if (d++, h += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, d >= 2) return {
        done: !1,
        answer: "LLM không trả JSON hợp lệ sau khi nhắc nhở",
        steps: v,
        rawReply: u
      };
      continue;
    }
    if (m.action === "final" || m.action !== "tool" && m.answer) {
      var g;
      const I = (g = m.answer) !== null && g !== void 0 ? g : "";
      return v.push({
        step: _,
        tool: null,
        ok: !0,
        result: I,
        final: !0
      }), l == null || l(v[v.length - 1], { goal: t }), {
        done: !0,
        answer: I,
        steps: v
      };
    }
    const w = m.name;
    if (!w) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: v
    };
    const T = await r.execute(w, m.arguments || {});
    d = T.ok ? 0 : d + 1;
    const S = {
      step: _,
      tool: w,
      args: m.arguments || {},
      ok: !!T.ok,
      result: T.ok ? T.result : T.error
    };
    if (v.push(S), l == null || l(S, { goal: t }), h += `
Kết quả công cụ [${w}]: ${JSON.stringify(T).slice(0, 4e3)}`, d >= 3) return {
      done: !1,
      answer: "3 công cụ lỗi liên tiếp, dừng sớm",
      steps: v
    };
  }
  return {
    done: !1,
    answer: `Vượt quá ${i} bước mà chưa kết luận`,
    steps: v
  };
}
typeof window != "undefined" && (window.JarvisAgent = {
  buildSystemPrompt: _l,
  extractJsonAction: $a,
  runAgent: Ea,
  ...window.JarvisAgent || {}
});
var Ma = "jarvis_mcp_servers";
function gl() {
  try {
    const e = localStorage.getItem(Ma), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((n) => n && n.url) : [];
  } catch (e) {
    return [];
  }
}
function Aa(e) {
  try {
    return localStorage.setItem(Ma, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch (t) {
    return !1;
  }
}
function Xc(e = {}) {
  const { getClient: t } = e, n = gl();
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
      for (const { name: l, client: s } of r) try {
        (await s.listTools() || []).forEach((a) => i.push({
          server: l,
          ...a
        }));
      } catch (a) {
        i.push({
          server: l,
          error: String((a == null ? void 0 : a.message) || a)
        });
      }
      return i;
    },
    call: async (i, l) => {
      let s;
      for (const { client: a } of r) try {
        return await a.callTool(i, l);
      } catch (o) {
        s = o;
      }
      throw s || /* @__PURE__ */ new Error(`MCP: không gọi được tool ${i}`);
    }
  };
}
typeof window != "undefined" && (window.JarvisMcpTools = {
  loadMcpServers: gl,
  saveMcpServers: Aa,
  createMcpHandlers: Xc
});
function rs(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? gn(pc, { target: t }) : null;
}
function is(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? gn(Nc, { target: t }) : null;
}
function ls(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? gn(Fc, { target: t }) : null;
}
function ss(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? gn(Vc, { target: t }) : null;
}
function as(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = gn(Kc, { target: t }), r = () => {
    t.style.setProperty("--panel-width", de.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", de.state.rightPanelOpen), t.setAttribute("aria-hidden", de.state.rightPanelOpen ? "false" : "true");
  };
  return r(), ka(r), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const r = document.getElementById("btn-toggle-side-panel");
    if (!r) return;
    const i = () => {
      const l = de.state.rightPanelOpen;
      r.setAttribute("aria-pressed", l ? "true" : "false"), r.classList.toggle("active", l);
    };
    r.addEventListener("click", () => de.toggleRightPanel()), ka(i), i();
  };
  window.__jarvisIslandReady = !1, window.appConfirm = (r) => Zl("confirm", String(r != null ? r : "")).then((i) => i === !0), window.appPrompt = (r, i) => Zl("prompt", String(r != null ? r : ""), i).then((l) => typeof l == "string" ? l : null), window.JarvisUI = {
    toggleRightPanel: () => de.toggleRightPanel(),
    setRightPanelOpen: (r) => de.setRightPanelOpen(r),
    setRightPanelWidth: (r) => de.setRightPanelWidth(r),
    setPanelTab: (r) => de.setPanelTab(r),
    setComposerSending: (r) => de.setComposerSending(r),
    pushAgentTrace: (r) => de.pushAgentTrace(r),
    clearAgentTrace: () => de.clearAgentTrace(),
    getSnapshot: () => Mc()
  }, window.mountJarvisIsland = rs, window.mountJarvisComposer = is, window.mountJarvisSidePanel = as, window.mountJarvisSidebar = ls, window.mountJarvisChatView = ss;
  const e = Ta({
    ragSearch: (r, i) => {
      var l, s, a;
      return (l = (s = window.JarvisRAG) === null || s === void 0 || (a = s.searchSimilar) === null || a === void 0 ? void 0 : a.call(s, r, i)) !== null && l !== void 0 ? l : Promise.resolve([]);
    },
    mcp: {
      list: async () => {
        var r;
        const i = (r = window.JarvisMcpTools) === null || r === void 0 ? void 0 : r.createMcpHandlers();
        return i ? i.list() : { error: "Chưa cấu hình MCP server" };
      },
      call: (r, i) => {
        var l;
        const s = (l = window.JarvisMcpTools) === null || l === void 0 ? void 0 : l.createMcpHandlers();
        return s ? s.call(r, i) : Promise.resolve({ error: "Chưa cấu hình MCP server" });
      }
    }
  });
  window.JarvisAgent = {
    listTools: () => e.list(),
    runTool: (r, i) => e.execute(r, i),
    runAgent: (r) => Ea({
      registry: e,
      ...r
    }),
    systemPrompt: () => _l(e.list()),
    mcpServers: () => gl(),
    setMcpServers: (r) => Aa(r)
  };
  const t = () => {
    const r = [
      ["Island", () => {
        document.getElementById("svelte-root") && rs();
      }],
      ["Sidebar", () => {
        document.getElementById("sidebar-root") && ls();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && ss();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && is();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && as();
      }],
      ["PanelToggle", () => n()]
    ];
    for (const [i, l] of r) try {
      l();
    } catch (s) {
      console.error("[SvelteIsland] mount failed:", i, s);
    }
    try {
      window.__jarvisIslandReady = !0, window.dispatchEvent(new Event("jarvis:island-ready"));
    } catch (i) {
    }
  };
  document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  ss as mountJarvisChatView,
  is as mountJarvisComposer,
  rs as mountJarvisIsland,
  as as mountJarvisSidePanel,
  ls as mountJarvisSidebar
};
