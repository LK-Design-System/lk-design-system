import React from 'react';
import { Icon } from '../icon/Icon.jsx';
import { inlineFloatingStyle, useFloatingPosition, useLightDismiss } from '../overlay/anchored-overlay.js';
import { OverlayPortal } from '../overlay/overlay-platform.js';
import {
  FieldLabel,
  FieldMessage,
  FieldStatusIcon,
  fieldBackground,
  fieldBorderColor,
  fieldTypography,
  mergeIds,
} from './field-shared.js';
import { componentVars, partClassName, partStyle, useMergedRefs } from '../internal/surface.js';
import { useResolvedControlSize } from '../internal/component-density.js';

function normalizeOption(option) {
  return typeof option === 'string'
    ? { value: option, label: option, disabled: false }
    : { ...option, disabled: Boolean(option.disabled) };
}

function enabledIndices(options) {
  return options.flatMap((option, index) => option.disabled ? [] : [index]);
}

function moveEnabled(options, currentIndex, direction) {
  const enabled = enabledIndices(options);
  if (!enabled.length) return -1;
  if (currentIndex < 0) return direction > 0 ? enabled[0] : enabled[enabled.length - 1];
  if (direction > 0) return enabled.find((index) => index > currentIndex) ?? currentIndex;
  return [...enabled].reverse().find((index) => index < currentIndex) ?? currentIndex;
}

function optionText(option) {
  if (typeof option.label === 'string' || typeof option.label === 'number') return String(option.label);
  return String(option.value);
}

function nearestEnabled(options, preferredIndex) {
  if (options[preferredIndex] && !options[preferredIndex].disabled) return preferredIndex;
  const after = enabledIndices(options).find((index) => index > preferredIndex);
  if (after != null) return after;
  return [...enabledIndices(options)].reverse().find((index) => index < preferredIndex) ?? -1;
}

function selectOptionMetrics(size) {
  const compact = size === 'sm';
  return {
    density: compact ? 'default' : 'comfortable',
    minHeight: compact
      ? 'var(--component-menu-item-min-height)'
      : 'var(--control-h-md)',
    paddingY: compact
      ? 'var(--component-menu-item-padding-y)'
      : 'var(--space-3)',
    // Options read from the shared-menu type ramp (DropdownMenu's default and
    // comfortable densities), not the input ramp the trigger uses.
    fontSize: compact ? 'var(--component-menu-item-font-size)' : 'var(--body1-size)',
    lineHeight: compact ? 'var(--component-menu-item-line-height)' : 'var(--body1-line)',
  };
}

/**
 * LK ROBOTICS — Select
 * A custom single-select dropdown (NOT a native <select>): a styled trigger with
 * a chevron + a floating option panel, matching Combobox / DropdownMenu. Signal-ink
 * focus on the trigger; the open panel follows the DropdownMenu monochrome state
 * model (neutral fill + weight + trailing check), outside-click to close. Options
 * come from `options` (string[] or {value,label}[]) or from <option> children.
 * Controlled (`value`) or uncontrolled (`defaultValue`).
 */
