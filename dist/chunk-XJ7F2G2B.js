"use client";
import {
  VIEWER_OVERLAY_SURFACE
} from "./chunk-OQ6XG6EU.js";
import {
  Toolbar
} from "./chunk-ZENMCU42.js";
import {
  ToggleIcon
} from "./chunk-DYWB3B2C.js";
import {
  IconButton
} from "./chunk-XDK5VF6X.js";

// components/viz/ViewerToolbar.jsx
import React from "react";
import { jsx } from "react/jsx-runtime";
var ViewerToolbarAppearanceContext = React.createContext("minimal");
var TOOLBAR_BUTTON_SIZES = { sm: 28, md: 40 };
var ViewerToolbarSizeContext = React.createContext("sm");
var TOOLBAR_APPEARANCES = {
  surface: {
    gap: 2,
    padding: 2,
    background: "var(--viewer-surface-elevated, var(--color-semantic-background-elevated-normal))",
    border: "1px solid var(--viewer-border, var(--color-semantic-line-normal-normal))",
    borderRadius: "var(--radius-md)",
    boxShadow: "var(--shadow-sm)"
  },
  minimal: {
    gap: 2,
    padding: 0,
    background: "transparent",
    border: "none",
    borderRadius: 0,
    boxShadow: "none"
  },
  // The overlay-surface family module owns this recipe (strong level: the
  // toolbar is chrome the operator reads and clicks, so legibility outranks
  // seeing through it). The old inline copy carried a raw #101b26 fallback the
  // family has since replaced with the static-black token.
  "on-dark": {
    gap: 2,
    padding: 2,
    background: VIEWER_OVERLAY_SURFACE.strong.surface,
    border: VIEWER_OVERLAY_SURFACE.strong.border,
    borderRadius: "var(--radius-md)",
    boxShadow: VIEWER_OVERLAY_SURFACE.strong.shadow,
    backdropFilter: VIEWER_OVERLAY_SURFACE.strong.blur
  }
};
function ViewerToolbar({
  children,
  orientation = "vertical",
  appearance = "minimal",
  size = "sm",
  label = "\uBDF0\uC5B4 \uCEE8\uD2B8\uB864",
  style,
  onKeyDown,
  onFocusCapture,
  ...rootProps
}) {
  const resolvedAppearance = TOOLBAR_APPEARANCES[appearance] ? appearance : "minimal";
  const resolvedSize = TOOLBAR_BUTTON_SIZES[size] ? size : "sm";
  return /* @__PURE__ */ jsx(ViewerToolbarSizeContext.Provider, { value: resolvedSize, children: /* @__PURE__ */ jsx(ViewerToolbarAppearanceContext.Provider, { value: resolvedAppearance, children: /* @__PURE__ */ jsx(
    Toolbar,
    {
      ...rootProps,
      label,
      orientation,
      itemSelector: "[data-lk-viewer-toolbar-item]",
      "data-viewer-toolbar-appearance": resolvedAppearance,
      "data-viewer-toolbar-size": resolvedSize,
      stopNavigationPropagation: true,
      onKeyDown,
      onFocusCapture,
      style: {
        width: "fit-content",
        maxWidth: "100%",
        boxSizing: "border-box",
        ...TOOLBAR_APPEARANCES[resolvedAppearance],
        ...resolvedAppearance === "on-dark" ? { "--viewer-foreground": "var(--color-semantic-static-white)" } : null,
        ...style
      },
      children
    }
  ) }) });
}
function ViewerToolbarButton({
  children,
  kind,
  pressed,
  defaultPressed = false,
  onPressedChange,
  active,
  label,
  style,
  disabled = false,
  type = "button",
  tabIndex,
  className,
  onClick,
  onMouseEnter,
  onMouseLeave,
  ...buttonProps
}) {
  const buttonSize = TOOLBAR_BUTTON_SIZES[React.useContext(ViewerToolbarSizeContext)] ?? TOOLBAR_BUTTON_SIZES.sm;
  const inferredToggle = pressed !== void 0 || active !== void 0;
  const resolvedKind = kind ?? (inferredToggle ? "toggle" : "command");
  const commonProps = {
    ...buttonProps,
    type,
    disabled,
    label,
    title: label,
    size: buttonSize,
    tabIndex: tabIndex ?? 0,
    "data-lk-viewer-toolbar-item": "",
    "data-lk-toolbar-key": buttonProps["data-lk-toolbar-key"] ?? label,
    className: ["lk-viewer-toolbar__button", className].filter(Boolean).join(" "),
    onClick,
    onMouseEnter,
    onMouseLeave,
    style: { flex: "0 0 auto", width: buttonSize, height: buttonSize, padding: 0, ...style }
  };
  const icon = /* @__PURE__ */ jsx("span", { "aria-hidden": "true", style: { width: 16, height: 16, display: "inline-grid", placeItems: "center", flex: "0 0 auto" }, children });
  if (resolvedKind === "toggle") {
    const controlledPressed = pressed ?? active;
    return /* @__PURE__ */ jsx(
      ToggleIcon,
      {
        ...commonProps,
        variant: "plain",
        pressed: controlledPressed,
        defaultPressed,
        onChange: onPressedChange,
        children: icon
      }
    );
  }
  return /* @__PURE__ */ jsx(
    IconButton,
    {
      ...commonProps,
      round: false,
      variant: "plain",
      children: icon
    }
  );
}

export {
  ViewerToolbar,
  ViewerToolbarButton
};
//# sourceMappingURL=chunk-XJ7F2G2B.js.map