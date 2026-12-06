import { useEffectEvent, useLayoutEffect, type RefObject } from "react";
import { isFocusable, tabbable } from "tabbable";

type Options = {
  active: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
  returnFocusRef?: RefObject<HTMLElement | null>;
  shouldRestoreFocus?: () => boolean;
  onEscape: () => void;
};

const activeTraps: HTMLElement[] = [];

type TabEvent = Pick<KeyboardEvent, "key" | "shiftKey" | "altKey" | "ctrlKey" | "metaKey" | "defaultPrevented" | "preventDefault">;

export function focusScopeStart(scope: HTMLElement, initialFocus?: HTMLElement | null) {
  const preferred = initialFocus ?? scope.querySelector<HTMLElement>("[data-initial-focus]");
  const target = preferred && scope.contains(preferred) && isFocusable(preferred)
    ? preferred
    : tabbable(scope)[0] ?? scope;
  target.focus({ preventScroll: true });
}

export function cycleFocus(scope: HTMLElement, event: TabEvent) {
  if (event.defaultPrevented || event.key !== "Tab"
    || event.altKey || event.ctrlKey || event.metaKey) return;

  const controls = tabbable(scope);
  const activeElement = scope.ownerDocument.activeElement;
  const orderedControls = event.shiftKey ? controls.reverse() : controls;
  const index = orderedControls.indexOf(activeElement as HTMLElement);
  const direction = event.shiftKey ? Node.DOCUMENT_POSITION_PRECEDING : Node.DOCUMENT_POSITION_FOLLOWING;
  const next = index >= 0
    ? orderedControls[index + 1]
    : activeElement && activeElement !== scope && scope.contains(activeElement)
      ? orderedControls.find((control) => activeElement.compareDocumentPosition(control) & direction)
      : undefined;
  event.preventDefault();
  (next ?? orderedControls[0] ?? scope).focus();
}

export function useFocusTrap(
  scopeRef: RefObject<HTMLElement | null>,
  { active, initialFocusRef, returnFocusRef, shouldRestoreFocus, onEscape }: Options,
) {
  const dismiss = useEffectEvent(onEscape);
  const restoreFocus = useEffectEvent((scope: HTMLElement, previous: Element | null) => {
    if (shouldRestoreFocus && !shouldRestoreFocus()) return;

    window.requestAnimationFrame(() => {
      const { activeElement, body } = scope.ownerDocument;
      if (scope.isConnected || (activeElement !== body && !scope.contains(activeElement))) return;
      const target = [returnFocusRef?.current, previous].find(
        (element): element is HTMLElement => element instanceof HTMLElement && element.isConnected && isFocusable(element),
      );
      target?.focus({ preventScroll: true });
    });
  });

  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;
    const previous = scope.ownerDocument.activeElement;
    return () => restoreFocus(scope, previous);
  }, [scopeRef]);

  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!active || !scope) return;

    const doc = scope.ownerDocument;
    const win = doc.defaultView ?? window;
    let lastFocused: HTMLElement | null = null;
    activeTraps.push(scope);

    function ownsFocus() {
      // Vaul's modal drawers sit above fullscreen surfaces and manage their own trap.
      return activeTraps.at(-1) === scope
        && !doc.querySelector('[data-vaul-drawer][data-state="open"][aria-modal="true"]:not([inert], [inert] *)');
    }

    function containFocus(event: FocusEvent) {
      if (!scope || !ownsFocus()) return;
      if (event.target instanceof HTMLElement && scope.contains(event.target)) {
        lastFocused = event.target;
      } else if (lastFocused && scope.contains(lastFocused) && isFocusable(lastFocused)) {
        lastFocused.focus({ preventScroll: true });
      } else {
        focusScopeStart(scope, initialFocusRef?.current);
      }
    }

    function handleTab(event: KeyboardEvent) {
      if (event.key === "Tab" && scope && ownsFocus()) cycleFocus(scope, event);
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented || !ownsFocus()) return;
      event.preventDefault();
      dismiss();
    }

    doc.addEventListener("focusin", containFocus);
    // Include non-modal content inside the surface in the same Tab sequence.
    win.addEventListener("keydown", handleTab, true);
    win.addEventListener("keydown", handleEscape);
    if (ownsFocus() && !scope.contains(doc.activeElement)) {
      focusScopeStart(scope, initialFocusRef?.current);
    }

    return () => {
      const index = activeTraps.indexOf(scope);
      activeTraps.splice(index, 1);
      doc.removeEventListener("focusin", containFocus);
      win.removeEventListener("keydown", handleTab, true);
      win.removeEventListener("keydown", handleEscape);
    };
  }, [active, initialFocusRef, scopeRef]);
}