export const Select = React.forwardRef(function Select({
  label,
  helper,
  error,
  options,
  value,
  defaultValue,
  placeholder = '선택해 주세요.',
  onChange,
  required = false,
  invalid = false,
  status = 'normal',
  disabled = false,
  readOnly = false,
  disable = false,
  negative = false,
  size,
  defaultOpen = false,
  interaction,
  active = false,
  focus = false,
  overflow,
  platform,
  variant,
  render = 'text',
  iconLeft,
  id,
  children,
  className,
  style,
  triggerClassName,
  triggerStyle,
  classNames,
  styles,
  vars,
  rootRef,
  withinPortal = true,
  portalTarget,
  zIndex,
  position: requestedPosition = 'bottom',
  align = 'left',
  offset = 6,
  ...rest
}, forwardedRef) {
  const norm = React.useMemo(() => {
    if (options && options.length) return options.map(normalizeOption);
    return React.Children.toArray(children)
      .filter((c) => c && c.type === 'option')
      .map((c) => ({
        value: c.props.value != null ? c.props.value : String(c.props.children),
        label: c.props.children,
        disabled: Boolean(c.props.disabled),
      }));
  }, [options, children]);
  const disabledState = disabled || disable || interaction === 'inactive';
  const locked = disabledState || readOnly;
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(defaultValue);
  const sel = isControlled ? value : internal;
  const [open, setOpen] = React.useState(() => Boolean(defaultOpen && !locked));
  const [activeIndex, setActiveIndex] = React.useState(-1);
  const [activeModality, setActiveModality] = React.useState(null);
  const [hover, setHover] = React.useState(false);
  const ref = React.useRef(null);
  const triggerRef = React.useRef(null);
  const mergedTriggerRef = useMergedRefs(triggerRef, forwardedRef);
  const dropdownRef = React.useRef(null);
  const widthSizerRef = React.useRef(null);
  const scrollbarSizerRef = React.useRef(null);
  const optionRefs = React.useRef([]);
  const autoId = React.useId();
  const selId = id || `sel-${autoId}`;
  const labelId = `${selId}-label`;
  const listboxId = `${selId}-listbox`;
  const message = error ?? helper;
  const messageId = message != null ? `${selId}-message` : undefined;
  const {
    onClick: onTriggerClick,
    onKeyDown: onTriggerKeyDown,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    'aria-describedby': ariaDescribedBy,
    ...triggerProps
  } = rest;
  const describedBy = mergeIds(ariaDescribedBy, messageId);
  // The shared engine owns outside dismissal for every anchored surface, so
  // this one stops keeping its own document listener. What it gains beyond the
  // listener is the part that is easy to forget: Escape closes the innermost
  // open surface rather than every listening one, and a trigger dismissed by a
  // pointer does not reopen from the focus that same press gives it. Select's
  // own Escape branch calls preventDefault, and the engine stands down for a
  // handled event, so the two do not both act.
  const overlayLayer = useLightDismiss({
    open: open && !locked,
    rootRef: ref,
    getTrigger: () => triggerRef.current,
    onDismiss: () => setOpen(false),
    insideRefs: [dropdownRef],
    zIndex,
  });
  const curr = norm.find((x) => x.value === sel);
  const selectedIndex = norm.findIndex((x) => x.value === sel);
  const resolvedSize = useResolvedControlSize(size);
  const normalizedSize = resolvedSize === 'small' ? 'sm' : resolvedSize === 'medium' ? 'md' : resolvedSize === 'large' ? 'lg' : resolvedSize;
  // Select is part of the field family (`Input.prompt.md`), so the default
  // density resolves through `--component-input-height` like every other
  // field. Anchoring straight to `--control-h-md` made the trigger ignore the
  // Theme profile: under `ops` a SearchField dropped to 40px while the Select
  // beside it stayed 48px.
  const h = normalizedSize === 'sm' ? 'var(--control-h-sm)' : normalizedSize === 'lg' ? 'var(--control-h-lg)' : 'var(--component-input-height)';
  const optionMetrics = selectOptionMetrics(normalizedSize);
  const isInvalid = invalid || negative || status === 'negative' || error != null;
  const visualOpen = !locked && (open || interaction === 'open');
  const dropdownPosition = useFloatingPosition({
    open: visualOpen,
    anchorRef: triggerRef,
    panelRef: dropdownRef,
    placement: requestedPosition,
    offset,
    strategy: withinPortal ? 'fixed' : 'absolute',
    align,
  });
  const activeFocus = visualOpen || focus || interaction === 'focused' || interaction === 'active-focused';
  const activeHover = !readOnly && (hover || active || interaction === 'hovered' || interaction === 'active' || interaction === 'active-focused');
  const ring = fieldBorderColor({ disabled: disabledState, readOnly, invalid: isInvalid, status, focused: activeFocus, hovered: activeHover });
  const intrinsicLabels = React.useMemo(
    () => [placeholder, ...norm.map(optionText)],
    [norm, placeholder],
  );
  const [intrinsicMinWidth, setIntrinsicMinWidth] = React.useState(null);

  React.useLayoutEffect(() => {
    const sizer = widthSizerRef.current;
    if (!sizer) return undefined;
    const measure = () => {
      const scrollbarWidth = Math.max(0, ...[scrollbarSizerRef.current, dropdownRef.current].filter(Boolean).map((node) => {
        const style = getComputedStyle(node);
        return node.offsetWidth - node.clientWidth
          - (Number.parseFloat(style.borderLeftWidth) || 0)
          - (Number.parseFloat(style.borderRightWidth) || 0);
      }));
      const optionWidths = [...sizer.children].map((node) => (
        node.getBoundingClientRect().width + (node.hasAttribute('data-select-option-width') ? scrollbarWidth : 0)
      ));
      const tokenReserve = Number.parseFloat(getComputedStyle(sizer).getPropertyValue('--space-2')) || 8;
      const nextWidth = Math.ceil(Math.max(0, ...optionWidths) + tokenReserve);
      setIntrinsicMinWidth((current) => current === nextWidth ? current : nextWidth);
    };
    measure();
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null;
    observer?.observe(sizer);
    // The grid can keep its width while an option's font metrics change inside
    // it. Observe each measurement too, so the popup budget cannot stay stale.
    for (const node of sizer.children) observer?.observe(node);
    if (scrollbarSizerRef.current) observer?.observe(scrollbarSizerRef.current);
    document.fonts?.ready?.then(measure);
    return () => observer?.disconnect();
  }, [intrinsicLabels, normalizedSize, iconLeft, visualOpen]);

  React.useEffect(() => {
    if (!visualOpen) return;
    setActiveIndex((current) => {
      if (norm[current] && !norm[current].disabled) return current;
      const selectedEnabled = nearestEnabled(norm, selectedIndex);
      if (selectedEnabled >= 0) return selectedEnabled;
      return enabledIndices(norm)[0] ?? -1;
    });
  }, [norm, selectedIndex, visualOpen]);

  React.useEffect(() => {
    if (!locked) return;
    setOpen(false);
    setActiveIndex(-1);
    setActiveModality(null);
  }, [locked]);

  React.useEffect(() => {
    if (!visualOpen || activeIndex < 0) return;
    optionRefs.current[activeIndex]?.scrollIntoView?.({ block: 'nearest' });
  }, [activeIndex, visualOpen]);

  const openList = (preferredIndex = selectedIndex >= 0 ? selectedIndex : 0, modality = null) => {
    if (locked) return;
    setActiveIndex(nearestEnabled(norm, preferredIndex));
    setActiveModality(modality);
    setOpen(true);
  };

  const closeList = ({ restoreFocus = false } = {}) => {
    setOpen(false);
    setActiveModality(null);
    if (restoreFocus) triggerRef.current?.focus();
  };

  const pick = (index) => {
    if (locked) return;
    const option = norm[index];
    if (!option || option.disabled) return;
    if (!isControlled) setInternal(option.value);
    onChange?.(option.value);
    setActiveIndex(index);
    closeList({ restoreFocus: true });
  };

  const handleTriggerClick = (event) => {
    onTriggerClick?.(event);
    if (event.defaultPrevented || disabledState || readOnly) return;
    if (open) closeList();
    else openList(selectedIndex >= 0 ? selectedIndex : 0, 'pointer');
  };

  // ── APG printable-character typeahead ─────────────────────────────────────
  const typeahead = React.useRef({ buffer: '', timer: null });
  React.useEffect(() => () => clearTimeout(typeahead.current.timer), []);

  const runTypeahead = (char) => {
    clearTimeout(typeahead.current.timer);
    typeahead.current.buffer += char.toLowerCase();
    typeahead.current.timer = setTimeout(() => { typeahead.current.buffer = ''; }, 500);

    const buffer = typeahead.current.buffer;
    // Repeating the same character cycles through the options starting with it.
    const cycling = buffer.length > 1 && [...buffer].every((c) => c === buffer[0]);
    const search = cycling ? buffer[0] : buffer;
    // A growing multi-character buffer re-matches from the current option;
    // a single character (or a cycle) advances to the next match.
    const offset = buffer.length > 1 && !cycling ? 0 : 1;
    const from = visualOpen ? activeIndex : selectedIndex;
    const total = norm.length;
    if (!total) return;
    let match = -1;
    for (let i = 0; i < total; i += 1) {
      const index = ((from < 0 ? -1 : from) + offset + i + total) % total;
      const option = norm[index];
      if (!option || option.disabled) continue;
      if (optionText(option).toLowerCase().startsWith(search)) { match = index; break; }
    }
    if (match < 0) return;
    if (visualOpen) {
      setActiveModality('keyboard');
      setActiveIndex(match);
    }
    else pick(match);
  };

  const handleTriggerKeyDown = (event) => {
    onTriggerKeyDown?.(event);
    if (event.defaultPrevented || disabledState || readOnly) return;

    const firstEnabled = enabledIndices(norm)[0] ?? -1;
    const lastEnabled = enabledIndices(norm).at(-1) ?? -1;
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveModality('keyboard');
        if (!visualOpen) openList(selectedIndex >= 0 ? selectedIndex : 0, 'keyboard');
        else setActiveIndex((current) => moveEnabled(norm, current, 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveModality('keyboard');
        if (!visualOpen) openList(selectedIndex >= 0 ? selectedIndex : lastEnabled, 'keyboard');
        else setActiveIndex((current) => moveEnabled(norm, current, -1));
        break;
      case 'Home':
        event.preventDefault();
        setActiveModality('keyboard');
        if (!visualOpen) openList(firstEnabled, 'keyboard');
        else setActiveIndex(firstEnabled);
        break;
      case 'End':
        event.preventDefault();
        setActiveModality('keyboard');
        if (!visualOpen) openList(lastEnabled, 'keyboard');
        else setActiveIndex(lastEnabled);
        break;
      case ' ':
        // APG: Space extends an in-progress typeahead buffer instead of
        // committing, so option labels containing a space stay reachable.
        if (typeahead.current.buffer) {
          event.preventDefault();
          runTypeahead(' ');
          break;
        }
        event.preventDefault();
        if (!visualOpen) openList(selectedIndex >= 0 ? selectedIndex : 0, 'keyboard');
        else if (activeIndex >= 0) pick(activeIndex);
        break;
      case 'Enter':
        event.preventDefault();
        if (!visualOpen) openList(selectedIndex >= 0 ? selectedIndex : 0, 'keyboard');
        else if (activeIndex >= 0) pick(activeIndex);
        break;
      case 'Escape':
        if (visualOpen) {
          event.preventDefault();
          event.stopPropagation();
          closeList({ restoreFocus: true });
        }
        break;
      case 'Tab':
        if (visualOpen) closeList();
        break;
      default:
        if (event.key.length === 1 && !event.altKey && !event.ctrlKey && !event.metaKey) {
          event.preventDefault();
          runTypeahead(event.key);
        }
        break;
    }
  };

  return (
    <div
      ref={rootRef}
      data-slot="root"
      data-select-root=""
      data-open={visualOpen ? 'true' : undefined}
      data-disabled={disabledState ? 'true' : undefined}
      data-readonly={readOnly ? 'true' : undefined}
      data-invalid={isInvalid ? 'true' : undefined}
      data-size={normalizedSize}
      className={partClassName(classNames, 'root', className) || undefined}
      style={{ ...componentVars(vars, '--lds-select-'), display: 'flex', flexDirection: 'column', gap: 'var(--component-input-stack-gap)', minWidth: intrinsicMinWidth == null ? 'var(--lds-select-min-width, auto)' : `var(--lds-select-min-width, min(100%, ${intrinsicMinWidth}px))`, maxWidth: '100%', ...partStyle(styles, 'root'), ...style }}
    >
      <FieldLabel data-slot="label" className={partClassName(classNames, 'label') || undefined} style={partStyle(styles, 'label')} id={labelId} htmlFor={selId} label={label} required={required} disabled={disabledState} />
      <div data-slot="control" className={partClassName(classNames, 'control') || undefined} ref={ref} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{ position: 'relative', ...partStyle(styles, 'control') }}>
        <span
          aria-hidden="true"
          data-select-width-measurement=""
          style={{
            // In-flow, zero-height measurement layer. It must stay in flow so the
            // widest option label contributes to the root's max-content width: an
            // absolutely positioned layer left flex containers (DataToolbar filter
            // hosts) with an underestimated intrinsic size, so they were squeezed
            // next to the search field and wrapped one Select per line. Zero
            // height and hidden overflow keep root height, trigger position, and
            // ancestor scrollWidth unchanged; max-width lets the root still shrink
            // to its container in narrow surfaces.
            display: 'block',
            height: 0,
            maxWidth: '100%',
            overflow: 'hidden',
            visibility: 'hidden',
            pointerEvents: 'none',
            contain: 'layout style paint',
          }}
        >
          <span
            aria-hidden="true"
            data-select-width-sizer=""
            ref={widthSizerRef}
            style={{
              display: 'inline-grid',
              width: 'max-content',
              minWidth: 'max-content',
              fontFamily: 'var(--font-sans)',
              ...fieldTypography(normalizedSize),
            }}
          >
            {intrinsicLabels.map((text, index) => (
              <button
                key={`${index}-${text}`}
                type="button"
                disabled
                tabIndex={-1}
                aria-hidden="true"
                style={{
                  gridArea: '1 / 1',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--space-2-5)',
                  width: 'max-content',
                  height: h,
                  padding: '0 var(--component-input-padding-x)',
                  boxSizing: 'border-box',
                  border: 'var(--component-input-border-width) solid transparent',
                  fontFamily: 'var(--font-sans)',
                  ...fieldTypography(normalizedSize),
                  textAlign: 'left',
                  whiteSpace: 'nowrap',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  {iconLeft && <span style={{ display: 'inline-flex', flex: '0 0 auto' }}>{iconLeft}</span>}
                  <span>{text}</span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--component-input-gap)', flex: '0 0 auto' }}>
                  <span style={{ width: 16, flex: '0 0 16px' }} />
                  <span style={{ width: 'var(--space-4-5)', flex: '0 0 var(--space-4-5)' }} />
                </span>
              </button>
            ))}
            {norm.map((option) => (
              <span
                key={`option-${option.value}`}
                data-select-option-width=""
                style={{
                  gridArea: '1 / 1',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--space-2-5)',
                  width: 'max-content',
                  // Account for both the panel and row chrome. Selected labels
                  // use the widest supported weight, independently of value.
                  padding: '0 calc(var(--component-menu-padding-x) + var(--component-menu-item-padding-x))',
                  border: '1px solid transparent',
                  boxSizing: 'border-box',
                  fontSize: optionMetrics.fontSize,
                  lineHeight: optionMetrics.lineHeight,
                  letterSpacing: 0,
                  fontWeight: 'var(--fw-medium)',
                  whiteSpace: 'nowrap',
                }}
              >
                <span>{optionText(option)}</span>
                <span style={{ width: 16, flex: '0 0 16px' }} />
              </span>
            ))}
          </span>
          <span
            ref={scrollbarSizerRef}
            aria-hidden="true"
            // A visibility:hidden probe can report zero scrollbar width while
            // the visible menu consumes 15px. Keep layout visible but painting
            // transparent, inside the clipped zero-height measurement layer.
            style={{ position: 'absolute', width: 100, height: 100, overflowY: 'scroll', overflowX: 'hidden', visibility: 'visible', opacity: 0, padding: 0, border: 0 }}
          />
        </span>
        <button
          {...triggerProps}
          ref={mergedTriggerRef}
          id={selId}
          data-slot="trigger"
          data-lds-field-focus=""
          data-open={visualOpen ? 'true' : undefined}
          data-disabled={disabledState ? 'true' : undefined}
          data-readonly={readOnly ? 'true' : undefined}
          data-invalid={isInvalid ? 'true' : undefined}
          className={partClassName(classNames, 'trigger', triggerClassName) || undefined}
          type="button"
          role="combobox"
          disabled={disabledState}
          aria-haspopup="listbox"
          aria-expanded={visualOpen}
          aria-controls={visualOpen ? listboxId : undefined}
          aria-activedescendant={visualOpen && activeIndex >= 0 && !norm[activeIndex]?.disabled ? `${selId}-option-${activeIndex}` : undefined}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy ?? (!ariaLabel && label ? labelId : undefined)}
          aria-describedby={describedBy}
          aria-invalid={isInvalid || undefined}
          aria-required={required || undefined}
          aria-readonly={readOnly || undefined}
          onClick={handleTriggerClick}
          onKeyDown={handleTriggerKeyDown}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2-5)', width: '100%', minWidth: 0, maxWidth: '100%', overflow: 'hidden',
            height: `var(--lds-select-height, ${h})`, padding: '0 var(--component-input-padding-x)', boxSizing: 'border-box',
            background: fieldBackground({ disabled: disabledState, readOnly }), color: disabledState ? 'var(--color-semantic-label-disable)' : curr ? 'var(--color-semantic-label-normal)' : 'var(--color-semantic-label-alternative)',
            border: `var(--component-input-border-width) solid ${ring}`, borderRadius: 'var(--component-input-radius)',
            boxShadow: activeFocus && !isInvalid ? 'var(--component-input-focus-shadow)' : 'none',
            cursor: disabledState ? 'not-allowed' : readOnly ? 'default' : 'pointer',
            fontFamily: 'var(--font-sans)', ...fieldTypography(normalizedSize), textAlign: 'left',
            transition: 'var(--component-button-transition)',
            // chip-trigger: 트리거 전체가 보더 없는 단일 알약이다. 값-캡슐(chip)과
            // 달리 인풋 크롬을 겹쳐 그리지 않는다. 포커스 링과 invalid 보더는
            // 필드 계약 그대로 유지한다.
            ...(render === 'chip-trigger' ? {
              padding: '0 var(--space-3)',
              border: `var(--component-input-border-width) solid ${isInvalid || activeFocus ? ring : 'transparent'}`,
              borderRadius: 'var(--radius-pill)',
              background: disabledState ? 'var(--color-semantic-fill-alternative)' : 'var(--color-semantic-fill-normal)',
              fontWeight: 'var(--fw-semibold)',
            } : null),
            ...partStyle(styles, 'trigger'),
            ...triggerStyle,
          }}
        >
          <span data-slot="value" className={partClassName(classNames, 'value') || undefined} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0, overflow: 'hidden', ...partStyle(styles, 'value') }}>
            {iconLeft && <span style={{ display: 'inline-flex', flex: '0 0 auto', color: 'var(--color-semantic-label-assistive)' }}>{iconLeft}</span>}
            {curr && render === 'chip' ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', maxWidth: '100%', height: 24, padding: '0 9px', borderRadius: 'var(--radius-pill)', background: 'var(--color-semantic-primary-surface-strong)', color: 'var(--color-semantic-label-normal)', fontSize: 'var(--label2-size)', fontWeight: 'var(--fw-semibold)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{curr.label}</span>
            ) : (
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{curr ? curr.label : placeholder}</span>
            )}
          </span>
          <span data-slot="indicators" className={partClassName(classNames, 'indicators') || undefined} style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--component-input-gap)', flex: '0 0 auto', ...partStyle(styles, 'indicators') }}>
            <FieldStatusIcon invalid={isInvalid} status={status} />
            <Icon name="chevron-down-small" size={18} color="var(--color-semantic-label-alternative)" aria-hidden="true" style={{ flexShrink: 0, transform: visualOpen ? 'rotate(180deg)' : 'none', transition: 'var(--component-button-transition)' }} />
          </span>
        </button>
        <OverlayPortal open={visualOpen} withinPortal={withinPortal} portalTarget={portalTarget} anchorRef={triggerRef} layer="anchored">
          <div
            ref={dropdownRef}
            data-slot="dropdown"
            data-select-dropdown-portal={withinPortal ? 'true' : undefined}
            className={partClassName(classNames, 'dropdown') || undefined}
            id={listboxId}
            role="listbox"
            aria-label={ariaLabel}
            aria-labelledby={!ariaLabel && label ? labelId : undefined}
            data-placement={dropdownPosition.placement}
            data-density={optionMetrics.density}
            style={{
              ...componentVars(vars, '--lds-select-'),
              ...(withinPortal
                ? { position: 'fixed', top: dropdownPosition.y ?? -9999, left: dropdownPosition.x ?? -9999, right: 'auto', bottom: 'auto', translate: 'none' }
                : inlineFloatingStyle({ placement: dropdownPosition.placement, align, offset, shiftX: dropdownPosition.shiftX, shiftY: dropdownPosition.shiftY })),
              // Portal or inline, the list is as wide as the field. Inline, the positioned control is the containing block.
              width: withinPortal ? triggerRef.current?.getBoundingClientRect().width : '100%',
              boxSizing: 'border-box',
              opacity: withinPortal && (dropdownPosition.x == null || dropdownPosition.y == null) ? 0 : 1,
              pointerEvents: withinPortal && (dropdownPosition.x == null || dropdownPosition.y == null) ? 'none' : 'auto',
              zIndex: overlayLayer.zIndex,
              maxHeight: `var(--lds-select-dropdown-max-height, ${dropdownPosition.maxHeight == null ? '260px' : `${Math.min(260, dropdownPosition.maxHeight)}px`})`,
              overflowY: 'auto',
              background: 'var(--color-semantic-background-elevated-normal)',
              border: '1px solid var(--color-semantic-line-solid-normal)',
              borderRadius: 'var(--component-menu-radius)',
              boxShadow: 'var(--shadow-md)',
              padding: 'var(--component-menu-padding-y) var(--component-menu-padding-x)',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--component-menu-gap)',
              ...partStyle(styles, 'dropdown'),
            }}
          >
            {norm.map((o, index) => {
              const on = o.value === sel;
              const isActive = index === activeIndex;
              return (
                <div
                  key={o.value}
                  id={`${selId}-option-${index}`}
                  ref={(node) => { optionRefs.current[index] = node; }}
                  data-slot="option"
                  data-active={isActive ? 'true' : undefined}
                  data-selected={on ? 'true' : undefined}
                  data-disabled={o.disabled ? 'true' : undefined}
                  className={partClassName(classNames, 'option') || undefined}
                  role="option"
                  aria-selected={on}
                  aria-disabled={o.disabled || undefined}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => pick(index)}
                  onMouseEnter={() => {
                    if (o.disabled) return;
                    setActiveModality('pointer');
                    setActiveIndex(index);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 'var(--space-2-5)',
                    minHeight: optionMetrics.minHeight,
                    padding: `${optionMetrics.paddingY} var(--component-menu-item-padding-x)`,
                    boxSizing: 'border-box',
                    borderRadius: 'var(--component-menu-item-radius)',
                    cursor: o.disabled ? 'not-allowed' : 'pointer',
                    fontFamily: 'var(--font-sans)',
                    fontSize: optionMetrics.fontSize,
                    lineHeight: optionMetrics.lineHeight,
                    letterSpacing: 0,
                    color: o.disabled ? 'var(--color-semantic-label-disable)' : 'var(--color-semantic-label-normal)',
                    background: o.disabled && on
                      ? 'var(--color-semantic-fill-strong)'
                      : isActive
                        ? 'var(--component-menu-item-hover-bg)'
                        : on
                          ? 'var(--component-menu-item-selected-bg)'
                          : 'transparent',
                    boxShadow: isActive && !o.disabled && activeModality === 'keyboard'
                      ? 'inset 0 0 0 2px var(--component-menu-item-active-ring-color)'
                      : 'none',
                    fontWeight: on ? 'var(--fw-medium)' : 'var(--fw-regular)',
                    ...partStyle(styles, 'option'),
                  }}
                >
                  <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{o.label}</span>
                  <span
                    data-select-option-indicator=""
                    aria-hidden="true"
                    style={{ display: 'inline-flex', width: 16, height: 16, flex: '0 0 16px', alignItems: 'center', justifyContent: 'center', opacity: on ? 1 : 0 }}
                  >
                    <Icon name="check" size={16} color={o.disabled ? 'var(--color-semantic-label-disable)' : 'var(--component-menu-item-check-color)'} aria-hidden="true" />
                  </span>
                </div>
              );
            })}
          </div>
        </OverlayPortal>
      </div>
      <FieldMessage data-slot="message" className={partClassName(classNames, 'message') || undefined} style={partStyle(styles, 'message')} id={messageId} message={message} error={error} status={status} />
    </div>
  );
});
