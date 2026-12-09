"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; } function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }"use client";


var _chunk4RSJTSP6cjs = require('./chunk-4RSJTSP6.cjs');


var _chunkEM24PUG7cjs = require('./chunk-EM24PUG7.cjs');


var _chunkW5W62HWEcjs = require('./chunk-W5W62HWE.cjs');


var _chunkV2N47AGDcjs = require('./chunk-V2N47AGD.cjs');

// components/navigation/UserMenu.jsx
var _react = require('react'); var _react2 = _interopRequireDefault(_react);
var _jsxruntime = require('react/jsx-runtime');
function UserMenu({ name, detail, src, status, items = [], collapsed = false, viewportPadding = 12, style, ...rest }) {
  const [open, setOpen] = _react2.default.useState(false);
  const [hov, setHov] = _react2.default.useState(-1);
  const ref = _react2.default.useRef(null);
  const triggerRef = _react2.default.useRef(null);
  const menuId = _react2.default.useId();
  const triggerId = _react2.default.useId();
  const { menuRef, requestItemFocus, closeMenu, handleMenuKeyDown } = _chunkEM24PUG7cjs.useMenuKeyboard.call(void 0, {
    open,
    onClose: () => setOpen(false),
    getTrigger: () => triggerRef.current,
    focusOnOpen: false
  });
  _react2.default.useEffect(() => {
    if (!open) return void 0;
    const h = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => {
      document.removeEventListener("mousedown", h);
    };
  }, [open]);
  const toggleMenu = () => {
    if (open) setOpen(false);
    else setOpen(true);
  };
  const handleTriggerKeyDown = (event) => {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      requestItemFocus("first");
      setOpen(true);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      requestItemFocus("last");
      setOpen(true);
    }
  };
  const position = _chunkW5W62HWEcjs.useFloatingPosition.call(void 0, {
    open,
    anchorRef: ref,
    panelRef: menuRef,
    placement: "top",
    viewportPadding
  });
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ref, style: { position: "relative", ...style }, ...rest, children: [
    open && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ref: menuRef, id: menuId, role: "menu", "aria-labelledby": triggerId, "data-placement": position.placement, onKeyDown: handleMenuKeyDown, style: { position: "absolute", top: position.placement === "bottom" ? "calc(100% + 8px)" : "auto", bottom: position.placement === "top" ? "calc(100% + 8px)" : "auto", left: 0, minWidth: collapsed ? 200 : "100%", maxWidth: "calc(100vw - var(--space-8))", maxHeight: _nullishCoalesce(position.maxHeight, () => ( void 0)), overflowY: position.maxHeight != null ? "auto" : void 0, translate: `${position.shiftX}px ${position.shiftY}px`, boxSizing: "border-box", background: "var(--color-semantic-background-elevated-normal)", border: "1px solid var(--color-semantic-line-solid-normal)", borderRadius: "var(--component-menu-radius)", padding: "var(--component-menu-padding-y) var(--component-menu-padding-x)", boxShadow: "var(--shadow-md)", zIndex: 30 }, children: items.map((it, i) => it.divider ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { role: "separator", style: { height: 1, background: "var(--color-semantic-line-solid-normal)", margin: "5px 4px" } }, "d" + i) : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0,
      "button",
      {
        type: "button",
        role: "menuitem",
        tabIndex: -1,
        disabled: it.disabled,
        onClick: () => {
          closeMenu({ restoreFocus: true });
          _optionalChain([it, 'access', _ => _.onClick, 'optionalCall', _2 => _2()]);
        },
        onMouseEnter: () => setHov(i),
        onMouseLeave: () => setHov(-1),
        onFocus: () => setHov(i),
        onBlur: () => setHov((current) => current === i ? -1 : current),
        style: { display: "flex", alignItems: "center", gap: "var(--space-2-5)", width: "100%", padding: "8px 10px", border: "none", borderRadius: "var(--radius-8)", cursor: it.disabled ? "not-allowed" : "pointer", opacity: it.disabled ? 0.45 : 1, textAlign: "left", fontFamily: "var(--font-sans)", fontSize: "var(--label2-size)", fontWeight: "var(--fw-medium)", letterSpacing: 0, background: hov === i && !it.disabled ? "var(--component-menu-item-hover-bg)" : "transparent", color: it.danger ? "var(--color-semantic-status-negative-text)" : "var(--color-semantic-label-normal)", transition: "background var(--dur-fast) var(--ease-out)" },
        children: [
          it.icon != null && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { style: { flexShrink: 0, display: "inline-flex", color: it.danger ? "inherit" : "var(--color-semantic-label-alternative)" }, children: it.icon }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { style: { flex: 1, minWidth: 0 }, children: it.label })
        ]
      },
      i
    )) }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0,
      "button",
      {
        ref: triggerRef,
        id: triggerId,
        type: "button",
        "aria-haspopup": "menu",
        "aria-expanded": open,
        "aria-controls": open ? menuId : void 0,
        title: collapsed && typeof name === "string" ? name : void 0,
        onClick: toggleMenu,
        onKeyDown: handleTriggerKeyDown,
        style: { display: "flex", alignItems: "center", justifyContent: collapsed ? "center" : "flex-start", gap: "var(--space-2-5)", width: collapsed ? 30 : "100%", height: collapsed ? 30 : void 0, alignSelf: collapsed ? "center" : void 0, padding: collapsed ? 0 : "6px 8px", boxSizing: "border-box", border: "none", borderRadius: collapsed ? "var(--radius-pill)" : "var(--radius-lg)", cursor: "pointer", textAlign: "left", fontFamily: "var(--font-sans)", background: open ? "var(--component-user-menu-open-surface, var(--color-semantic-primary-surface-normal))" : "transparent", transition: "background var(--dur-fast) var(--ease-out)" },
        children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunk4RSJTSP6cjs.Avatar, { name: typeof name === "string" ? name : void 0, src, status, size: 30, style: { flexShrink: 0 } }),
          !collapsed && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "var(--space-0-5)" }, children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { style: { fontSize: "var(--label2-size)", fontWeight: "var(--fw-bold)", letterSpacing: 0, color: "var(--component-user-menu-label, var(--color-semantic-label-normal))", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: name }),
            detail != null && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { style: { fontSize: "var(--caption1-size)", color: "var(--component-user-menu-detail, var(--color-semantic-label-alternative))", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: detail })
          ] }),
          !collapsed && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkV2N47AGDcjs.Icon, { name: "chevron-up-small", size: 14, color: "var(--component-user-menu-indicator, var(--color-semantic-label-assistive))", "aria-hidden": "true", style: { flexShrink: 0, transform: open ? "rotate(180deg)" : "none", transition: "transform var(--dur-fast) var(--ease-out)" } })
        ]
      }
    )
  ] });
}



exports.UserMenu = UserMenu;
//# sourceMappingURL=chunk-Y7LISYVI.cjs.map