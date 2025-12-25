"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect,
  useMemo = _React.useMemo;
function api(_x) {
  return _api.apply(this, arguments);
}
function _api() {
  _api = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(path) {
    var _ref24,
      _ref24$method,
      method,
      body,
      token,
      res,
      text,
      data,
      _args16 = arguments;
    return _regenerator().w(function (_context16) {
      while (1) switch (_context16.n) {
        case 0:
          _ref24 = _args16.length > 1 && _args16[1] !== undefined ? _args16[1] : {}, _ref24$method = _ref24.method, method = _ref24$method === void 0 ? 'GET' : _ref24$method, body = _ref24.body, token = _ref24.token;
          _context16.n = 1;
          return fetch(path, {
            method: method,
            headers: _objectSpread({
              'Content-Type': 'application/json'
            }, token ? {
              Authorization: "Bearer ".concat(token)
            } : {}),
            body: body ? JSON.stringify(body) : undefined
          });
        case 1:
          res = _context16.v;
          _context16.n = 2;
          return res.text();
        case 2:
          text = _context16.v;
          data = {};
          try {
            data = text ? JSON.parse(text) : {};
          } catch (e) {/* ignore */}
          if (res.ok) {
            _context16.n = 3;
            break;
          }
          throw new Error(data.message || "\u041E\u0448\u0438\u0431\u043A\u0430 (".concat(res.status, ")"));
        case 3:
          return _context16.a(2, data);
      }
    }, _callee16);
  }));
  return _api.apply(this, arguments);
}
function Toast(_ref) {
  var toast = _ref.toast,
    onClose = _ref.onClose;
  if (!toast) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "toast"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      marginBottom: 4
    }
  }, toast.title), /*#__PURE__*/React.createElement("div", null, toast.message), /*#__PURE__*/React.createElement("button", {
    className: "secondary",
    style: {
      marginTop: 8
    },
    onClick: onClose
  }, "OK"));
}
function Skeleton(_ref2) {
  var _ref2$lines = _ref2.lines,
    lines = _ref2$lines === void 0 ? 3 : _ref2$lines;
  return /*#__PURE__*/React.createElement("div", null, Array.from({
    length: lines
  }).map(function (_, idx) {
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      className: "skeleton"
    });
  }));
}
function AuthPanel(_ref3) {
  var token = _ref3.token,
    setToken = _ref3.setToken,
    setUser = _ref3.setUser,
    setToast = _ref3.setToast;
  var _useState = useState('login'),
    _useState2 = _slicedToArray(_useState, 2),
    mode = _useState2[0],
    setMode = _useState2[1];
  var _useState3 = useState({
      username: '',
      email: '',
      phone: '',
      password: ''
    }),
    _useState4 = _slicedToArray(_useState3, 2),
    form = _useState4[0],
    setForm = _useState4[1];
  var _useState5 = useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    loading = _useState6[0],
    setLoading = _useState6[1];
  var submit = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var payload, res, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            if (!(!form.username || !form.password || mode === 'register' && !form.email)) {
              _context.n = 1;
              break;
            }
            setToast({
              title: 'Ошибка',
              message: 'Заполните обязательные поля'
            });
            return _context.a(2);
          case 1:
            setLoading(true);
            _context.p = 2;
            payload = mode === 'login' ? {
              username: form.username,
              password: form.password
            } : form;
            _context.n = 3;
            return api("/api/auth/".concat(mode), {
              method: 'POST',
              body: payload
            });
          case 3:
            res = _context.v;
            setToken(res.token);
            setUser(res.user);
            localStorage.setItem('token', res.token);
            setToast({
              title: 'Успех',
              message: mode === 'login' ? 'Вход выполнен' : 'Регистрация выполнена'
            });
            _context.n = 5;
            break;
          case 4:
            _context.p = 4;
            _t = _context.v;
            setToast({
              title: 'Ошибка авторизации',
              message: _t.message
            });
          case 5:
            _context.p = 5;
            setLoading(false);
            return _context.f(5);
          case 6:
            return _context.a(2);
        }
      }, _callee, null, [[2, 4, 5, 6]]);
    }));
    return function submit() {
      return _ref4.apply(this, arguments);
    };
  }();
  if (token) {
    return /*#__PURE__*/React.createElement("div", {
      className: "card"
    }, /*#__PURE__*/React.createElement("h3", null, "\u0412\u044B \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u043E\u0432\u0430\u043D\u044B"), /*#__PURE__*/React.createElement("p", null, "\u0422\u043E\u043A\u0435\u043D \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D. \u0414\u043E\u0441\u0442\u0443\u043F \u043A \u0437\u0430\u043A\u0430\u0437\u0430\u043C, \u0431\u0440\u043E\u043D\u044F\u043C \u0438 \u0430\u0434\u043C\u0438\u043D\u043A\u0435 \u043E\u0442\u043A\u0440\u044B\u0442."), /*#__PURE__*/React.createElement("button", {
      className: "secondary",
      onClick: function onClick() {
        setToken('');
        setUser(null);
        localStorage.removeItem('token');
      }
    }, "\u0412\u044B\u0439\u0442\u0438"));
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex"
  }, /*#__PURE__*/React.createElement("button", {
    className: mode === 'login' ? '' : 'secondary',
    onClick: function onClick() {
      return setMode('login');
    }
  }, "\u0412\u0445\u043E\u0434"), /*#__PURE__*/React.createElement("button", {
    className: mode === 'register' ? '' : 'secondary',
    onClick: function onClick() {
      return setMode('register');
    }
  }, "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F")), mode === 'register' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("input", {
    placeholder: "Email",
    value: form.email,
    onChange: function onChange(e) {
      return setForm(_objectSpread(_objectSpread({}, form), {}, {
        email: e.target.value
      }));
    }
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
    value: form.phone,
    onChange: function onChange(e) {
      return setForm(_objectSpread(_objectSpread({}, form), {}, {
        phone: e.target.value
      }));
    }
  })), /*#__PURE__*/React.createElement("input", {
    placeholder: "\u041B\u043E\u0433\u0438\u043D",
    value: form.username,
    onChange: function onChange(e) {
      return setForm(_objectSpread(_objectSpread({}, form), {}, {
        username: e.target.value
      }));
    }
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "\u041F\u0430\u0440\u043E\u043B\u044C",
    type: "password",
    value: form.password,
    onChange: function onChange(e) {
      return setForm(_objectSpread(_objectSpread({}, form), {}, {
        password: e.target.value
      }));
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: submit,
    disabled: loading
  }, loading ? '...' : mode === 'login' ? 'Войти' : 'Создать аккаунт'));
}
function MenuSection(_ref5) {
  var token = _ref5.token,
    cart = _ref5.cart,
    setCart = _ref5.setCart,
    setToast = _ref5.setToast;
  var _useState7 = useState([]),
    _useState8 = _slicedToArray(_useState7, 2),
    menu = _useState8[0],
    setMenu = _useState8[1];
  var _useState9 = useState(true),
    _useState0 = _slicedToArray(_useState9, 2),
    loading = _useState0[0],
    setLoading = _useState0[1];
  var load = /*#__PURE__*/function () {
    var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var items, _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            setLoading(true);
            _context2.p = 1;
            _context2.n = 2;
            return api('/api/menu');
          case 2:
            items = _context2.v;
            setMenu(items);
            _context2.n = 4;
            break;
          case 3:
            _context2.p = 3;
            _t2 = _context2.v;
            setToast({
              title: 'Ошибка меню',
              message: _t2.message
            });
          case 4:
            _context2.p = 4;
            setLoading(false);
            return _context2.f(4);
          case 5:
            return _context2.a(2);
        }
      }, _callee2, null, [[1, 3, 4, 5]]);
    }));
    return function load() {
      return _ref6.apply(this, arguments);
    };
  }();
  useEffect(function () {
    load();
  }, []);
  var addToCart = function addToCart(item) {
    var found = cart.find(function (c) {
      return c.id === item.id;
    });
    if (found) {
      setCart(cart.map(function (c) {
        return c.id === item.id ? _objectSpread(_objectSpread({}, c), {}, {
          qty: c.qty + 1
        }) : c;
      }));
    } else {
      setCart([].concat(_toConsumableArray(cart), [{
        id: item.id,
        name: item.name,
        price: Number(item.price),
        qty: 1
      }]));
    }
  };
  return /*#__PURE__*/React.createElement("section", {
    id: "menu",
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-title"
  }, /*#__PURE__*/React.createElement("h3", null, "\u041C\u0435\u043D\u044E"), /*#__PURE__*/React.createElement("button", {
    className: "secondary",
    onClick: load
  }, "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C")), loading && /*#__PURE__*/React.createElement(Skeleton, {
    lines: 4
  }), !loading && /*#__PURE__*/React.createElement("div", {
    className: "grid"
  }, menu.map(function (m) {
    return /*#__PURE__*/React.createElement("div", {
      key: m.id,
      className: "card"
    }, /*#__PURE__*/React.createElement("h4", null, m.name), /*#__PURE__*/React.createElement("div", {
      className: "badge"
    }, m.category || 'Общее'), /*#__PURE__*/React.createElement("p", null, m.description), /*#__PURE__*/React.createElement("p", null, /*#__PURE__*/React.createElement("strong", null, m.price, " \u20BD")), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        return addToCart(m);
      }
    }, "\u0412 \u043A\u043E\u0440\u0437\u0438\u043D\u0443"));
  })));
}
function CartSection(_ref7) {
  var token = _ref7.token,
    cart = _ref7.cart,
    setCart = _ref7.setCart,
    setToast = _ref7.setToast;
  var _useState1 = useState(''),
    _useState10 = _slicedToArray(_useState1, 2),
    address = _useState10[0],
    setAddress = _useState10[1];
  var _useState11 = useState(''),
    _useState12 = _slicedToArray(_useState11, 2),
    contact = _useState12[0],
    setContact = _useState12[1];
  var total = useMemo(function () {
    return cart.reduce(function (sum, i) {
      return sum + i.qty * i.price;
    }, 0);
  }, [cart]);
  var checkout = /*#__PURE__*/function () {
    var _ref8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var payload, order, _t3;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.p = _context3.n) {
          case 0:
            if (token) {
              _context3.n = 1;
              break;
            }
            setToast({
              title: 'Нужен вход',
              message: 'Авторизуйтесь для оформления заказа'
            });
            return _context3.a(2);
          case 1:
            if (!(!address || !contact || cart.length === 0)) {
              _context3.n = 2;
              break;
            }
            setToast({
              title: 'Данные',
              message: 'Добавьте позиции, адрес и телефон'
            });
            return _context3.a(2);
          case 2:
            _context3.p = 2;
            payload = {
              address: address,
              contact_number: contact,
              items: cart.map(function (c) {
                return {
                  menuItemId: c.id,
                  quantity: c.qty
                };
              })
            };
            _context3.n = 3;
            return api('/api/orders', {
              method: 'POST',
              body: payload,
              token: token
            });
          case 3:
            order = _context3.v;
            setToast({
              title: 'Заказ создан',
              message: "\u2116".concat(order.id, ", \u0441\u0443\u043C\u043C\u0430 ").concat(order.total, " \u20BD (\u043E\u043F\u043B\u0430\u0442\u0430 \u0441\u0438\u043C\u0443\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0430)")
            });
            setCart([]);
            _context3.n = 5;
            break;
          case 4:
            _context3.p = 4;
            _t3 = _context3.v;
            setToast({
              title: 'Ошибка заказа',
              message: _t3.message
            });
          case 5:
            return _context3.a(2);
        }
      }, _callee3, null, [[2, 4]]);
    }));
    return function checkout() {
      return _ref8.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/React.createElement("section", {
    id: "cart",
    className: "card"
  }, /*#__PURE__*/React.createElement("h3", null, "\u041A\u043E\u0440\u0437\u0438\u043D\u0430"), cart.length === 0 ? /*#__PURE__*/React.createElement("p", null, "\u041F\u0443\u0441\u0442\u043E") : /*#__PURE__*/React.createElement(React.Fragment, null, cart.map(function (c) {
    return /*#__PURE__*/React.createElement("div", {
      key: c.id,
      className: "flex"
    }, /*#__PURE__*/React.createElement("span", null, c.name), /*#__PURE__*/React.createElement("span", {
      className: "badge"
    }, c.price, " \u20BD x ", c.qty), /*#__PURE__*/React.createElement("button", {
      className: "secondary",
      onClick: function onClick() {
        return setCart(cart.filter(function (x) {
          return x.id !== c.id;
        }));
      }
    }, "\u0423\u0434\u0430\u043B\u0438\u0442\u044C"));
  }), /*#__PURE__*/React.createElement("p", null, /*#__PURE__*/React.createElement("strong", null, "\u0418\u0442\u043E\u0433\u043E: ", total.toFixed(2), " \u20BD"))), /*#__PURE__*/React.createElement("input", {
    placeholder: "\u0410\u0434\u0440\u0435\u0441 \u0434\u043E\u0441\u0442\u0430\u0432\u043A\u0438",
    value: address,
    onChange: function onChange(e) {
      return setAddress(e.target.value);
    }
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
    value: contact,
    onChange: function onChange(e) {
      return setContact(e.target.value);
    }
  }), /*#__PURE__*/React.createElement("button", {
    disabled: cart.length === 0,
    onClick: checkout
  }, "\u041E\u0444\u043E\u0440\u043C\u0438\u0442\u044C \u0438 \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C (\u0434\u0435\u043C\u043E)"));
}
function OrdersSection(_ref9) {
  var token = _ref9.token,
    setToast = _ref9.setToast;
  var _useState13 = useState([]),
    _useState14 = _slicedToArray(_useState13, 2),
    orders = _useState14[0],
    setOrders = _useState14[1];
  var _useState15 = useState(false),
    _useState16 = _slicedToArray(_useState15, 2),
    loading = _useState16[0],
    setLoading = _useState16[1];
  var load = /*#__PURE__*/function () {
    var _ref0 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
      var res, _t4;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.p = _context4.n) {
          case 0:
            if (token) {
              _context4.n = 1;
              break;
            }
            return _context4.a(2);
          case 1:
            setLoading(true);
            _context4.p = 2;
            _context4.n = 3;
            return api('/api/orders', {
              token: token
            });
          case 3:
            res = _context4.v;
            setOrders(res);
            _context4.n = 5;
            break;
          case 4:
            _context4.p = 4;
            _t4 = _context4.v;
            setToast({
              title: 'Ошибка заказов',
              message: _t4.message
            });
          case 5:
            _context4.p = 5;
            setLoading(false);
            return _context4.f(5);
          case 6:
            return _context4.a(2);
        }
      }, _callee4, null, [[2, 4, 5, 6]]);
    }));
    return function load() {
      return _ref0.apply(this, arguments);
    };
  }();
  useEffect(function () {
    load();
  }, [token]);
  if (!token) return /*#__PURE__*/React.createElement("section", {
    id: "orders",
    className: "card"
  }, /*#__PURE__*/React.createElement("p", null, "\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0443\u0439\u0442\u0435\u0441\u044C, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0437\u0430\u043A\u0430\u0437\u044B."));
  return /*#__PURE__*/React.createElement("section", {
    id: "orders",
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-title"
  }, /*#__PURE__*/React.createElement("h3", null, "\u041C\u043E\u0438 \u0437\u0430\u043A\u0430\u0437\u044B"), /*#__PURE__*/React.createElement("button", {
    className: "secondary",
    onClick: load
  }, "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C")), loading && /*#__PURE__*/React.createElement(Skeleton, {
    lines: 3
  }), orders.map(function (o) {
    return /*#__PURE__*/React.createElement("div", {
      key: o.id,
      className: "card"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex"
    }, /*#__PURE__*/React.createElement("strong", null, "#", o.id), /*#__PURE__*/React.createElement("span", {
      className: "badge"
    }, o.status), /*#__PURE__*/React.createElement("span", {
      className: "badge"
    }, "\u041E\u043F\u043B\u0430\u0442\u0430: ", o.payment_status), /*#__PURE__*/React.createElement("span", null, "\u0421\u0443\u043C\u043C\u0430: ", o.total, " \u20BD")), /*#__PURE__*/React.createElement("div", null, "\u0410\u0434\u0440\u0435\u0441: ", o.address), /*#__PURE__*/React.createElement("div", null, "\u0422\u0435\u043B\u0435\u0444\u043E\u043D: ", o.contact_number), /*#__PURE__*/React.createElement("div", null, "\u041F\u043E\u0437\u0438\u0446\u0438\u0438:", /*#__PURE__*/React.createElement("ul", null, (o.items || []).map(function (i) {
      var nm = i.menuItem ? i.menuItem.name : 'позиция';
      return /*#__PURE__*/React.createElement("li", {
        key: i.id
      }, nm, " \u2014 ", i.quantity, " x ", i.price, " \u20BD");
    }))));
  }), orders.length === 0 && !loading && /*#__PURE__*/React.createElement("p", null, "\u0417\u0430\u043A\u0430\u0437\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442"));
}
function TableBookings(_ref1) {
  var token = _ref1.token,
    user = _ref1.user,
    setToast = _ref1.setToast;
  var _useState17 = useState([]),
    _useState18 = _slicedToArray(_useState17, 2),
    list = _useState18[0],
    setList = _useState18[1];
  var _useState19 = useState([]),
    _useState20 = _slicedToArray(_useState19, 2),
    tables = _useState20[0],
    setTables = _useState20[1];
  var _useState21 = useState([]),
    _useState22 = _slicedToArray(_useState21, 2),
    available = _useState22[0],
    setAvailable = _useState22[1];
  var _useState23 = useState(false),
    _useState24 = _slicedToArray(_useState23, 2),
    loading = _useState24[0],
    setLoading = _useState24[1];
  var _useState25 = useState({
      table_size: 2,
      booking_time: '',
      phone: '',
      comment: '',
      table_id: ''
    }),
    _useState26 = _slicedToArray(_useState25, 2),
    form = _useState26[0],
    setForm = _useState26[1];
  var _useState27 = useState(function () {
      return new Date(Date.now() + 30 * 60 * 1000).toISOString().slice(0, 16);
    }),
    _useState28 = _slicedToArray(_useState27, 1),
    minTime = _useState28[0]; // +30 минут

  var loadBookings = /*#__PURE__*/function () {
    var _ref10 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
      var res, _t5;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.p = _context5.n) {
          case 0:
            if (token) {
              _context5.n = 1;
              break;
            }
            return _context5.a(2);
          case 1:
            setLoading(true);
            _context5.p = 2;
            _context5.n = 3;
            return api('/api/bookings/tables', {
              token: token
            });
          case 3:
            res = _context5.v;
            setList(res);
            _context5.n = 5;
            break;
          case 4:
            _context5.p = 4;
            _t5 = _context5.v;
            setToast({
              title: 'Ошибка броней',
              message: _t5.message
            });
          case 5:
            _context5.p = 5;
            setLoading(false);
            return _context5.f(5);
          case 6:
            return _context5.a(2);
        }
      }, _callee5, null, [[2, 4, 5, 6]]);
    }));
    return function loadBookings() {
      return _ref10.apply(this, arguments);
    };
  }();
  var loadTables = /*#__PURE__*/function () {
    var _ref11 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
      var res, _t6;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.p = _context6.n) {
          case 0:
            _context6.p = 0;
            _context6.n = 1;
            return api('/api/tables');
          case 1:
            res = _context6.v;
            setTables(res);
            _context6.n = 3;
            break;
          case 2:
            _context6.p = 2;
            _t6 = _context6.v;
            setToast({
              title: 'Ошибка столов',
              message: _t6.message
            });
          case 3:
            return _context6.a(2);
        }
      }, _callee6, null, [[0, 2]]);
    }));
    return function loadTables() {
      return _ref11.apply(this, arguments);
    };
  }();
  useEffect(function () {
    loadTables();
    if (token) loadBookings();
  }, [token]);
  var checkAvailability = /*#__PURE__*/function () {
    var _ref12 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
      var res, _t7;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.p = _context7.n) {
          case 0:
            setAvailable([]);
            if (form.booking_time) {
              _context7.n = 1;
              break;
            }
            return _context7.a(2);
          case 1:
            _context7.p = 1;
            _context7.n = 2;
            return api("/api/tables/availability?when=".concat(encodeURIComponent(form.booking_time), "&partySize=").concat(form.table_size));
          case 2:
            res = _context7.v;
            setAvailable(res);
            _context7.n = 4;
            break;
          case 3:
            _context7.p = 3;
            _t7 = _context7.v;
            setToast({
              title: 'Ошибка доступности',
              message: _t7.message
            });
          case 4:
            return _context7.a(2);
        }
      }, _callee7, null, [[1, 3]]);
    }));
    return function checkAvailability() {
      return _ref12.apply(this, arguments);
    };
  }();
  useEffect(function () {
    if (form.booking_time) checkAvailability();
  }, [form.booking_time, form.table_size]);
  var submit = /*#__PURE__*/function () {
    var _ref13 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
      var _t8;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.p = _context8.n) {
          case 0:
            if (token) {
              _context8.n = 1;
              break;
            }
            setToast({
              title: 'Нужен вход',
              message: 'Авторизуйтесь'
            });
            return _context8.a(2);
          case 1:
            if (!(!form.booking_time || !form.phone)) {
              _context8.n = 2;
              break;
            }
            setToast({
              title: 'Данные',
              message: 'Время и телефон обязательны'
            });
            return _context8.a(2);
          case 2:
            _context8.p = 2;
            _context8.n = 3;
            return api('/api/bookings/tables', {
              method: 'POST',
              body: _objectSpread(_objectSpread({}, form), {}, {
                table_id: form.table_id || null
              }),
              token: token
            });
          case 3:
            setToast({
              title: 'Бронь создана',
              message: 'Стол забронирован'
            });
            setForm(_objectSpread(_objectSpread({}, form), {}, {
              comment: ''
            }));
            loadBookings();
            _context8.n = 5;
            break;
          case 4:
            _context8.p = 4;
            _t8 = _context8.v;
            setToast({
              title: 'Ошибка брони',
              message: _t8.message
            });
          case 5:
            return _context8.a(2);
        }
      }, _callee8, null, [[2, 4]]);
    }));
    return function submit() {
      return _ref13.apply(this, arguments);
    };
  }();
  var cancel = /*#__PURE__*/function () {
    var _ref14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(id) {
      var _t9;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.p = _context9.n) {
          case 0:
            _context9.p = 0;
            _context9.n = 1;
            return api("/api/bookings/tables/".concat(id, "/cancel"), {
              method: 'PATCH',
              token: token
            });
          case 1:
            loadBookings();
            _context9.n = 3;
            break;
          case 2:
            _context9.p = 2;
            _t9 = _context9.v;
            setToast({
              title: 'Ошибка отмены',
              message: _t9.message
            });
          case 3:
            return _context9.a(2);
        }
      }, _callee9, null, [[0, 2]]);
    }));
    return function cancel(_x2) {
      return _ref14.apply(this, arguments);
    };
  }();
  var isStaff = user && (user.role === 'admin' || user.role === 'manager' || user.role === 'chef');
  return /*#__PURE__*/React.createElement("section", {
    id: "bookings",
    className: "card"
  }, /*#__PURE__*/React.createElement("h3", null, "\u0411\u0440\u043E\u043D\u044C \u0441\u0442\u043E\u043B\u043E\u0432"), /*#__PURE__*/React.createElement("div", {
    className: "grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("label", null, "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0433\u043E\u0441\u0442\u0435\u0439"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    min: "1",
    max: "12",
    placeholder: "\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0433\u043E\u0441\u0442\u0435\u0439",
    value: form.table_size,
    onChange: function onChange(e) {
      return setForm(_objectSpread(_objectSpread({}, form), {}, {
        table_size: Number(e.target.value)
      }));
    }
  }), /*#__PURE__*/React.createElement("label", null, "\u0414\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F (\u043C\u0438\u043D\u0438\u043C\u0443\u043C \u0447\u0435\u0440\u0435\u0437 30 \u043C\u0438\u043D\u0443\u0442)"), /*#__PURE__*/React.createElement("input", {
    type: "datetime-local",
    min: minTime,
    value: form.booking_time,
    onChange: function onChange(e) {
      return setForm(_objectSpread(_objectSpread({}, form), {}, {
        booking_time: e.target.value
      }));
    }
  }), /*#__PURE__*/React.createElement("label", null, "\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u0434\u043B\u044F \u0441\u0432\u044F\u0437\u0438"), /*#__PURE__*/React.createElement("input", {
    placeholder: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
    value: form.phone,
    onChange: function onChange(e) {
      return setForm(_objectSpread(_objectSpread({}, form), {}, {
        phone: e.target.value
      }));
    }
  }), /*#__PURE__*/React.createElement("textarea", {
    placeholder: "\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439",
    value: form.comment,
    onChange: function onChange(e) {
      return setForm(_objectSpread(_objectSpread({}, form), {}, {
        comment: e.target.value
      }));
    }
  }), /*#__PURE__*/React.createElement("select", {
    value: form.table_id,
    onChange: function onChange(e) {
      return setForm(_objectSpread(_objectSpread({}, form), {}, {
        table_id: e.target.value
      }));
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "\u0421\u0442\u043E\u043B \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D"), available.map(function (t) {
    return /*#__PURE__*/React.createElement("option", {
      key: t.id,
      value: t.id
    }, t.name, " \u2014 ", t.capacity, " \u043C\u0435\u0441\u0442 ", t.location ? "(".concat(t.location, ")") : '');
  })), /*#__PURE__*/React.createElement("button", {
    onClick: submit
  }, "\u0417\u0430\u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", null, "\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0435 \u0441\u0442\u043E\u043B\u044B"), /*#__PURE__*/React.createElement("div", {
    className: "grid"
  }, available.map(function (t) {
    return /*#__PURE__*/React.createElement("div", {
      key: t.id,
      className: "card"
    }, /*#__PURE__*/React.createElement("strong", null, t.name), /*#__PURE__*/React.createElement("div", null, "\u041C\u0435\u0441\u0442: ", t.capacity), /*#__PURE__*/React.createElement("div", null, t.location), /*#__PURE__*/React.createElement("button", {
      className: "secondary",
      onClick: function onClick() {
        return setForm(_objectSpread(_objectSpread({}, form), {}, {
          table_id: t.id
        }));
      }
    }, "\u0412\u044B\u0431\u0440\u0430\u0442\u044C"));
  }), available.length === 0 && /*#__PURE__*/React.createElement("p", null, "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0430\u0442\u0443/\u0432\u0440\u0435\u043C\u044F \u0438 \u0447\u0438\u0441\u043B\u043E \u0433\u043E\u0441\u0442\u0435\u0439, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0435 \u0441\u0442\u043E\u043B\u044B"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", null, "\u041C\u043E\u0438/\u0432\u0441\u0435 \u0431\u0440\u043E\u043D\u0438"), loading && /*#__PURE__*/React.createElement(Skeleton, {
    lines: 3
  }), list.map(function (b) {
    return /*#__PURE__*/React.createElement("div", {
      key: b.id,
      className: "card"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex"
    }, /*#__PURE__*/React.createElement("strong", null, "\u0421\u0442\u043E\u043B: ", b.table ? b.table.name : 'не выбран'), /*#__PURE__*/React.createElement("span", {
      className: "badge"
    }, b.status), /*#__PURE__*/React.createElement("span", {
      className: "badge"
    }, "\u041D\u0430 ", b.table_size)), /*#__PURE__*/React.createElement("div", null, new Date(b.booking_time).toLocaleString()), /*#__PURE__*/React.createElement("div", null, "\u0422\u0435\u043B\u0435\u0444\u043E\u043D: ", b.phone), /*#__PURE__*/React.createElement("div", null, b.comment), /*#__PURE__*/React.createElement("button", {
      className: "secondary",
      onClick: function onClick() {
        return cancel(b.id);
      }
    }, "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C"));
  }), list.length === 0 && !loading && /*#__PURE__*/React.createElement("p", null, "\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0431\u0440\u043E\u043D\u0435\u0439")), isStaff && /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("h4", null, "\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A \u0441\u0442\u043E\u043B\u043E\u0432"), tables.map(function (t) {
    return /*#__PURE__*/React.createElement("div", {
      key: t.id,
      className: "card"
    }, /*#__PURE__*/React.createElement("strong", null, t.name), " \u2014 ", t.capacity, " \u043C\u0435\u0441\u0442", /*#__PURE__*/React.createElement("div", null, t.location), /*#__PURE__*/React.createElement("div", {
      className: "badge"
    }, t.status));
  }), tables.length === 0 && /*#__PURE__*/React.createElement("p", null, "\u0421\u0442\u043E\u043B\u044B \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u0432\u0435\u0434\u0435\u043D\u044B"))));
}
function AdminPanel(_ref15) {
  var token = _ref15.token,
    user = _ref15.user,
    setToast = _ref15.setToast;
  var isAdmin = token && user && (user.role === 'admin' || user.role === 'manager' || user.role === 'chef');
  var _useState29 = useState({
      name: '',
      price: '',
      category: '',
      description: ''
    }),
    _useState30 = _slicedToArray(_useState29, 2),
    menuForm = _useState30[0],
    setMenuForm = _useState30[1];
  var _useState31 = useState({
      name: '',
      capacity: 2,
      location: ''
    }),
    _useState32 = _slicedToArray(_useState31, 2),
    tableForm = _useState32[0],
    setTableForm = _useState32[1];
  var _useState33 = useState([]),
    _useState34 = _slicedToArray(_useState33, 2),
    menuList = _useState34[0],
    setMenuList = _useState34[1];
  var _useState35 = useState([]),
    _useState36 = _slicedToArray(_useState35, 2),
    tableList = _useState36[0],
    setTableList = _useState36[1];
  var load = /*#__PURE__*/function () {
    var _ref16 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
      var _yield$Promise$all, _yield$Promise$all2, menu, tables, _t0;
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.p = _context0.n) {
          case 0:
            if (isAdmin) {
              _context0.n = 1;
              break;
            }
            return _context0.a(2);
          case 1:
            _context0.p = 1;
            _context0.n = 2;
            return Promise.all([api('/api/menu'), api('/api/tables')]);
          case 2:
            _yield$Promise$all = _context0.v;
            _yield$Promise$all2 = _slicedToArray(_yield$Promise$all, 2);
            menu = _yield$Promise$all2[0];
            tables = _yield$Promise$all2[1];
            setMenuList(menu);
            setTableList(tables);
            _context0.n = 4;
            break;
          case 3:
            _context0.p = 3;
            _t0 = _context0.v;
            setToast({
              title: 'Ошибка админки',
              message: _t0.message
            });
          case 4:
            return _context0.a(2);
        }
      }, _callee0, null, [[1, 3]]);
    }));
    return function load() {
      return _ref16.apply(this, arguments);
    };
  }();
  useEffect(function () {
    load();
  }, [token]);
  if (!isAdmin) return null;
  var createMenu = /*#__PURE__*/function () {
    var _ref17 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
      var _t1;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.p = _context1.n) {
          case 0:
            _context1.p = 0;
            _context1.n = 1;
            return api('/api/menu', {
              method: 'POST',
              body: menuForm,
              token: token
            });
          case 1:
            setMenuForm({
              name: '',
              price: '',
              category: '',
              description: ''
            });
            setToast({
              title: 'Готово',
              message: 'Блюдо создано'
            });
            load();
            _context1.n = 3;
            break;
          case 2:
            _context1.p = 2;
            _t1 = _context1.v;
            setToast({
              title: 'Ошибка блюда',
              message: _t1.message
            });
          case 3:
            return _context1.a(2);
        }
      }, _callee1, null, [[0, 2]]);
    }));
    return function createMenu() {
      return _ref17.apply(this, arguments);
    };
  }();
  var createTable = /*#__PURE__*/function () {
    var _ref18 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
      var _t10;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.p = _context10.n) {
          case 0:
            _context10.p = 0;
            _context10.n = 1;
            return api('/api/tables', {
              method: 'POST',
              body: tableForm,
              token: token
            });
          case 1:
            setTableForm({
              name: '',
              capacity: 2,
              location: ''
            });
            setToast({
              title: 'Готово',
              message: 'Стол добавлен'
            });
            load();
            _context10.n = 3;
            break;
          case 2:
            _context10.p = 2;
            _t10 = _context10.v;
            setToast({
              title: 'Ошибка стола',
              message: _t10.message
            });
          case 3:
            return _context10.a(2);
        }
      }, _callee10, null, [[0, 2]]);
    }));
    return function createTable() {
      return _ref18.apply(this, arguments);
    };
  }();
  var removeMenu = /*#__PURE__*/function () {
    var _ref19 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(id) {
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.n) {
          case 0:
            _context11.n = 1;
            return api("/api/menu/".concat(id), {
              method: 'DELETE',
              token: token
            });
          case 1:
            load();
          case 2:
            return _context11.a(2);
        }
      }, _callee11);
    }));
    return function removeMenu(_x3) {
      return _ref19.apply(this, arguments);
    };
  }();
  var removeTable = /*#__PURE__*/function () {
    var _ref20 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(id) {
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.n) {
          case 0:
            _context12.n = 1;
            return api("/api/tables/".concat(id), {
              method: 'DELETE',
              token: token
            });
          case 1:
            load();
          case 2:
            return _context12.a(2);
        }
      }, _callee12);
    }));
    return function removeTable(_x4) {
      return _ref20.apply(this, arguments);
    };
  }();
  var toggleMenuAvailable = /*#__PURE__*/function () {
    var _ref21 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(item) {
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.n) {
          case 0:
            _context13.n = 1;
            return api("/api/menu/".concat(item.id), {
              method: 'PUT',
              body: {
                available: !item.available
              },
              token: token
            });
          case 1:
            load();
          case 2:
            return _context13.a(2);
        }
      }, _callee13);
    }));
    return function toggleMenuAvailable(_x5) {
      return _ref21.apply(this, arguments);
    };
  }();
  var setTableStatus = /*#__PURE__*/function () {
    var _ref22 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(table, status) {
      return _regenerator().w(function (_context14) {
        while (1) switch (_context14.n) {
          case 0:
            _context14.n = 1;
            return api("/api/tables/".concat(table.id), {
              method: 'PUT',
              body: {
                status: status
              },
              token: token
            });
          case 1:
            load();
          case 2:
            return _context14.a(2);
        }
      }, _callee14);
    }));
    return function setTableStatus(_x6, _x7) {
      return _ref22.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/React.createElement("section", {
    id: "admin",
    className: "card"
  }, /*#__PURE__*/React.createElement("h3", null, "\u0410\u0434\u043C\u0438\u043D\u043A\u0430"), /*#__PURE__*/React.createElement("div", {
    className: "grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("h4", null, "\u0411\u043B\u044E\u0434\u043E"), /*#__PURE__*/React.createElement("input", {
    placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
    value: menuForm.name,
    onChange: function onChange(e) {
      return setMenuForm(_objectSpread(_objectSpread({}, menuForm), {}, {
        name: e.target.value
      }));
    }
  }), /*#__PURE__*/React.createElement("input", {
    type: "number",
    placeholder: "\u0426\u0435\u043D\u0430",
    value: menuForm.price,
    onChange: function onChange(e) {
      return setMenuForm(_objectSpread(_objectSpread({}, menuForm), {}, {
        price: Number(e.target.value)
      }));
    }
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F",
    value: menuForm.category,
    onChange: function onChange(e) {
      return setMenuForm(_objectSpread(_objectSpread({}, menuForm), {}, {
        category: e.target.value
      }));
    }
  }), /*#__PURE__*/React.createElement("textarea", {
    placeholder: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435",
    value: menuForm.description,
    onChange: function onChange(e) {
      return setMenuForm(_objectSpread(_objectSpread({}, menuForm), {}, {
        description: e.target.value
      }));
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: createMenu
  }, "\u0421\u043E\u0437\u0434\u0430\u0442\u044C"), /*#__PURE__*/React.createElement("div", {
    className: "grid"
  }, menuList.map(function (m) {
    return /*#__PURE__*/React.createElement("div", {
      key: m.id,
      className: "card"
    }, /*#__PURE__*/React.createElement("strong", null, m.name), " \u2014 ", m.price, " \u20BD", /*#__PURE__*/React.createElement("div", null, m.category), /*#__PURE__*/React.createElement("div", {
      className: "badge"
    }, m.available ? 'в наличии' : 'нет'), /*#__PURE__*/React.createElement("button", {
      className: "secondary",
      onClick: function onClick() {
        return toggleMenuAvailable(m);
      }
    }, m.available ? 'Выключить' : 'Включить'), /*#__PURE__*/React.createElement("button", {
      className: "secondary",
      onClick: function onClick() {
        return removeMenu(m.id);
      }
    }, "\u0423\u0434\u0430\u043B\u0438\u0442\u044C"));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("h4", null, "\u0421\u0442\u043E\u043B"), /*#__PURE__*/React.createElement("input", {
    placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, A1)",
    value: tableForm.name,
    onChange: function onChange(e) {
      return setTableForm(_objectSpread(_objectSpread({}, tableForm), {}, {
        name: e.target.value
      }));
    }
  }), /*#__PURE__*/React.createElement("input", {
    type: "number",
    placeholder: "\u0412\u043C\u0435\u0441\u0442\u0438\u043C\u043E\u0441\u0442\u044C",
    value: tableForm.capacity,
    onChange: function onChange(e) {
      return setTableForm(_objectSpread(_objectSpread({}, tableForm), {}, {
        capacity: Number(e.target.value)
      }));
    }
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "\u041B\u043E\u043A\u0430\u0446\u0438\u044F",
    value: tableForm.location,
    onChange: function onChange(e) {
      return setTableForm(_objectSpread(_objectSpread({}, tableForm), {}, {
        location: e.target.value
      }));
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: createTable
  }, "\u0421\u043E\u0437\u0434\u0430\u0442\u044C"), /*#__PURE__*/React.createElement("div", {
    className: "grid"
  }, tableList.map(function (t) {
    return /*#__PURE__*/React.createElement("div", {
      key: t.id,
      className: "card"
    }, /*#__PURE__*/React.createElement("strong", null, t.name), " \u2014 ", t.capacity, " \u043C\u0435\u0441\u0442", /*#__PURE__*/React.createElement("div", null, t.location), /*#__PURE__*/React.createElement("div", {
      className: "badge"
    }, t.status), /*#__PURE__*/React.createElement("button", {
      className: "secondary",
      onClick: function onClick() {
        return setTableStatus(t, t.status === 'active' ? 'inactive' : 'active');
      }
    }, t.status === 'active' ? 'Выключить' : 'Включить'), /*#__PURE__*/React.createElement("button", {
      className: "secondary",
      onClick: function onClick() {
        return removeTable(t.id);
      }
    }, "\u0423\u0434\u0430\u043B\u0438\u0442\u044C"));
  })))));
}
function App() {
  var _useState37 = useState(localStorage.getItem('token') || ''),
    _useState38 = _slicedToArray(_useState37, 2),
    token = _useState38[0],
    setToken = _useState38[1];
  var _useState39 = useState(null),
    _useState40 = _slicedToArray(_useState39, 2),
    user = _useState40[0],
    setUser = _useState40[1];
  var _useState41 = useState([]),
    _useState42 = _slicedToArray(_useState41, 2),
    cart = _useState42[0],
    setCart = _useState42[1];
  var _useState43 = useState(null),
    _useState44 = _slicedToArray(_useState43, 2),
    toast = _useState44[0],
    setToast = _useState44[1];
  useEffect(function () {
    var loadMe = /*#__PURE__*/function () {
      var _ref23 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15() {
        var res, _t11;
        return _regenerator().w(function (_context15) {
          while (1) switch (_context15.p = _context15.n) {
            case 0:
              if (token) {
                _context15.n = 1;
                break;
              }
              return _context15.a(2);
            case 1:
              _context15.p = 1;
              _context15.n = 2;
              return api('/api/auth/me', {
                token: token
              });
            case 2:
              res = _context15.v;
              setUser(res.user);
              _context15.n = 4;
              break;
            case 3:
              _context15.p = 3;
              _t11 = _context15.v;
              setToken('');
              localStorage.removeItem('token');
            case 4:
              return _context15.a(2);
          }
        }, _callee15, null, [[1, 3]]);
      }));
      return function loadMe() {
        return _ref23.apply(this, arguments);
      };
    }();
    loadMe();
  }, [token]);
  return /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-title"
  }, /*#__PURE__*/React.createElement("h2", null, "\u0428\u043B\u044F\u043F\u0430 \u041A\u0430\u0431\u0430\u043D\u0430 \u2014 \u043E\u043D\u043B\u0430\u0439\u043D-\u0441\u0435\u0440\u0432\u0438\u0441"), user ? /*#__PURE__*/React.createElement("span", {
    className: "badge"
  }, "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C: ", user.username, " (", user.role, ")") : /*#__PURE__*/React.createElement("span", {
    className: "badge"
  }, "\u0413\u043E\u0441\u0442\u044C")), /*#__PURE__*/React.createElement("div", {
    className: "grid",
    id: "auth"
  }, /*#__PURE__*/React.createElement(AuthPanel, {
    token: token,
    setToken: setToken,
    setUser: setUser,
    setToast: setToast
  }), /*#__PURE__*/React.createElement(CartSection, {
    token: token,
    cart: cart,
    setCart: setCart,
    setToast: setToast
  })), /*#__PURE__*/React.createElement(MenuSection, {
    token: token,
    cart: cart,
    setCart: setCart,
    setToast: setToast
  }), /*#__PURE__*/React.createElement(OrdersSection, {
    token: token,
    setToast: setToast
  }), /*#__PURE__*/React.createElement(TableBookings, {
    token: token,
    user: user,
    setToast: setToast
  }), /*#__PURE__*/React.createElement(AdminPanel, {
    token: token,
    user: user,
    setToast: setToast
  }), /*#__PURE__*/React.createElement(Toast, {
    toast: toast,
    onClose: function onClose() {
      return setToast(null);
    }
  }));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
