(() => {
  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/node_modules/preact/dist/preact.mjs
  var n;
  var t;
  var r;
  var i;
  var f;
  var u;
  var o;
  var e;
  var l;
  var c;
  var a;
  var s;
  var h = /* @__PURE__ */ Symbol.for("pv");
  var p = {};
  var y = [];
  var v = /^m(i|n|o|s|text|space)$/;
  var w = Array.isArray;
  var d = y.slice;
  var _ = Object.assign;
  function g(n3) {
    n3 && n3.parentNode && n3.remove();
  }
  function m(r3, i3, f4, u3, o4) {
    var e3 = { type: r3, props: i3, key: f4, ref: u3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: h, __v: o4 || ++t, __i: -1, __u: 0 };
    return !o4 && n.vnode && n.vnode(e3), e3;
  }
  function $(n3) {
    return n3.children;
  }
  function x(n3, t3) {
    this.props = n3, this.context = t3, this.__g = 0;
  }
  function S(n3, t3) {
    if (null != t3) {
      for (var r3; t3 < n3.__k.length; t3++) if ((r3 = n3.__k[t3]) && r3.__e) return r3.__e;
      if ("function" != typeof n3.type || n3.props.__P) return null;
    }
    return n3.__ && S(n3.__, n3.__i + 1);
  }
  function C(t3) {
    (8 & t3.__g || (t3.__g |= 8, i.push(t3), u++)) && f == n.debounceRendering || ((f = n.debounceRendering) || queueMicrotask)(j);
  }
  function j() {
    try {
      for (var t3, r3, e3, l3, c3, a4, s3, p3 = 1; i.length; ) if (n.__k && n.__k(), i.length > p3 && i.sort(o), t3 = i.shift(), p3 = i.length, t3 && 8 & t3.__g && (c3 = t3.__P) && (l3 = (r3 = t3.__v).__e, a4 = [], s3 = [], (e3 = _({ constructor: h }, r3)).__v = r3.__v + 1, n.vnode && n.vnode(e3), N(c3, e3, r3, t3.__n, c3.namespaceURI, 32 & r3.__u ? [l3] : null, a4, l3 || S(r3), 32 & r3.__u, s3), e3.__v = r3.__v, e3.__.__k[e3.__i] = e3, B(a4, e3, s3), r3.__ = r3.__e = null, e3.__e != l3)) for (; (e3 = e3.__) && e3.__c && !e3.props.__P; ) e3.__e = null, e3.__k.some(function(n3) {
        return n3 && (e3.__e = n3.__e);
      });
    } finally {
      (u = i.length) && (f || queueMicrotask)(j);
    }
  }
  function L(n3, t3, r3, i3, f4, u3, o4, e3, l3, c3, a4) {
    var s3, h3, v3, d2, _3, g3, k2, b = i3.__k || y;
    for (w(t3) || (t3 = [t3]), l3 = H(r3, t3, b, l3, g3 = t3.length), s3 = 0; s3 < g3; s3++) null != (v3 = r3.__k[s3]) && (h3 = ~v3.__i && b[v3.__i] || p, v3.__i = s3, k2 = N(n3, v3, h3, f4, u3, o4, e3, l3, c3, a4), d2 = v3.__e, (h3.ref != v3.ref || 8 & h3.__u) && (h3.ref && E(h3.ref, null, v3, h3), v3.ref && a4.push(v3.ref, v3.__c || d2, v3)), _3 = _3 || d2, !(4 & v3.__u) || v3.__v && l3 && l3 == h3.__e && "function" == typeof v3.type ? "function" == typeof v3.type && void 0 !== k2 ? l3 = k2 : d2 && (l3 = d2.nextSibling) : l3 = I(v3, l3, n3, !h3.__v), h3.__ && (h3.__ = h3.__e = null), v3.__u &= -21);
    return r3.__e = _3, l3;
  }
  function H(n3, t3, r3, i3, f4) {
    var u3, o4, e3, l3, c3, a4, s3, p3, y3, v3 = r3.length, d2 = v3, _3 = 0, g3 = 0, k2 = n3.__k = Array(f4);
    for (u3 = 0; u3 < f4; u3++) null != (o4 = t3[u3]) && "boolean" != typeof o4 && "function" != typeof o4 ? ("object" != typeof o4 || o4.constructor === String ? o4 = k2[u3] = m(null, o4) : w(o4) ? o4 = k2[u3] = m($, { children: o4 }) : o4.constructor === h && o4.__b ? o4 = k2[u3] = m(o4.type, o4.props, o4.key, o4.ref, o4.__v) : k2[u3] = o4, l3 = u3 + _3, o4.__ = n3, o4.__b = n3.__b + 1, e3 = null, ~(c3 = o4.__i = A(o4, r3, l3, d2)) && (d2--, (e3 = r3[c3]) && (e3.__u |= 2)), e3 && e3.__v ? (o4.__u |= 16, c3 == l3 - 1 ? _3-- : c3 == l3 + 1 ? _3++ : c3 != l3 && (c3 > l3 ? _3-- : _3++, g3 = 1)) : (~c3 || (f4 > v3 ? _3-- : f4 < v3 && _3++), "function" != typeof o4.type && (o4.__u |= 4))) : k2[u3] = null;
    if (g3) {
      for (a4 = [], s3 = [], u3 = 0; u3 < f4; u3++) if ((o4 = k2[u3]) && 16 & o4.__u) {
        for (_3 = 0, p3 = a4.length; _3 < p3; ) a4[y3 = _3 + p3 >> 1] < o4.__i ? _3 = y3 + 1 : p3 = y3;
        a4[_3] = o4.__i, s3[u3] = _3 + 1;
      }
      for (_3 = a4.length; u3--; ) s3[u3] && (s3[u3] == _3 ? _3-- : k2[u3].__u |= 4);
    }
    if (d2) for (u3 = 0; u3 < v3; u3++) !(e3 = r3[u3]) || 2 & e3.__u || (e3.__e == i3 && (i3 = S(e3)), F(e3, e3));
    return i3;
  }
  function I(n3, t3, r3, i3) {
    var f4, u3, o4, e3, l3;
    if ("function" == typeof n3.type) {
      if (n3.props.__P) return t3;
      if (f4 = n3.__k) for (u3 = 0; u3 < f4.length; u3++) (o4 = f4[u3]) && (o4.__ = n3, t3 = I(o4, t3, r3, false));
      return t3;
    }
    for (t3 && !t3.parentNode && (t3 = S(n3)) && !t3.parentNode && (t3 = null), e3 = n3.__e, l3 = t3; l3 && 8 == l3.nodeType; ) l3 = l3.nextSibling;
    for (e3 != l3 && (!i3 && r3.moveBefore && e3.parentNode ? r3.moveBefore(e3, t3) : r3.insertBefore(e3, t3 || null)), t3 = e3; (t3 = t3 && t3.nextSibling) && 8 == t3.nodeType && !t3.data.startsWith("$s"); ) ;
    return t3;
  }
  function A(n3, t3, r3, i3) {
    var f4, u3 = n3.key, o4 = n3.type, e3 = t3[r3], l3 = e3 && !(2 & e3.__u);
    if (null === e3 && null == u3 || l3 && u3 == e3.key && o4 == e3.type) return r3;
    if (i3 > (l3 ? 1 : 0)) {
      for (f4 = r3 - 1; f4 >= 0; f4--) if ((e3 = t3[f4]) && !(2 & e3.__u) && u3 == e3.key && o4 == e3.type) return f4;
      for (f4 = r3 + 1; f4 < t3.length; f4++) if ((e3 = t3[f4]) && !(2 & e3.__u) && u3 == e3.key && o4 == e3.type) return f4;
    }
    return -1;
  }
  function O(n3, t3, r3) {
    null == r3 && (r3 = ""), "-" == t3[0] ? n3.setProperty(t3, r3) : n3[t3] = r3;
  }
  function P(n3, t3, r3, i3, f4) {
    var u3, o4;
    if ("style" == t3) if ("string" == typeof r3) n3.style.cssText = r3;
    else {
      if ("string" == typeof i3 && (n3.style.cssText = i3 = ""), i3) for (t3 in i3) r3 && t3 in r3 || O(n3.style, t3);
      if (r3) for (t3 in r3) i3 && r3[t3] === i3[t3] || O(n3.style, t3, r3[t3]);
    }
    else if ("o" == t3[0] && "n" == t3[1]) "function" != typeof r3 && (r3 = null), (n3.__e || (n3.__e = {}))[t3] = r3, r3 && "function" == typeof i3 || (o4 = a[t3] || (a[t3] = T(t3)), (n3.__a || (n3.__a = {}))[t3] = c, u3 = t3 != (t3 = t3.replace(l, "$1")), (t3 = t3.slice(2))[0] < "a" && (t3 = t3.toLowerCase()), r3 ? n3.addEventListener(t3, o4, u3) : n3.removeEventListener(t3, o4, u3));
    else {
      if ("http://www.w3.org/2000/svg" == f4) t3 = t3.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if ("width" != t3 && "height" != t3 && "href" != t3 && "list" != t3 && "form" != t3 && "tabIndex" != t3 && "download" != t3 && "rowSpan" != t3 && "colSpan" != t3 && "role" != t3 && "popover" != t3 && t3 in n3) try {
        return void (n3[t3] = null == r3 ? "" : r3);
      } catch (n4) {
      }
      if ("function" == typeof r3) return;
      null == r3 || false === r3 && "-" != t3[4] ? n3.removeAttribute(t3) : n3.setAttribute(t3, "popover" == t3 && 1 == r3 ? "" : r3);
    }
  }
  function T(t3) {
    return function(r3) {
      var i3 = this.__e;
      if (i3) {
        if (i3 = i3[t3], null == r3[e]) r3[e] = c++;
        else if (r3[e] < this.__a[t3]) return;
        return i3(n.event ? n.event(r3) : r3);
      }
    };
  }
  function N(t3, r3, i3, f4, u3, o4, e3, l3, c3, a4) {
    var s3, p3, v3, w2, d2, k2, b, m3, M, C3, j2, H3, I2, q, A3, O3, P3, T2, N2 = r3.type;
    if (r3.constructor !== h) return null;
    128 & i3.__u && (c3 = 32 & i3.__u, s3 = i3.__c.__z) && (r3.__u |= c3, p3 = o4 = [], 8 == s3.nodeType ? l3 = V(s3, o4) : o4.push(s3), l3 = o4[0] || l3), (s3 = n.__b) && s3(r3);
    n: if ("function" == typeof N2) {
      v3 = e3.length;
      try {
        if (m3 = r3.props, M = (s3 = N2.prototype) && s3.render, C3 = (s3 = N2.contextType) && f4[s3.__c], j2 = s3 ? C3 ? C3.props.value : s3.__ : f4, (w2 = i3.__c) ? (r3.__c = w2, 2 & w2.__g && (w2.__g |= 1)) : (M ? r3.__c = w2 = new N2(m3, j2) : (r3.__c = w2 = new x(m3, j2), w2.constructor = N2, w2.render = G), C3 && C3.sub(w2), w2.state || (w2.state = {}), w2.__n = f4, w2.__g |= 8, w2.__h = [], w2.__k = []), M && (w2.__s || (w2.__s = w2.state), N2.getDerivedStateFromProps && (w2.__s == w2.state && (w2.__s = _({}, w2.__s)), _(w2.__s, N2.getDerivedStateFromProps(m3, w2.__s)))), d2 = w2.props, k2 = w2.state, w2.__v = r3, i3.__c) {
          if (m3 !== d2 && M && !N2.getDerivedStateFromProps && w2.componentWillReceiveProps && w2.componentWillReceiveProps(m3, j2), r3.__v == i3.__v && !(8 & w2.__g) || !(4 & w2.__g) && w2.shouldComponentUpdate && false === w2.shouldComponentUpdate(m3, w2.__s, j2)) {
            r3.__v != i3.__v && (w2.props = m3, w2.state = w2.__s, w2.__g &= -9), r3.__e = i3.__e, r3.__k = i3.__k, r3.__k.some(function(n3) {
              n3 && (n3.__ = r3);
            }), y.push.apply(w2.__h, w2.__k), w2.__k = [], w2.__h.length && e3.push(w2), l3 = S(i3);
            break n;
          }
          w2.componentWillUpdate && w2.componentWillUpdate(m3, w2.__s, j2), M && w2.componentDidUpdate && w2.__h.push(function() {
            w2.componentDidUpdate(d2, k2, b);
          });
        } else M && !N2.getDerivedStateFromProps && w2.componentWillMount && w2.componentWillMount(), M && w2.componentDidMount && w2.__h.push(w2.componentDidMount);
        w2.context = j2, w2.props = m3, w2.__P = t3, w2.__g &= -5, H3 = n.__r, I2 = M ? 1 : 25;
        do {
          w2.__g &= -9, H3 && H3(r3), s3 = w2.render(w2.props, w2.state = w2.__s, w2.context);
        } while (8 & w2.__g && --I2);
        M && (y.push.apply(w2.__h, w2.__k), w2.__k = []), w2.state = w2.__s, w2.getChildContext && (f4 = _({}, f4, w2.getChildContext())), M && i3.__c && w2.getSnapshotBeforeUpdate && (b = w2.getSnapshotBeforeUpdate(d2, k2)), q = s3 && s3.type === $ && null == s3.key ? s3.props.children : s3, m3.__P && (s3 = l3, u3 = (t3 = m3.__P).namespaceURI, c3 = o4 = null, i3.props && i3.props.__P != t3 && (i3.__k.some(function(n3) {
          n3 && F(n3, n3);
        }), i3.__k = null), l3 = i3.__k && S(i3, 0)), l3 = L(t3, q, r3, i3, f4, u3, o4, e3, l3, c3, a4), m3.__P && (r3.__e = null, l3 = s3), r3.__u &= -161, p3 && p3.some(g), w2.__h.length && e3.push(w2), 1 & w2.__g && (w2.__g &= -4);
      } catch (t4) {
        if (e3.length = v3, r3.__v = null, c3 || o4) if (t4 && t4.then) {
          if (r3.__u |= 128 | c3, o4) {
            for (~(P3 = o4.indexOf(l3 || void 0)) || (P3 = o4.length); (T2 = o4[P3 - 1]) && 8 == T2.nodeType; ) P3--;
            for (; P3 < o4.length; P3++) if (T2 = o4[P3]) if (o4[P3] = null, A3) {
              if (T2 == O3) break;
            } else {
              if (8 != T2.nodeType) break;
              T2.data.startsWith("$s") && (O3 = V(A3 = T2));
            }
          }
          if (!A3) {
            for (; l3 && 8 == l3.nodeType && l3.nextSibling; ) l3 = l3.nextSibling;
            A3 = l3;
          }
          (s3 = V(A3 = r3.__c.__z || (r3.__c.__z = A3))) ? (r3.__e = A3, l3 = s3) : r3.__e = l3, l3 = l3 && l3.nextSibling;
        } else o4 && o4.some(g);
        else r3.__e = i3.__e;
        r3.__k || (r3.__k = i3.__k || []), r3.__k.some(function(n3) {
          n3 && (n3.__ = r3);
        }), t4 && t4.then || z(r3), (s3 = i3.__c) && s3.__v != r3 && ((r3.__c = s3).__v = r3), n.__e(t4, r3, i3);
      }
    } else l3 = r3.__e = D(i3.__e, r3, i3, f4, u3, o4, e3, c3, a4, t3);
    return (s3 = n.diffed) && s3(r3), l3;
  }
  function V(n3, t3) {
    if (n3 && 8 == n3.nodeType && n3.data.startsWith("$s")) for (var r3 = 1; n3 = n3.nextSibling; ) {
      if (8 == n3.nodeType) {
        if (n3.data.startsWith("$s")) r3++;
        else if (n3.data.startsWith("/$s") && !--r3) return n3;
      }
      t3 && t3.push(n3);
    }
  }
  function z(n3) {
    n3 && (n3.__c && (n3.__c.__g |= 4), n3.__k && n3.__k.some(z));
  }
  function B(t3, r3, i3) {
    for (var f4 = 0; f4 < i3.length; ) E(i3[f4++], i3[f4++], i3[f4++]);
    n.__c && n.__c(r3, t3), t3.some(function(r4) {
      try {
        t3 = r4.__h, r4.__h = [], t3.some(function(n3) {
          n3.call(r4);
        });
      } catch (t4) {
        n.__e(t4, r4.__v);
      }
    });
  }
  function D(t3, r3, i3, f4, u3, o4, e3, l3, c3, a4) {
    var s3, h3, y3, w2, _3, k2, b, m3, M = i3.props || p, $2 = r3.props, x3 = r3.type;
    if ("svg" == x3 ? u3 = "http://www.w3.org/2000/svg" : "math" == x3 ? u3 = "http://www.w3.org/1998/Math/MathML" : u3 || (u3 = "http://www.w3.org/1999/xhtml"), o4) {
      for (s3 = 0; s3 < o4.length; s3++) if ((_3 = o4[s3]) && (x3 ? _3.localName == x3 : 3 == _3.nodeType)) {
        t3 = _3, o4[s3] = null;
        break;
      }
    }
    if (!t3) {
      if (m3 = a4.ownerDocument || document, !x3) return m3.createTextNode($2);
      t3 = m3.createElementNS(u3, x3, $2.is ? $2 : a4), l3 && (n.__m && n.__m(r3, o4), l3 = false), o4 = null;
    }
    if (x3) {
      if (a4 = "template" == x3 && t3.content || t3, o4 = "textarea" == x3 && null != $2.defaultValue ? null : o4 && d.call(a4.childNodes), !l3 && o4) for (M = {}, s3 = 0; s3 < t3.attributes.length; s3++) M[(_3 = t3.attributes[s3]).name] = _3.value;
      for (s3 in M) _3 = M[s3], "dangerouslySetInnerHTML" == s3 ? y3 = _3 : "children" == s3 || s3 in $2 || "value" == s3 && "defaultValue" in $2 || "checked" == s3 && "defaultChecked" in $2 || P(t3, s3, null, _3, u3);
      for (s3 in $2) _3 = $2[s3], "children" == s3 ? w2 = _3 : "dangerouslySetInnerHTML" == s3 ? h3 = _3 : "value" == s3 ? k2 = _3 : "checked" == s3 ? b = _3 : l3 && "function" != typeof _3 || M[s3] === _3 || P(t3, s3, _3, M[s3], u3);
      h3 ? (l3 || y3 && (h3.__html == y3.__html || h3.__html == t3.innerHTML) || (t3.innerHTML = h3.__html), r3.__k = []) : (y3 && (t3.textContent = ""), ("foreignObject" == x3 || "http://www.w3.org/1998/Math/MathML" == u3 && v.test(x3)) && (u3 = "http://www.w3.org/1999/xhtml"), L(a4, w2, r3, i3, f4, u3, o4, e3, o4 ? o4[0] : i3.__k && S(i3, 0), l3, c3), o4 && o4.some(g)), l3 && "textarea" != x3 || (s3 = "value", "progress" == x3 && null == k2 ? t3.removeAttribute(s3) : null == k2 || k2 === t3[s3] && ("progress" != x3 || k2) || P(t3, s3, k2, M[s3], u3), s3 = "checked", null != b && b != t3[s3] && P(t3, s3, b, M[s3], u3));
    } else M === $2 || l3 && t3.data == $2 || (t3.data = $2);
    return t3;
  }
  function E(t3, r3, i3, f4) {
    try {
      "function" == typeof t3 ? r3 ? r3.__x = t3(r3) || 1 : f4 && (f4 = f4.__c || f4.__e) && (r3 = f4.__x) && (f4.__x = null, "function" == typeof r3 ? r3() : t3(null)) : t3.current = r3;
    } catch (t4) {
      n.__e(t4, i3);
    }
  }
  function F(t3, r3, i3) {
    var f4, u3, o4, e3;
    if (n.unmount && n.unmount(t3), !(f4 = t3.ref) || f4.current && f4.current != t3.__e || E(f4, null, r3, t3), f4 = t3.__c) {
      if (f4.componentWillUnmount) try {
        f4.componentWillUnmount();
      } catch (t4) {
        n.__e(t4, r3);
      }
      f4.__P = f4.__n = null;
    }
    if (f4 = t3.__k) for (e3 = 0; e3 < f4.length; e3++) f4[e3] && F(f4[e3], r3, "function" != typeof t3.type || i3 && !t3.props.__P);
    i3 || ((f4 = t3.__c) && (f4 = f4.__z) && (u3 = V(f4, o4 = [])) && (f4 == t3.__e && o4.some(g), g(u3), g(f4)), g(t3.__e)), t3.__e = t3.__c = t3.__ = null;
  }
  function G(n3, t3, r3) {
    return this.constructor(n3, r3);
  }
  function J(t3, r3) {
    var i3, f4, u3, o4;
    n.__ && n.__(t3, r3), 9 == r3.nodeType && (r3 = r3.documentElement), f4 = (i3 = t3 && 32 & t3.__u) ? null : r3.__k, r3.__k = m($, { children: [t3] }), u3 = [], o4 = [], N(r3, r3.__k, f4 || p, p, r3.namespaceURI, f4 ? null : r3.firstChild ? d.call(r3.childNodes) : null, u3, f4 ? f4.__e : r3.firstChild, i3, o4), B(u3, r3.__k, o4), r3.__k.props.children = null;
  }
  n = { __e: function(n3, t3, r3, i3) {
    for (var f4, o4, e3; t3 = t3.__; ) if ((f4 = t3.__c) && (t3 = f4.__v) && !(1 & f4.__g)) {
      f4.__g |= 4;
      try {
        if ((e3 = (o4 = f4.constructor) && o4.getDerivedStateFromError) && f4.setState(o4.getDerivedStateFromError(n3)), f4.componentDidCatch && (f4.componentDidCatch(n3, i3 || {}), e3 = 1), e3 && 8 & f4.__g) return void (f4.__g |= 2);
      } catch (t4) {
        n3 = t4;
      }
    }
    throw u = 0, n3;
  } }, t = 0, r = function(n3) {
    return null != n3 && n3.constructor === h;
  }, x.prototype.setState = function(n3, t3) {
    var r3 = this.__s;
    r3 && r3 != this.state || (r3 = this.__s = _({}, this.state)), "function" == typeof n3 && (n3 = n3(_({}, r3), this.props)), n3 && (_(r3, n3), this.__v && (t3 && this.__k.push(t3), C(this)));
  }, x.prototype.forceUpdate = function(n3) {
    this.__v && (this.__g |= 4, n3 && this.__h.push(n3), C(this));
  }, x.prototype.render = $, i = [], u = 0, o = function(n3, t3) {
    return n3.__v.__b - t3.__v.__b;
  }, e = /* @__PURE__ */ Symbol(), l = /(PointerCapture)$|Capture$/i, c = 0, a = {}, s = 0;

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/node_modules/preact/hooks/dist/hooks.mjs
  var t2;
  var r2;
  var u2;
  var o2 = Object.is;
  var i2 = 0;
  var f2 = [];
  var c2 = [];
  var e2 = n;
  var a2 = e2.__r;
  var v2 = e2.diffed;
  var l2 = e2.__c;
  var h2 = e2.unmount;
  function m2(n3) {
    var u3 = t2++;
    e2.__h && e2.__h(r2, u3, i2 || n3), i2 = 0;
    var o4 = r2.__H || (r2.__H = { __: [], __h: [] });
    return o4.__[u3] || (o4.__[u3] = {});
  }
  function s2(n3) {
    return i2 = 1, p2(D2, n3);
  }
  function p2(n3, t3, u3) {
    var i3, f4 = m2(2);
    return f4.t = n3, f4.__c || (f4.__ = [u3 ? u3(t3) : D2(void 0, t3), function(n4) {
      var t4 = (f4.__N || f4.__)[0], r3 = f4.t(t4, n4);
      o2(t4, r3) || (f4.__N = [r3, f4.__[1]], f4.__c.setState({}));
    }], f4.__c = r2, r2.__f || (r2.__f = true, r2.shouldComponentUpdate = (i3 = r2.shouldComponentUpdate, function(n4, t4, r3) {
      var u4 = this.__H;
      if (!u4) return true;
      var f5 = false, c3 = this.props != n4;
      if (u4.__.some(function(n5) {
        n5.__N && (f5 = true, o2(n5.__[0], n5.__N[0]) || (c3 = true));
      }), i3) {
        var e3 = i3.call(this, n4, t4, r3);
        return f5 ? e3 || c3 : e3;
      }
      return !f5 || c3;
    }))), f4.__;
  }
  function y2(n3, t3) {
    var u3 = m2(3);
    !e2.__s && C2(u3.__H, t3) && (u3.__P = true, u3.__ = n3, u3.u = t3, r2.__H.__h.push(u3));
  }
  function _2(n3) {
    return i2 = 5, A2(function() {
      return { current: n3 };
    }, []);
  }
  function A2(n3, t3) {
    var r3 = m2(7);
    return C2(r3.__H, t3) && (r3.__ = n3(), r3.__H = t3), r3.__;
  }
  function F2(n3, t3) {
    return i2 = 8, A2(function() {
      return n3;
    }, t3);
  }
  function x2(n3) {
    for (var t3, r3 = [], u3 = function() {
      try {
        z2(t3);
      } catch (u4) {
        n3 ? e2.__e(u4, { __: (t3 = t3.__P) && t3.__v }) : (t3.__c = function() {
          throw u4;
        }, r3.push(t3));
      }
    }; t3 = c2.shift(); ) u3();
    c2 = r3;
  }
  function O2() {
    var n3;
    do {
      for (x2(1); n3 = f2.shift(); ) {
        var t3 = n3.__H;
        if (n3.__P && t3) try {
          t3.__h.some(z2), t3.__h.some(B2), t3.__h = [];
        } catch (r3) {
          t3.__h = [], e2.__e(r3, n3.__v);
        }
      }
    } while (c2.length);
  }
  e2.__k = x2, e2.__r = function(n3) {
    a2 && a2(n3);
    var u3 = n3.__c, o4 = u3.__H;
    o4 && (r2 == u3 ? u3.__h = [] : (o4.__h.some(z2), o4.__h.some(B2)), o4.__h = [], o4.__.some(function(n4) {
      n4.__N && (n4.__ = n4.__N), n4.u = n4.__N = void 0;
    })), r2 = u3, t2 = 0;
  }, e2.diffed = function(n3) {
    v2 && v2(n3);
    var t3 = n3.__c;
    t3 && t3.__H && (t3.__H.__h.length && k(f2.push(t3)), t3.__H.__.some(function(n4) {
      n4.u && (n4.__H = n4.u);
    })), r2 = null;
  }, e2.__c = function(n3, t3) {
    t3.some(function(n4) {
      try {
        n4.__h.some(z2), n4.__h = n4.__h.filter(function(n5) {
          return !n5.__ || B2(n5);
        });
      } catch (t4) {
        n4.__h = [function() {
          throw t4;
        }];
      }
    }), l2 && l2(n3, t3);
  }, e2.unmount = function(n3) {
    h2 && h2(n3);
    var t3, r3, u3 = n3.__c;
    u3 && u3.__H && (u3.__H.__.some(function(u4) {
      try {
        if (u4.__P && u4.__c) {
          if (void 0 === r3) {
            for (r3 = n3.__; r3 && (!r3.__c || !r3.__c.__P); ) r3 = r3.__;
            r3 = r3 && r3.__c;
          }
          u4.__P = r3, k(c2.push(u4));
        } else z2(u4);
      } catch (n4) {
        t3 = n4;
      }
    }), u3.__H = void 0, t3 && e2.__e(t3, u3.__v));
  };
  var P2 = "function" == typeof requestAnimationFrame;
  function g2(n3) {
    var t3 = function() {
      clearTimeout(r3), P2 && cancelAnimationFrame(u3), setTimeout(n3);
    }, r3 = setTimeout(t3, 35), u3 = P2 && requestAnimationFrame(t3);
  }
  function k(n3) {
    1 != n3 && u2 == e2.requestAnimationFrame || ((u2 = e2.requestAnimationFrame) || g2)(O2);
  }
  function z2(n3) {
    var t3 = n3.__c;
    "function" == typeof t3 && (n3.__c = void 0, t3());
  }
  function B2(n3) {
    n3.__c = n3.__();
  }
  function C2(n3, t3) {
    return !n3 || n3.length != t3.length || t3.some(function(t4, r3) {
      return !o2(t4, n3[r3]);
    });
  }
  function D2(n3, t3) {
    return "function" == typeof t3 ? t3(n3) : t3;
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/model/derive.ts
  var STRENGTH = { done: 0, open: 1, running: 2, needs: 3 };
  function aggregateState(node) {
    let best = node.state;
    for (const child of node.children) {
      const s3 = aggregateState(child);
      if (STRENGTH[s3] > STRENGTH[best]) best = s3;
    }
    return best;
  }
  var OUTDATED_MS = 24 * 60 * 60 * 1e3;
  function isOutdated(node, now) {
    return now - node.updatedAt > OUTDATED_MS;
  }
  function nodeUrl(repo, node) {
    return `https://github.com/${repo}/${node.kind === "pr" ? "pull" : "issues"}/${node.number}`;
  }
  function newIssueUrl(repo) {
    return `https://github.com/${repo}/issues/new`;
  }
  function nodeKey(repo, node) {
    return `${repo}#${node.number}`;
  }
  function buildTrees(snapshots) {
    const groups = snapshots.map((snap) => {
      const trees = sortEntries(snap.roots.map(toEntry));
      return { repo: snap.repo, aggregate: strongest(trees.map((t3) => t3.aggregate)), trees };
    });
    return groups.sort((a4, b) => STRENGTH[b.aggregate] - STRENGTH[a4.aggregate] || a4.repo.localeCompare(b.repo));
  }
  function toEntry(node) {
    const children = sortEntries(node.children.map(toEntry));
    const issues = children.filter((c3) => c3.node.kind === "issue");
    return {
      node,
      aggregate: aggregateState(node),
      progress: { done: issues.filter((c3) => c3.aggregate === "done").length, total: issues.length },
      children
    };
  }
  function sortEntries(entries) {
    return entries.sort(
      (a4, b) => STRENGTH[b.aggregate] - STRENGTH[a4.aggregate] || b.node.updatedAt - a4.node.updatedAt || a4.node.number - b.node.number
    );
  }
  function strongest(states) {
    return states.reduce((best, s3) => STRENGTH[s3] > STRENGTH[best] ? s3 : best, "done");
  }
  function countByState(snapshots) {
    const counts = { needs: 0, running: 0, open: 0, done: 0 };
    const visit = (node) => {
      counts[node.state] += 1;
      node.children.forEach(visit);
    };
    for (const snap of snapshots) snap.roots.forEach(visit);
    return counts;
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/ui/filter.ts
  var isFilterActive = (f4) => f4.repos.length > 0 || f4.q !== "";
  function serializeHash(f4) {
    const p3 = new URLSearchParams();
    if (f4.repos.length) p3.set("repo", f4.repos.join(","));
    if (f4.q) p3.set("q", f4.q);
    const s3 = p3.toString();
    return s3 ? `#${s3}` : "";
  }
  function parseHash(hash) {
    const p3 = new URLSearchParams(hash.replace(/^#/, ""));
    return { repos: (p3.get("repo") ?? "").split(",").filter(Boolean), q: p3.get("q") ?? "" };
  }
  var ANY_ROW = { status: "all", kind: "all", hideDone: false };
  var matchesCondition = (n3, c3) => (c3.status === "all" || n3.state === c3.status) && (c3.kind === "all" || n3.kind === c3.kind) && !(c3.hideDone && n3.state === "done");
  function matchesFilter(item, f4) {
    if (f4.repos.length && !f4.repos.includes(item.repo)) return false;
    const tokens = f4.q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return true;
    const n3 = item.node;
    const hay = `${n3.title} #${n3.number} ${item.repo} ${n3.agent ?? ""} ${n3.author ?? ""}`.toLowerCase();
    return tokens.every((t3) => hay.includes(t3));
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/ui/format.ts
  function shortAge(ms) {
    const m3 = Math.floor(Math.max(0, ms) / 6e4);
    if (m3 < 1) return "<1m";
    if (m3 < 60) return `${m3}m`;
    const h3 = Math.floor(m3 / 60);
    if (h3 < 24) return `${h3}h`;
    return `${Math.floor(h3 / 24)}d`;
  }
  function ago(ms) {
    const s3 = Math.floor(Math.max(0, ms) / 1e3);
    if (s3 < 60) return `${s3}s ago`;
    const m3 = Math.floor(s3 / 60);
    if (m3 < 60) return `${m3}m ago`;
    const h3 = Math.floor(m3 / 60);
    if (h3 < 24) return `${h3}h ago`;
    return `${Math.floor(h3 / 24)}d ago`;
  }
  var clockTime = (ms) => new Date(ms).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  var repoShort = (repo) => repo.slice(repo.indexOf("/") + 1);

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/ui/states.ts
  var STATE_WORD = {
    needs: "Needs you",
    running: "In progress",
    open: "Open",
    done: "Done"
  };

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
  var f3 = /* @__PURE__ */ Symbol.for("pv");
  var o3 = 0;
  function a3(t3, e3, n3, u3, a4, i3) {
    e3 || (e3 = {});
    var c3, l3, p3 = e3;
    if ("ref" in p3 && "function" != typeof t3) for (l3 in p3 = {}, e3) "ref" == l3 ? c3 = e3[l3] : p3[l3] = e3[l3];
    var s3 = { type: t3, props: p3, key: n3, ref: c3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: f3, __v: --o3, __i: -1, __u: 0 };
    return (a4 || i3) && (s3.__source = a4, s3.__self = i3), n.vnode && n.vnode(s3), s3;
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/ui/Header.tsx
  var THEME_LABEL = { auto: "Auto", light: "Light", dark: "Dark" };
  function Header(p3) {
    const [menu, setMenu] = s2(false);
    const item = (fn) => () => {
      setMenu(false);
      fn();
    };
    const pct = p3.progress.total ? Math.round(p3.progress.done / p3.progress.total * 100) : 0;
    return /* @__PURE__ */ a3("header", { class: "top", children: [
      p3.nav ? /* @__PURE__ */ a3("button", { type: "button", class: "btn burger", "aria-label": "Repositories", "aria-expanded": p3.nav.open, onClick: p3.nav.toggle, children: "\u2630" }) : null,
      /* @__PURE__ */ a3("b", { children: "atomaton hub" }),
      p3.nav ? /* @__PURE__ */ a3("span", { class: "where", children: p3.where }) : null,
      /* @__PURE__ */ a3("span", { class: "upd", role: "status", children: p3.refreshing && p3.fromCache ? `Saved ${p3.lastSyncAt === null ? "list" : clockTime(p3.lastSyncAt)} \xB7 checking for updates` : p3.refreshing ? /* @__PURE__ */ a3($, { children: [
        "Updating ",
        p3.progress.done,
        "/",
        p3.progress.total,
        /* @__PURE__ */ a3("i", { style: { "--pct": `${pct}%` } })
      ] }) : p3.lastSyncAt === null ? "Not updated yet" : `Last updated ${ago(p3.now - p3.lastSyncAt)}` }),
      /* @__PURE__ */ a3("span", { class: "sp" }),
      p3.stale.length ? /* @__PURE__ */ a3("button", { type: "button", class: "btn stale", onClick: p3.onStatus, title: p3.stale.join(", "), "aria-label": `Not synced: ${p3.stale.join(", ")}`, children: [
        "\u26A0 ",
        p3.stale.length,
        " not synced"
      ] }) : null,
      p3.bell,
      /* @__PURE__ */ a3("button", { type: "button", class: "btn new-issue", "aria-haspopup": "dialog", onClick: p3.onNewIssue, children: "New Issue" }),
      /* @__PURE__ */ a3("div", { class: "menu", children: [
        /* @__PURE__ */ a3("button", { type: "button", class: "btn", "aria-label": "Menu", "aria-haspopup": "menu", "aria-expanded": menu, onClick: () => setMenu(!menu), children: "\u22EF" }),
        menu ? /* @__PURE__ */ a3("div", { class: "menu-pop", role: "menu", children: [
          p3.user ? /* @__PURE__ */ a3("span", { class: "user", children: [
            "@",
            p3.user
          ] }) : null,
          /* @__PURE__ */ a3("button", { type: "button", role: "menuitem", onClick: item(p3.onRefresh), children: "Refresh now" }),
          /* @__PURE__ */ a3("button", { type: "button", role: "menuitem", onClick: item(p3.onStatus), children: [
            "Fetch status",
            p3.failedCount ? ` (${p3.failedCount} failed)` : ""
          ] }),
          /* @__PURE__ */ a3("button", { type: "button", role: "menuitem", onClick: item(p3.onTheme), title: "Theme (t)", children: [
            "Theme: ",
            THEME_LABEL[p3.theme]
          ] }),
          p3.push ? /* @__PURE__ */ a3("button", { type: "button", role: "menuitemcheckbox", "aria-checked": p3.push.on, onClick: item(p3.push.toggle), children: [
            "Receive notifications: ",
            p3.push.on ? "On" : "Off"
          ] }) : null,
          /* @__PURE__ */ a3("button", { type: "button", role: "menuitem", onClick: item(p3.onHelp), children: "Keyboard shortcuts" }),
          p3.installUrl ? /* @__PURE__ */ a3("a", { class: "install-link", role: "menuitem", href: p3.installUrl, target: "_blank", rel: "noopener noreferrer", children: "Add or change repositories" }) : null,
          p3.onLogout ? /* @__PURE__ */ a3("button", { type: "button", role: "menuitem", onClick: item(p3.onLogout), children: "Log out" }) : null
        ] }) : null
      ] })
    ] });
  }
  var STATUS_OPTIONS = ["all", "needs", "running", "open", "done"];
  var KIND_OPTIONS = [["all", "Issues & PRs"], ["issue", "Issues"], ["pr", "PRs"]];
  function FilterBar(props) {
    const c3 = props.condition;
    const chip = (key, on, label, next) => /* @__PURE__ */ a3("button", { type: "button", class: "chip", "aria-pressed": on, onClick: () => props.onCondition({ ...c3, ...next }), children: label }, key);
    return /* @__PURE__ */ a3("div", { class: "fl", role: "group", "aria-label": "Filters", children: [
      /* @__PURE__ */ a3("div", { class: "chips", role: "group", "aria-label": "Status", children: [
        /* @__PURE__ */ a3("span", { "aria-hidden": "true", children: "Status" }),
        STATUS_OPTIONS.map((s3) => chip(s3, c3.status === s3, `${s3 === "all" ? "All" : STATE_WORD[s3]} ${props.counts[s3]}`, { status: s3 }))
      ] }),
      /* @__PURE__ */ a3("div", { class: "chips", role: "group", "aria-label": "Type", children: [
        /* @__PURE__ */ a3("span", { "aria-hidden": "true", children: "Type" }),
        KIND_OPTIONS.map(([kind, label]) => chip(kind, c3.kind === kind, label, { kind }))
      ] }),
      chip("hideDone", c3.hideDone, "Hide done", { hideDone: !c3.hideDone }),
      /* @__PURE__ */ a3(
        "input",
        {
          ref: props.searchRef,
          class: "q",
          type: "search",
          name: "q",
          placeholder: "Search title, #number, repo, agent, author",
          "aria-label": "Search",
          value: props.q,
          onInput: (e3) => props.onQuery(e3.currentTarget.value)
        }
      ),
      props.onClear ? /* @__PURE__ */ a3("button", { type: "button", class: "btn", onClick: props.onClear, children: "Clear" }) : null
    ] });
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/ui/NewIssueDialog.tsx
  function NewIssueDialog(props) {
    return /* @__PURE__ */ a3("div", { class: "dialog repo-pick", role: "dialog", "aria-label": "New Issue", children: [
      /* @__PURE__ */ a3("h2", { children: "New Issue" }),
      props.repos.length ? /* @__PURE__ */ a3("ul", { children: props.repos.map((repo) => /* @__PURE__ */ a3("li", { children: /* @__PURE__ */ a3("button", { type: "button", onClick: () => props.onPick(repo), children: repo }) }, repo)) }) : /* @__PURE__ */ a3("p", { children: "No repositories" }),
      /* @__PURE__ */ a3("div", { class: "actions", children: /* @__PURE__ */ a3("button", { type: "button", onClick: props.onClose, children: "Close" }) })
    ] });
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/ui/Notifications.tsx
  var KIND_TEXT = { needs: "Needs your turn" };
  var badgeText = (n3) => n3 > 99 ? "99+" : String(n3);
  function useUnread(store) {
    const [, bump] = s2(0);
    y2(() => store.subscribe(() => bump((v3) => v3 + 1)), [store]);
    return store.unreadCount();
  }
  function Bell(props) {
    const { store } = props;
    const unread = useUnread(store);
    const [open, setOpen] = s2(false);
    const box = _2(null);
    y2(() => {
      if (!open) return;
      const onClick = (ev) => {
        if (!box.current?.contains(ev.target)) setOpen(false);
      };
      const onKey = (ev) => {
        if (ev.key !== "Escape") return;
        ev.stopPropagation();
        setOpen(false);
        box.current?.querySelector(".bell")?.focus();
      };
      document.addEventListener("click", onClick);
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("click", onClick);
        document.removeEventListener("keydown", onKey);
      };
    }, [open]);
    const events = store.getEvents();
    const pick = (e3) => {
      store.markRead(e3.id);
      setOpen(false);
      props.onOpen(e3);
    };
    return /* @__PURE__ */ a3("div", { class: "notif", ref: box, children: [
      /* @__PURE__ */ a3(
        "button",
        {
          type: "button",
          class: "btn bell",
          "aria-label": `Notifications, ${unread} unread`,
          "aria-haspopup": "dialog",
          "aria-expanded": open,
          onClick: () => setOpen(!open),
          children: [
            /* @__PURE__ */ a3("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ a3("path", { d: "M8 1.8a4 4 0 0 0-4 4v2.6L2.6 11v1h10.8v-1L12 8.4V5.8a4 4 0 0 0-4-4Zm-1.6 11.4a1.7 1.7 0 0 0 3.2 0", fill: "none", stroke: "currentColor", "stroke-width": "1.4", "stroke-linejoin": "round" }) }),
            unread > 0 ? /* @__PURE__ */ a3("span", { class: "badge", "aria-hidden": "true", children: badgeText(unread) }) : null
          ]
        }
      ),
      open ? /* @__PURE__ */ a3("div", { class: "np", role: "dialog", "aria-label": "Notifications", children: [
        /* @__PURE__ */ a3("div", { class: "nh", children: [
          /* @__PURE__ */ a3("h2", { children: "Notifications" }),
          /* @__PURE__ */ a3("button", { type: "button", class: "btn", disabled: unread === 0, onClick: () => store.markAllRead(), children: "Mark all as read" }),
          /* @__PURE__ */ a3("button", { type: "button", class: "btn x", "aria-label": "Close notifications", onClick: () => setOpen(false), children: "\u2715" })
        ] }),
        events.length === 0 ? /* @__PURE__ */ a3("p", { class: "none", children: "No notifications yet" }) : /* @__PURE__ */ a3("ul", { class: "nl", children: events.map((e3) => /* @__PURE__ */ a3("li", { children: /* @__PURE__ */ a3("button", { type: "button", class: `nr${e3.read ? "" : " unread"}`, "data-id": e3.id, onClick: () => pick(e3), children: [
          /* @__PURE__ */ a3("span", { class: "dot", "aria-hidden": "true" }),
          /* @__PURE__ */ a3("span", { class: "nk", children: [
            e3.read ? null : /* @__PURE__ */ a3("span", { class: "sr", children: "Unread. " }),
            KIND_TEXT[e3.kind]
          ] }),
          /* @__PURE__ */ a3("span", { class: "nw", children: ago(props.now - e3.at) }),
          /* @__PURE__ */ a3("span", { class: "nt2", children: [
            /* @__PURE__ */ a3("code", { children: [
              e3.repo,
              "#",
              e3.number
            ] }),
            " ",
            e3.title
          ] })
        ] }) }, e3.id)) })
      ] }) : null
    ] });
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/auth/index.ts
  var import_meta = {};
  var STORAGE_KEY = "hub.auth.v1";
  var LOCK_NAME = "hub-auth-refresh";
  var REFRESH_MARGIN_MS = 5 * 60 * 1e3;
  var apiBase = () => (import_meta.env?.VITE_API_BASE ?? "/api").replace(/\/+$/, "");
  function readTokens() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try {
      return asTokens(JSON.parse(raw));
    } catch {
      return null;
    }
  }
  function asTokens(v3) {
    if (typeof v3?.access_token !== "string" || typeof v3?.refresh_token !== "string" || typeof v3?.expires_at !== "number" || typeof v3?.refresh_token_expires_at !== "number") {
      throw new Error("invalid token response");
    }
    return {
      access_token: v3.access_token,
      expires_at: v3.expires_at,
      refresh_token: v3.refresh_token,
      refresh_token_expires_at: v3.refresh_token_expires_at
    };
  }
  var reauth = false;
  var listeners = /* @__PURE__ */ new Set();
  function currentState() {
    if (readTokens()) return "signed-in";
    return reauth ? "reauth-required" : "signed-out";
  }
  function notify() {
    const s3 = currentState();
    for (const l3 of [...listeners]) l3(s3);
  }
  function save(t3) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(t3));
    reauth = false;
    notify();
  }
  function failAuth(reason) {
    localStorage.removeItem(STORAGE_KEY);
    reauth = true;
    notify();
    throw new Error(reason);
  }
  function refresh(used) {
    return navigator.locks.request(LOCK_NAME, async () => {
      const stored = readTokens();
      if (!stored) throw new Error("not signed in");
      if (used === null ? stored.expires_at - Date.now() > REFRESH_MARGIN_MS : stored.access_token !== used) return stored;
      if (stored.refresh_token_expires_at <= Date.now()) failAuth("refresh token expired");
      let next;
      try {
        const res = await fetch(`${apiBase()}/refresh`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ refresh_token: stored.refresh_token })
        });
        if (!res.ok) throw new Error(String(res.status));
        next = asTokens(await res.json());
      } catch {
        failAuth("token refresh failed");
      }
      save(next);
      return next;
    });
  }
  async function currentTokens() {
    const t3 = readTokens();
    if (!t3) throw new Error("not signed in");
    return t3.expires_at - Date.now() <= REFRESH_MARGIN_MS ? refresh(null) : t3;
  }
  async function authorized(url, init) {
    const send = (token) => {
      const headers = new Headers(init.headers);
      headers.set("Authorization", `Bearer ${token}`);
      return fetch(url, { ...init, headers });
    };
    const tokens = await currentTokens();
    const res = await send(tokens.access_token);
    if (res.status !== 401) return res;
    const renewed = await refresh(tokens.access_token);
    return send(renewed.access_token);
  }
  async function workerFetch(path, init = {}) {
    if (!/^\/(?![\/\\])/.test(path)) throw new Error("workerFetch only reaches the Worker API");
    return authorized(apiBase() + path, init);
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/notify/send.ts
  async function sendJson(method, path, body) {
    const res = await workerFetch(path, { method, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    if (!res.ok) throw new Error(`${method} ${path} failed: ${res.status}`);
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/notify/follows.ts
  async function loadFollows() {
    const res = await workerFetch("/follows", { cache: "no-store" });
    if (!res.ok) throw new Error(`GET /follows failed: ${res.status}`);
    const { follows } = await res.json();
    return new Set(follows.map((f4) => f4.root_key));
  }
  var setFollow = (rootKey2, follow) => sendJson(follow ? "PUT" : "DELETE", "/follows", { root_key: rootKey2 });

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/notify/push.ts
  var supported = () => "serviceWorker" in navigator && "PushManager" in window;
  async function pushManager() {
    if (!supported()) return null;
    return (await navigator.serviceWorker.ready).pushManager;
  }
  async function loadVapidKey() {
    const res = await workerFetch("/config");
    if (!res.ok) throw new Error(`config failed: ${res.status}`);
    const { vapidPublicKey } = await res.json();
    return typeof vapidPublicKey === "string" && vapidPublicKey ? vapidPublicKey : null;
  }
  var decodeKey = (key) => Uint8Array.from(atob(key.replace(/-/g, "+").replace(/_/g, "/")), (c3) => c3.charCodeAt(0));
  async function pushSubscribed() {
    const manager = await pushManager();
    return manager && await manager.getSubscription() !== null;
  }
  async function subscribePush(vapidPublicKey) {
    const manager = await pushManager();
    if (!manager) return null;
    if (await Notification.requestPermission() !== "granted") return false;
    const subscription = await manager.subscribe({ userVisibleOnly: true, applicationServerKey: decodeKey(vapidPublicKey) });
    try {
      await sendJson("POST", "/push/subscribe", subscription.toJSON());
    } catch (e3) {
      await subscription.unsubscribe();
      throw e3;
    }
    return true;
  }
  async function unsubscribePush() {
    const manager = await pushManager();
    if (!manager) return null;
    const subscription = await manager.getSubscription();
    if (subscription) {
      await sendJson("DELETE", "/push/subscribe", { endpoint: subscription.endpoint });
      await subscription.unsubscribe();
    }
    return false;
  }
  async function forgetPush() {
    if (!supported()) return;
    const subscription = await (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription();
    if (!subscription) return;
    await subscription.unsubscribe();
    await sendJson("DELETE", "/push/subscribe", { endpoint: subscription.endpoint });
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/ui/notifySettings.ts
  function useNotifySettings(signedIn, user) {
    const [keys, setKeys] = s2(null);
    const [push, setPush] = s2(null);
    const [error, setError] = s2(null);
    const fail = (e3) => setError(e3 instanceof Error ? e3.message : String(e3));
    const run = (action) => {
      setError(null);
      action.catch(fail);
    };
    y2(() => setError(null), [signedIn]);
    y2(() => {
      setKeys(null);
      if (signedIn && user) loadFollows().then(setKeys, fail);
    }, [signedIn, user]);
    y2(() => {
      setPush(null);
      if (!signedIn) return;
      void (async () => {
        const on = await pushSubscribed();
        const vapidKey = on === null ? null : await loadVapidKey();
        if (on !== null && vapidKey) setPush({ on, vapidKey });
      })().catch(fail);
    }, [signedIn]);
    const follows = keys && user ? {
      author: user,
      keys,
      toggle: (key) => {
        const follow = !keys.has(key);
        run(
          setFollow(key, follow).then(
            () => setKeys((current) => {
              const next = new Set(current);
              if (follow) next.add(key);
              else next.delete(key);
              return next;
            })
          )
        );
      }
    } : null;
    const pushSwitch = push && {
      on: push.on,
      toggle: () => run(
        (push.on ? unsubscribePush() : subscribePush(push.vapidKey)).then((on) => {
          if (on !== null) setPush({ ...push, on });
        })
      )
    };
    return { follows, push: pushSwitch, error: signedIn ? error : null };
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/notify/store.ts
  var KEY = "hub.notify.v1";
  var VERSION = 1;
  var MAX_EVENTS = 200;
  var isObject = (v3) => typeof v3 === "object" && v3 !== null && !Array.isArray(v3);
  function asEvent(v3) {
    if (!isObject(v3)) return null;
    const { id, kind, repo, number, title, at, read } = v3;
    if (typeof id !== "string" || kind !== "needs") return null;
    if (typeof repo !== "string" || typeof number !== "number" || typeof title !== "string" || typeof at !== "number") return null;
    return { id, kind, repo, number, title, at, read: read === true };
  }
  function load() {
    const empty = { version: VERSION, lastReadAt: null, events: [] };
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return empty;
      const v3 = JSON.parse(raw);
      if (!isObject(v3) || v3.version !== VERSION || !Array.isArray(v3.events)) return empty;
      const events = v3.events.map(asEvent).filter((e3) => e3 !== null);
      return { version: VERSION, lastReadAt: typeof v3.lastReadAt === "number" ? v3.lastReadAt : null, events };
    } catch {
      return empty;
    }
  }
  var data = load();
  var snapshot = null;
  var listeners2 = /* @__PURE__ */ new Set();
  function commit(next) {
    data = { ...next, events: next.events.slice(-MAX_EVENTS) };
    snapshot = null;
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
    }
    for (const l3 of [...listeners2]) l3();
  }
  function nodesByNumber(snap) {
    const out = /* @__PURE__ */ new Map();
    const visit = (node) => {
      out.set(node.number, node);
      node.children.forEach(visit);
    };
    snap.roots.forEach(visit);
    return out;
  }
  function detect(prev, next, at) {
    const out = [];
    for (const [repo, snap] of Object.entries(next)) {
      const before = prev[repo];
      if (!snap || !before) continue;
      const old = nodesByNumber(before);
      for (const [number, node] of nodesByNumber(snap)) {
        if (node.state !== "needs" || old.get(number)?.state === "needs") continue;
        const key = nodeKey(repo, node);
        out.push({ id: `${key}:needs:${at}`, kind: "needs", repo, number, title: node.title, at });
      }
    }
    return out;
  }
  var notifications = {
    subscribe(listener) {
      listeners2.add(listener);
      return () => void listeners2.delete(listener);
    },
    /** 新しい順。同じ状態の間は同一参照。 */
    getEvents() {
      return snapshot ??= [...data.events].reverse();
    },
    unreadCount() {
      return data.events.filter((e3) => !e3.read).length;
    },
    markRead(id) {
      if (!data.events.some((e3) => e3.id === id && !e3.read)) return;
      commit({ ...data, events: data.events.map((e3) => e3.id === id ? { ...e3, read: true } : e3) });
    },
    markAllRead() {
      if (this.unreadCount() === 0) return;
      commit({ ...data, lastReadAt: Date.now(), events: data.events.map((e3) => e3.read ? e3 : { ...e3, read: true }) });
    },
    /** 取得 1 周の差し替えのたびに 1 回呼ぶ。 */
    ingest(prev, next) {
      const fresh = detect(prev, next, Date.now());
      if (fresh.length === 0) return;
      commit({ ...data, events: [...data.events, ...fresh.map((e3) => ({ ...e3, read: false }))] });
    }
  };

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/ui/Panels.tsx
  function LoginPanel(props) {
    return /* @__PURE__ */ a3("section", { class: "panel login", children: [
      /* @__PURE__ */ a3("h2", { children: "Connect to GitHub" }),
      /* @__PURE__ */ a3("p", { children: "See what is waiting for you or in progress across every repository that uses atomaton, on one screen." }),
      /* @__PURE__ */ a3("button", { type: "button", class: "primary", onClick: props.onLogin, children: "Connect GitHub" }),
      props.installUrl ? /* @__PURE__ */ a3("p", { children: [
        "If you have not installed the app yet, ",
        /* @__PURE__ */ a3("a", { href: props.installUrl, target: "_blank", rel: "noopener noreferrer", children: "install the GitHub App" }),
        "."
      ] }) : null
    ] });
  }
  function NoRepos(props) {
    return /* @__PURE__ */ a3("section", { class: "panel", children: [
      /* @__PURE__ */ a3("h2", { children: "No repositories to show" }),
      /* @__PURE__ */ a3("p", { children: "Install the GitHub App first and choose the repositories the hub may read. Repositories with an `atomaton-dashboard` branch appear here shortly after you install the app or push to that branch." }),
      props.installUrl ? /* @__PURE__ */ a3("p", { children: /* @__PURE__ */ a3("a", { href: props.installUrl, target: "_blank", rel: "noopener noreferrer", children: "Install the GitHub App or add repositories" }) }) : null
    ] });
  }
  function StatusDialog(props) {
    const sorted = [...props.entries].sort(([a4], [b]) => a4 < b ? -1 : a4 > b ? 1 : 0);
    return /* @__PURE__ */ a3("div", { class: "dialog repo-list", role: "dialog", "aria-label": "Fetch status", children: [
      /* @__PURE__ */ a3("h2", { children: [
        "Fetch status (",
        sorted.length,
        ")"
      ] }),
      /* @__PURE__ */ a3("ul", { children: sorted.map(([repo, e3]) => {
        const failed = props.failed.includes(repo);
        const stale = props.stale.includes(repo);
        const status = failed ? "failed" : stale ? "stale" : "ok";
        return /* @__PURE__ */ a3("li", { class: status, "data-status": status, children: [
          /* @__PURE__ */ a3("b", { children: repo }),
          " ",
          /* @__PURE__ */ a3("span", { children: failed ? e3.lastSuccessAt !== null ? `Fetch failed (showing data from ${ago(props.now - e3.lastSuccessAt)})` : "Could not be read (fetch failed)" : stale ? `Not synced: last checked ${ago(props.now - e3.checkedAt)}` : e3.snapshot ? "Read" : "Loading" })
        ] }, repo);
      }) }),
      props.installUrl ? /* @__PURE__ */ a3("p", { children: /* @__PURE__ */ a3("a", { href: props.installUrl, target: "_blank", rel: "noopener noreferrer", children: "Add or change repositories" }) }) : null,
      /* @__PURE__ */ a3("div", { class: "actions", children: /* @__PURE__ */ a3("button", { type: "button", onClick: props.onClose, children: "Close" }) })
    ] });
  }
  function Banners(props) {
    return /* @__PURE__ */ a3("div", { class: "banners", children: [
      props.auth === "reauth-required" ? /* @__PURE__ */ a3("div", { class: "banner warn", role: "alert", children: [
        /* @__PURE__ */ a3("span", { children: "Your sign-in has expired. The data on screen is unchanged." }),
        /* @__PURE__ */ a3("button", { type: "button", onClick: props.onLogin, children: "Sign in again" })
      ] }) : null,
      props.lastError !== null ? /* @__PURE__ */ a3("div", { class: "banner warn", role: "status", children: [
        "Could not load the latest data (",
        props.lastError,
        "). Retrying."
      ] }) : null,
      props.actionError !== null ? /* @__PURE__ */ a3("div", { class: "banner warn", role: "alert", children: [
        "Could not update notification settings (",
        props.actionError,
        ")."
      ] }) : null
    ] });
  }
  function Skeleton(props) {
    return /* @__PURE__ */ a3("div", { class: "skeleton", role: "status", "aria-label": "Loading", children: [
      /* @__PURE__ */ a3("p", { children: [
        "Loading ",
        props.progress.done,
        "/",
        props.progress.total
      ] }),
      [0, 1, 2].map((i3) => /* @__PURE__ */ a3("div", { class: "bone" }, i3))
    ] });
  }
  var KEYS = [
    ["j / k", "Move down / up"],
    ["Enter / o", "Open or close the selected row"],
    ["h / l (\u2190 / \u2192)", "Collapse / expand"],
    ["/", "Search"],
    ["Esc", "Close; clear search and filters"],
    ["t", "Change theme"],
    ["?", "This help"]
  ];
  function HelpDialog(props) {
    return /* @__PURE__ */ a3("div", { class: "dialog", role: "dialog", "aria-label": "Keyboard shortcuts", children: [
      /* @__PURE__ */ a3("h2", { children: "Keyboard shortcuts" }),
      /* @__PURE__ */ a3("dl", { children: KEYS.map(([k2, d2]) => /* @__PURE__ */ a3("div", { children: [
        /* @__PURE__ */ a3("dt", { children: /* @__PURE__ */ a3("kbd", { children: k2 }) }),
        /* @__PURE__ */ a3("dd", { children: d2 })
      ] }, k2)) }),
      /* @__PURE__ */ a3("div", { class: "actions", children: /* @__PURE__ */ a3("button", { type: "button", onClick: props.onClose, children: "Close" }) })
    ] });
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/ui/settings.ts
  var THEME_KEY = "hub.theme";
  function loadTheme() {
    const v3 = localStorage.getItem(THEME_KEY);
    return v3 === "light" || v3 === "dark" ? v3 : "auto";
  }
  function saveTheme(t3) {
    if (t3 === "auto") localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, t3);
  }
  var nextTheme = (t3) => t3 === "auto" ? "dark" : t3 === "dark" ? "light" : "auto";
  function applyTheme(t3) {
    if (t3 === "auto") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = t3;
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/ui/RepoNav.tsx
  function RepoNav(props) {
    const all = props.repos.reduce((n3, r3) => n3 + r3.needs, 0);
    const item = (repo, label, needs) => {
      const current = repo === null ? props.picked.length === 0 : props.picked.includes(repo);
      return /* @__PURE__ */ a3("li", { children: /* @__PURE__ */ a3("button", { type: "button", "aria-current": current ? "true" : void 0, title: repo ?? void 0, onClick: () => props.onPick(repo), children: [
        /* @__PURE__ */ a3("span", { class: "name", children: label }),
        needs ? /* @__PURE__ */ a3("em", { class: `pl${repo === null ? " plain" : " n"}`, children: [
          STATE_WORD.needs,
          " ",
          needs
        ] }) : null
      ] }) }, repo ?? "");
    };
    return /* @__PURE__ */ a3($, { children: [
      props.open ? /* @__PURE__ */ a3("div", { class: "scrim", onClick: props.onClose }) : null,
      /* @__PURE__ */ a3("nav", { class: `side${props.open ? " open" : ""}`, "aria-label": "Repositories", children: [
        /* @__PURE__ */ a3("h2", { children: [
          "Repositories (",
          props.repos.length,
          ")"
        ] }),
        /* @__PURE__ */ a3("ul", { children: [
          item(null, "All", all),
          props.repos.map((r3) => item(r3.repo, repoShort(r3.repo), r3.needs))
        ] })
      ] })
    ] });
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/ui/tree.ts
  var nodeKey2 = (repo, n3) => `${repo}#${n3.kind}${n3.number}`;
  var rootKey = (repo, n3) => `${repo}#${n3.number}`;
  var repoKey = (repo) => `repo:${repo}`;
  function filterGroups(groups, f4, cond = ANY_ROW) {
    if (!isFilterActive(f4) && cond.status === "all" && cond.kind === "all" && !cond.hideDone) return groups;
    const prune = (repo, e3) => {
      const children = e3.children.map((c3) => prune(repo, c3)).filter((c3) => c3 !== null);
      const hit = matchesCondition(e3.node, cond) && matchesFilter({ repo, node: e3.node }, f4);
      return children.length || hit ? { ...e3, children, faded: !hit } : null;
    };
    return groups.filter((g3) => !f4.repos.length || f4.repos.includes(g3.repo)).map((g3) => ({ ...g3, trees: g3.trees.map((t3) => prune(g3.repo, t3)).filter((t3) => t3 !== null) })).filter((g3) => g3.trees.length > 0);
  }
  function countEntries(trees) {
    const c3 = { needs: 0, running: 0, total: 0 };
    const visit = (e3) => {
      c3.total += 1;
      const { state: state2 } = e3.node;
      if (state2 === "needs" || state2 === "running") c3[state2] += 1;
      e3.children.forEach(visit);
    };
    trees.forEach(visit);
    return c3;
  }
  var plural = (n3, one, many) => `${n3} ${n3 === 1 ? one : many}`;
  function childCounts(e3) {
    const prs = e3.children.filter((c3) => c3.node.kind === "pr").length;
    return { issues: e3.children.length - prs, prs };
  }
  var prLabel = (n3) => plural(n3, "PR", "PRs");
  var isOpen = (key, aggregate, overrides, expandAll) => overrides[key] ?? (expandAll || aggregate === "needs");
  var showsPr = (parentKey, pr, prs, prsOpen) => prs[parentKey] ?? (prsOpen || pr.aggregate === "needs");
  function flattenEntries(repo, trees, overrides, expandAll, depth, parentKey, prs = {}) {
    const out = [];
    const walk = (e3, d2, parent) => {
      const key = nodeKey2(repo, e3.node);
      const hasChildren = e3.children.length > 0;
      const expanded = hasChildren && isOpen(key, e3.aggregate, overrides, expandAll);
      const shown = e3.children.filter((c3) => c3.node.kind !== "pr" || showsPr(key, c3, prs, expandAll));
      const prCount = childCounts(e3).prs;
      out.push({ key, parentKey: parent, depth: d2, repo, entry: e3, aggregate: e3.aggregate, hasChildren, expanded, prs: prCount, hiddenPrs: prCount - shown.filter((c3) => c3.node.kind === "pr").length });
      if (expanded) for (const c3 of shown) walk(c3, d2 + 1, key);
    };
    for (const t3 of trees) walk(t3, depth, parentKey);
    return out;
  }
  function flattenTree(groups, overrides, expandAll = false, prs = {}) {
    return groups.flatMap((g3) => {
      const key = repoKey(g3.repo);
      const expanded = isOpen(key, g3.aggregate, overrides, expandAll);
      const head = { key, parentKey: null, depth: 0, repo: g3.repo, entry: null, aggregate: g3.aggregate, hasChildren: g3.trees.length > 0, expanded, prs: 0, hiddenPrs: 0 };
      return expanded ? [head, ...flattenEntries(g3.repo, g3.trees, overrides, expandAll, 1, key, prs)] : [head];
    });
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/ui/Rows.tsx
  function ExtLink(props) {
    return /* @__PURE__ */ a3("a", { class: props.class, href: props.href, title: props.title, onClick: props.onClick, target: "_blank", rel: "noopener noreferrer", children: props.children });
  }
  function StateIcon({ state: state2 }) {
    const ring = /* @__PURE__ */ a3("circle", { cx: "8", cy: "8", r: "5.5", fill: "none", stroke: "currentColor", "stroke-width": "1.8" });
    return /* @__PURE__ */ a3("svg", { viewBox: "0 0 16 16", role: "img", "aria-label": STATE_WORD[state2], children: state2 === "needs" ? /* @__PURE__ */ a3($, { children: [
      /* @__PURE__ */ a3("rect", { x: "2", y: "2", width: "12", height: "12", rx: "2", fill: "currentColor" }),
      /* @__PURE__ */ a3("rect", { x: "7.2", y: "4.5", width: "1.6", height: "4.6", fill: "var(--sf)" }),
      /* @__PURE__ */ a3("rect", { x: "7.2", y: "10.4", width: "1.6", height: "1.6", fill: "var(--sf)" })
    ] }) : /* @__PURE__ */ a3($, { children: [
      ring,
      state2 === "running" ? /* @__PURE__ */ a3("path", { d: "M8 8V4.5", stroke: "currentColor", "stroke-width": "1.8" }) : null,
      state2 === "done" ? /* @__PURE__ */ a3("path", { d: "m5.5 8.2 1.8 1.8 3.4-3.6", fill: "none", stroke: "currentColor", "stroke-width": "1.6" }) : null
    ] }) });
  }
  function Chevron(props) {
    const { item } = props;
    if (!item.hasChildren || !props.onToggle) return /* @__PURE__ */ a3("span", { class: "cv e" });
    const toggle = props.onToggle;
    return /* @__PURE__ */ a3(
      "button",
      {
        type: "button",
        class: `cv${item.expanded ? " o" : ""}`,
        "aria-label": item.expanded ? "Collapse" : "Expand",
        "aria-expanded": item.expanded,
        onClick: (e3) => {
          e3.stopPropagation();
          toggle(item.key);
        }
      }
    );
  }
  function PrTag(props) {
    return /* @__PURE__ */ a3("span", { class: "prt", children: [
      /* @__PURE__ */ a3("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", children: [
        /* @__PURE__ */ a3("circle", { cx: "4.5", cy: "3.5", r: "1.7", fill: "none", stroke: "currentColor", "stroke-width": "1.5" }),
        /* @__PURE__ */ a3("circle", { cx: "4.5", cy: "12.5", r: "1.7", fill: "none", stroke: "currentColor", "stroke-width": "1.5" }),
        /* @__PURE__ */ a3("circle", { cx: "11.5", cy: "12.5", r: "1.7", fill: "none", stroke: "currentColor", "stroke-width": "1.5" }),
        /* @__PURE__ */ a3("path", { d: "M4.5 5.2v5.6M11.5 10.8V6.5a2 2 0 0 0-2-2H8", fill: "none", stroke: "currentColor", "stroke-width": "1.5" })
      ] }),
      props.children ?? "PR"
    ] });
  }
  function Note(props) {
    const { item } = props;
    const e3 = item.entry;
    const progress = e3.progress.total ? /* @__PURE__ */ a3("span", { children: [
      e3.progress.done,
      "/",
      e3.progress.total,
      " done"
    ] }) : null;
    if (item.hasChildren && !item.expanded) {
      const { prs } = childCounts(e3);
      return /* @__PURE__ */ a3($, { children: [
        progress,
        prs ? /* @__PURE__ */ a3(PrTag, { children: prLabel(prs) }) : null
      ] });
    }
    const pressed = item.hiddenPrs === 0;
    return /* @__PURE__ */ a3($, { children: [
      progress,
      e3.node.agentLive && e3.node.agent ? /* @__PURE__ */ a3("span", { children: [
        e3.node.agent,
        " working"
      ] }) : null,
      item.prs ? /* @__PURE__ */ a3("button", { type: "button", class: "prb", "aria-pressed": pressed, "aria-label": `${pressed ? "Hide" : "Show"} ${prLabel(item.prs)}`, onClick: (ev) => {
        ev.stopPropagation();
        props.onTogglePrs(item.key);
      }, children: /* @__PURE__ */ a3(PrTag, { children: prLabel(item.prs) }) }) : null
    ] });
  }
  function FollowButton(props) {
    const following = props.follows.keys.has(props.rootKey);
    const label = following ? "Following" : "Follow";
    return /* @__PURE__ */ a3(
      "button",
      {
        type: "button",
        class: "follow",
        "aria-label": `${label} #${props.number}`,
        "aria-pressed": following,
        title: following ? "Unfollow" : void 0,
        onClick: (ev) => {
          ev.stopPropagation();
          props.follows.toggle(props.rootKey);
        },
        children: label
      }
    );
  }
  function Row(props) {
    const { item } = props;
    const e3 = item.entry;
    const n3 = e3.node;
    const { follows } = props;
    const ownRoot = props.level === 0 && n3.kind === "issue" && follows?.author === n3.author;
    return /* @__PURE__ */ a3(
      "div",
      {
        class: `row ${n3.state}${n3.kind === "pr" ? " pr-row" : ""}${props.level === 0 ? " root" : ""}${props.selected ? " selected" : ""}${e3.faded ? " faded" : ""}`,
        "data-key": item.key,
        role: "button",
        tabIndex: 0,
        "aria-expanded": props.open,
        onClick: () => props.onActivate(item.key),
        onKeyDown: (ev) => {
          if ((ev.key === "Enter" || ev.key === " ") && ev.target === ev.currentTarget) {
            ev.preventDefault();
            ev.stopPropagation();
            props.onActivate(item.key);
          }
        },
        children: [
          /* @__PURE__ */ a3("span", { class: "ic", children: /* @__PURE__ */ a3(StateIcon, { state: n3.state }) }),
          /* @__PURE__ */ a3("span", { class: "lead", children: [
            Array.from({ length: props.level }, (_3, i3) => /* @__PURE__ */ a3("i", { class: "g" }, i3)),
            /* @__PURE__ */ a3(Chevron, { item, onToggle: props.onToggle }),
            /* @__PURE__ */ a3("span", { class: "ref", children: [
              "#",
              n3.number
            ] })
          ] }),
          /* @__PURE__ */ a3("span", { class: "mn", children: [
            /* @__PURE__ */ a3(ExtLink, { class: "t", title: n3.title, href: nodeUrl(item.repo, n3), onClick: (ev) => ev.stopPropagation(), children: n3.title }),
            props.changed.has(nodeKey(item.repo, n3)) ? /* @__PURE__ */ a3("span", { class: "changed", title: "Changed since you last looked", "aria-label": "Updated", children: "\u25CF" }) : null,
            n3.kind === "pr" ? /* @__PURE__ */ a3(PrTag, {}) : null
          ] }),
          /* @__PURE__ */ a3("span", { class: "rt", children: [
            follows && ownRoot ? /* @__PURE__ */ a3(FollowButton, { follows, rootKey: rootKey(item.repo, n3), number: n3.number }) : null,
            n3.state === "needs" ? /* @__PURE__ */ a3("span", { class: "st", children: STATE_WORD.needs }) : null,
            /* @__PURE__ */ a3("span", { class: "nt", children: /* @__PURE__ */ a3(Note, { item, onTogglePrs: props.onTogglePrs }) }),
            /* @__PURE__ */ a3("span", { class: `ag${isOutdated(n3, props.now) ? " old" : ""}`, children: shortAge(props.now - n3.updatedAt) })
          ] })
        ]
      }
    );
  }
  function Details(props) {
    const { entry: e3, now } = props;
    const n3 = e3.node;
    const below = countEntries(e3.children).needs;
    const items = `${below} item${below === 1 ? "" : "s"}`;
    const verb = below === 1 ? "needs" : "need";
    const why = n3.state === "needs" ? `This ${n3.kind === "pr" ? "pull request" : "issue"} is waiting for your input.${below ? ` ${items} below also ${verb} you.` : ""}` : below ? `${items} below ${verb} you.` : null;
    return /* @__PURE__ */ a3("div", { class: "det", "data-for": props.itemKey, children: [
      why ? /* @__PURE__ */ a3("p", { class: "ask", children: why }) : null,
      /* @__PURE__ */ a3("ul", { class: "act", children: [
        e3.progress.total ? /* @__PURE__ */ a3("li", { children: [
          e3.progress.done,
          " of ",
          e3.progress.total,
          " sub-issues done"
        ] }) : null,
        /* @__PURE__ */ a3("li", { class: isOutdated(n3, now) ? "old" : void 0, children: [
          "Updated ",
          ago(now - n3.updatedAt)
        ] }),
        n3.author ? /* @__PURE__ */ a3("li", { children: [
          "Opened by @",
          n3.author
        ] }) : null,
        n3.agentLive && n3.agent ? /* @__PURE__ */ a3("li", { children: [
          "Agent: ",
          n3.agent,
          " (working now)"
        ] }) : null,
        n3.commenters.length ? /* @__PURE__ */ a3("li", { children: [
          "Comments from ",
          n3.commenters.map((c3) => `@${c3}`).join(", ")
        ] }) : null
      ] })
    ] });
  }
  function RepoHead(props) {
    const c3 = props.counts;
    const { item } = props;
    const { repo } = item;
    return /* @__PURE__ */ a3(
      "div",
      {
        class: `rh${props.selected ? " selected" : ""}`,
        "data-key": item.key,
        onClick: (ev) => ev.target.closest("a") || props.onToggle(item.key),
        children: [
          /* @__PURE__ */ a3(Chevron, { item, onToggle: props.onToggle }),
          /* @__PURE__ */ a3("h2", { class: "rn", title: repo, children: repoShort(repo) }),
          /* @__PURE__ */ a3("span", { class: "meta", children: [
            /* @__PURE__ */ a3("span", { class: "pls", children: [
              c3.needs ? /* @__PURE__ */ a3("em", { class: "pl n", children: [
                STATE_WORD.needs,
                " ",
                c3.needs
              ] }) : null,
              c3.running ? /* @__PURE__ */ a3("em", { class: "pl", children: [
                STATE_WORD.running,
                " ",
                c3.running
              ] }) : null,
              props.failedAt !== void 0 ? /* @__PURE__ */ a3("em", { class: "pl warn", children: [
                "Showing data from ",
                props.failedAt === null ? "an earlier fetch" : ago(props.now - props.failedAt)
              ] }) : null
            ] }),
            /* @__PURE__ */ a3("span", { class: "cnt", children: props.loading ? "Loading\u2026" : `${c3.total} ${c3.total === 1 ? "item" : "items"}` })
          ] }),
          /* @__PURE__ */ a3("a", { class: "ni", href: newIssueUrl(repo), target: "_blank", rel: "noopener noreferrer", "aria-label": `New Issue in ${repo}`, children: "+ Issue" })
        ]
      }
    );
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/ui/Views.tsx
  function Cards(props) {
    const cards = [];
    for (const it of props.items) {
      if (it.entry) cards[cards.length - 1].body.push(it);
      else cards.push({ head: it, body: [] });
    }
    return /* @__PURE__ */ a3("div", { class: "cards", children: cards.map(({ head, body }) => /* @__PURE__ */ a3("section", { class: "card", "aria-label": head.repo, children: [
      /* @__PURE__ */ a3(RepoHead, { item: head, counts: countEntries(props.all.find((g3) => g3.repo === head.repo).trees), loading: props.loading.has(head.repo), selected: props.selectedKey === head.key, failedAt: props.failedAt.get(head.repo), now: props.now, onToggle: props.onToggle }),
      body.map((it) => {
        const open = props.opened.has(it.key);
        return /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3(Row, { item: it, level: it.depth - 1, now: props.now, selected: props.selectedKey === it.key, open, changed: props.changed, onActivate: props.onActivate, onToggle: props.onToggle, onTogglePrs: props.onTogglePrs, follows: props.follows }),
          open ? /* @__PURE__ */ a3(Details, { itemKey: it.key, entry: it.entry, now: props.now }) : null
        ] }, it.key);
      })
    ] }, head.key)) });
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/ui/App.tsx
  var defaultOpen = (url) => void window.open(url, "_blank", "noopener,noreferrer");
  function isTyping(t3) {
    const el = t3;
    return !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable);
  }
  function App({ source, auth, clock = Date.now, loadInstallUrl, openUrl = defaultOpen, notify: notify2 = notifications }) {
    const [authState, setAuthState] = s2("signed-in");
    const [, setVersion] = s2(0);
    const [now, setNow] = s2(clock());
    const [filter, setFilterState] = s2(() => parseHash(location.hash));
    const [condition, setCondition] = s2(ANY_ROW);
    const [navOpen, setNavOpen] = s2(false);
    const [theme, setTheme] = s2(loadTheme);
    const [overlay, setOverlay] = s2(null);
    const [opened, setOpened] = s2(/* @__PURE__ */ new Set());
    const [selected, setSelected] = s2(null);
    const [overrides, setOverrides] = s2({});
    const [prs, setPrs] = s2({});
    const [installUrl, setInstallUrl] = s2(null);
    const searchRef = _2(null);
    y2(() => auth.subscribe(setAuthState), [auth]);
    y2(() => source.subscribe(() => setVersion((v3) => v3 + 1)), [source]);
    y2(() => {
      const id = setInterval(() => setNow(clock()), 3e4);
      return () => clearInterval(id);
    }, [clock]);
    y2(() => applyTheme(theme), [theme]);
    y2(() => void loadInstallUrl?.().then(setInstallUrl, () => setInstallUrl(null)), [loadInstallUrl]);
    const setFilter = F2((f4) => {
      setFilterState(f4);
      history.replaceState(null, "", serializeHash(f4) || location.pathname + location.search);
    }, []);
    y2(() => {
      const on = () => setFilterState(parseHash(location.hash));
      addEventListener("hashchange", on);
      return () => removeEventListener("hashchange", on);
    }, []);
    const state2 = source.getState();
    const { follows, push, error } = useNotifySettings(authState === "signed-in", state2.user);
    const entries = Object.entries(state2.repos);
    const snapshots = entries.flatMap(([, e3]) => e3.snapshot ? [e3.snapshot] : []);
    const changed = A2(() => new Set(state2.changed), [state2.changed]);
    const staleAfter = state2.staleAfterMs ?? Infinity;
    const stale = entries.flatMap(([r3, e3]) => e3.checkedAt !== null && now - e3.checkedAt > staleAfter ? [r3] : []).sort();
    const failedAt = new Map(state2.failed.map((r3) => [r3, state2.repos[r3]?.lastSuccessAt ?? null]));
    const allGroups = A2(
      () => state2.partial ? entries.sort(([a4], [b]) => a4.localeCompare(b)).map(([repo, e3]) => e3.snapshot ? buildTrees([e3.snapshot])[0] : { repo, aggregate: "open", trees: [] }) : buildTrees(snapshots),
      [state2]
    );
    const loadingRepos = new Set(state2.partial ? entries.flatMap(([r3, e3]) => e3.snapshot === null && e3.lastError === null ? [r3] : []) : []);
    const counts = A2(() => countByState(snapshots), [state2]);
    const statusCounts = {
      all: countEntries(allGroups.flatMap((g3) => g3.trees)).total,
      ...counts
    };
    const narrowed = condition.status !== "all" || condition.kind !== "all" || condition.hideDone || filter.q !== "";
    const groups = A2(() => {
      const found = filterGroups(allGroups, filter, condition);
      if (!state2.partial) return found;
      return allGroups.filter((g3) => !filter.repos.length || filter.repos.includes(g3.repo)).map((g3) => found.find((f4) => f4.repo === g3.repo) ?? { ...g3, trees: [] });
    }, [allGroups, filter, condition]);
    const items = A2(
      () => flattenTree(groups, { ...Object.fromEntries(filter.repos.map((r3) => [repoKey(r3), true])), ...overrides }, narrowed, prs),
      [groups, overrides, narrowed, prs]
    );
    const setOpen = (key, o4) => {
      setOverrides((v3) => ({ ...v3, [key]: o4 }));
    };
    const toggleKey = (key) => setOpen(key, !items.find((i3) => i3.key === key)?.expanded);
    const togglePrs = (key) => {
      setPrs((v3) => ({ ...v3, [key]: !((items.find((i3) => i3.key === key)?.hiddenPrs ?? 0) === 0) }));
    };
    const toggleRow = (key) => {
      const open = !opened.has(key);
      setOpened((v3) => {
        const next = new Set(v3);
        if (open) next.add(key);
        else next.delete(key);
        return next;
      });
      setOpen(key, open);
      setPrs(({ [key]: _3, ...rest }) => open ? { ...rest, [key]: true } : rest);
    };
    const pickRepo = (repo) => {
      if (repo !== null) setOverrides(({ [repoKey(repo)]: _3, ...rest }) => rest);
      setFilter({ ...filter, repos: repo === null ? [] : [repo] });
      setNavOpen(false);
    };
    const clear = () => {
      setFilter({ ...filter, q: "" });
      setCondition(ANY_ROW);
    };
    const cycleTheme = () => {
      const t3 = nextTheme(theme);
      setTheme(t3);
      saveTheme(t3);
    };
    const openEvent = (e3) => openUrl(`https://github.com/${e3.repo}/issues/${e3.number}`);
    const unread = useUnread(notify2);
    y2(() => {
      document.title = unread > 0 ? `(${unread}) atomaton hub` : "atomaton hub";
    }, [unread]);
    const keyRef = _2(() => {
    });
    keyRef.current = (e3) => {
      if (e3.ctrlKey || e3.metaKey || e3.altKey) return;
      if (e3.key === "Escape") {
        if (overlay) setOverlay(null);
        else if (navOpen) setNavOpen(false);
        else if (isTyping(e3.target)) {
          e3.target.blur();
          if (filter.q) setFilter({ ...filter, q: "" });
        } else {
          clear();
          setSelected(null);
        }
        return;
      }
      if (isTyping(e3.target) || overlay) return;
      const idx = items.findIndex((n3) => n3.key === selected);
      const cur = idx >= 0 ? items[idx] : null;
      switch (e3.key) {
        case "j":
        case "ArrowDown":
          if (items.length) setSelected(items[Math.min(items.length - 1, idx + 1)].key);
          break;
        case "k":
        case "ArrowUp":
          if (items.length) setSelected(items[Math.max(0, idx - 1)].key);
          break;
        case "Enter":
        case "o":
          if (e3.target.closest?.("button, a, [role=button]")) return;
          if (cur?.entry) toggleRow(cur.key);
          else if (cur?.hasChildren) setOpen(cur.key, !cur.expanded);
          break;
        case "h":
        case "ArrowLeft":
          if (!cur) break;
          if (cur.hasChildren && cur.expanded) setOpen(cur.key, false);
          else if (cur.parentKey) setSelected(cur.parentKey);
          break;
        case "l":
        case "ArrowRight":
          if (cur?.hasChildren && !cur.expanded) setOpen(cur.key, true);
          break;
        case "/":
          searchRef.current?.focus();
          break;
        case "t":
          cycleTheme();
          break;
        case "?":
          setOverlay("help");
          break;
        default:
          return;
      }
      e3.preventDefault();
    };
    y2(() => {
      const on = (e3) => keyRef.current(e3);
      addEventListener("keydown", on);
      return () => removeEventListener("keydown", on);
    }, []);
    y2(() => {
      if (selected) document.querySelector(`[data-key="${CSS.escape(selected)}"]`)?.scrollIntoView?.({ block: "nearest" });
    }, [selected]);
    const signedOut = authState === "signed-out";
    const repoNames = entries.map(([r3]) => r3).sort();
    const loading = entries.length === 0 && state2.refreshing;
    const listed = !signedOut && entries.length > 0;
    const where = filter.repos.length === 0 ? "All" : filter.repos.map(repoShort).join(", ");
    return /* @__PURE__ */ a3("div", { class: "app", children: [
      /* @__PURE__ */ a3(
        Header,
        {
          refreshing: state2.refreshing,
          fromCache: state2.fromCache,
          where,
          nav: listed ? { open: navOpen, toggle: () => setNavOpen(!navOpen) } : null,
          progress: state2.progress,
          lastSyncAt: state2.lastSyncAt,
          stale,
          now,
          failedCount: state2.failed.length,
          user: state2.user,
          installUrl,
          push,
          bell: /* @__PURE__ */ a3(Bell, { store: notify2, now, onOpen: openEvent }),
          theme,
          onTheme: cycleTheme,
          onNewIssue: () => setOverlay("new-issue"),
          onRefresh: () => source.refreshNow(),
          onStatus: () => setOverlay("status"),
          onHelp: () => setOverlay("help"),
          onLogout: signedOut ? null : () => void forgetPush().catch(() => {
          }).finally(() => auth.logout())
        }
      ),
      /* @__PURE__ */ a3(Banners, { auth: authState, onLogin: auth.login, lastError: state2.lastError, actionError: error }),
      signedOut ? /* @__PURE__ */ a3(LoginPanel, { onLogin: auth.login, installUrl }) : /* @__PURE__ */ a3("div", { class: "body", children: [
        listed ? /* @__PURE__ */ a3(
          RepoNav,
          {
            repos: allGroups.map((g3) => ({ repo: g3.repo, needs: countEntries(g3.trees).needs })),
            picked: filter.repos,
            open: navOpen,
            onPick: pickRepo,
            onClose: () => setNavOpen(false)
          }
        ) : null,
        /* @__PURE__ */ a3("main", { children: loading ? /* @__PURE__ */ a3(Skeleton, { progress: state2.progress }) : entries.length === 0 && state2.lastError !== null ? null : entries.length === 0 ? /* @__PURE__ */ a3(NoRepos, { installUrl }) : /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3(
            FilterBar,
            {
              q: filter.q,
              condition,
              counts: statusCounts,
              onQuery: (q) => setFilter({ ...filter, q }),
              onCondition: setCondition,
              onClear: narrowed ? clear : null,
              searchRef
            }
          ),
          groups.length === 0 ? /* @__PURE__ */ a3("p", { class: "empty", children: "Nothing matches the current filters." }) : /* @__PURE__ */ a3(Cards, { items, all: allGroups, loading: loadingRepos, now, selectedKey: selected, changed, opened, failedAt, follows, onActivate: toggleRow, onToggle: toggleKey, onTogglePrs: togglePrs })
        ] }) })
      ] }),
      overlay === "new-issue" ? /* @__PURE__ */ a3(
        NewIssueDialog,
        {
          repos: repoNames,
          onPick: (repo) => {
            openUrl(newIssueUrl(repo));
            setOverlay(null);
          },
          onClose: () => setOverlay(null)
        }
      ) : null,
      overlay === "help" ? /* @__PURE__ */ a3(HelpDialog, { onClose: () => setOverlay(null) }) : null,
      overlay === "status" ? /* @__PURE__ */ a3(StatusDialog, { entries, failed: state2.failed, stale, now, installUrl, onClose: () => setOverlay(null) }) : null
    ] });
  }

  // ../../../../home/runner/work/atomaton-hub/atomaton-hub/src/ui/fixtures/demo.ts
  var H2 = 36e5;
  var n2 = (kind, number, title, state2, ageMs, now, extra = {}) => ({
    kind,
    number,
    title,
    state: state2,
    updatedAt: now - ageMs,
    author: "alice",
    agent: null,
    agentLive: false,
    commenters: [],
    children: [],
    ...extra
  });
  function demoSnapshots(now) {
    const snap = (repo, roots) => ({ version: 1, repo, source: "data.json", fetchedAt: now, roots });
    return [
      snap("acme/widgets", [
        n2("issue", 1, "Root epic", "open", 6 * H2, now, { agent: "atomaton", children: [
          n2("issue", 2, "Child waiting for a decision", "needs", 50 * H2, now, { agent: "architect", children: [n2("pr", 20, "Fix for 2", "needs", 50 * H2, now, { agent: "engineer" })] }),
          n2("issue", 3, "Child running", "running", 4 * 6e4, now, { agent: "engineer", agentLive: true }),
          n2("issue", 4, "Running but idle", "running", 3 * H2, now, { agent: "engineer" }),
          n2("issue", 5, "Finished piece", "done", 30 * H2, now, { children: [n2("pr", 21, "Merged fix", "done", 30 * H2, now)] })
        ] }),
        n2("issue", 40, "Old open question", "open", 5 * 24 * H2, now, { author: "bob" })
      ]),
      snap("acme/api-gateway-service", [
        n2("issue", 9, "Threshold design: what is stale?", "needs", 5 * H2, now, { agent: "atomaton", author: "carol" }),
        n2("issue", 12, "README refresh", "running", 20 * 6e4, now, { agent: "engineer", agentLive: true })
      ]),
      snap("acme/legacy", [n2("issue", 7, "Old migration", "done", 40 * 24 * H2, now)])
    ];
  }

  // harness.tsx
  var NOW = Date.now();
  var snaps = demoSnapshots(NOW);
  var long = snaps[0].roots[0];
  long.title = "Root epic with a rather long title that has to wrap on a narrow phone screen without being cut off anywhere";
  var repos = Object.fromEntries(snaps.map((s3) => [s3.repo, { snapshot: s3, lastSuccessAt: NOW, checkedAt: NOW, contentHash: null, lastError: null }]));
  var state = { partial: false, user: null, lastError: null, progress: { done: 3, total: 7 }, refreshing: location.search.includes("cache"), fromCache: location.search.includes("cache"), lastSyncAt: NOW - 42e3, staleAfterMs: 54e5, failed: [], changed: ["acme/widgets#2"], repos };
  J(/* @__PURE__ */ a3(App, { source: { subscribe: () => () => {
  }, getState: () => state, refreshNow: () => {
  } }, auth: { subscribe: (l3) => (l3("signed-in"), () => {
  }), login() {
  }, logout() {
  } } }), document.getElementById("app"));
})();
