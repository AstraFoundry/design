import type { createSoundPlayer } from "./index.js";
import { soundNames, type SoundName } from "./catalog.js";

type Player = Pick<ReturnType<typeof createSoundPlayer>, "play">;

const action = [
  "button",
  "a[href]",
  "input[type=button]",
  "input[type=submit]",
  "input[type=reset]",
  "[role=button]",
  "[role=menuitem]",
  "[role=option]",
  "[aria-pressed]",
  "[aria-checked]",
  "[aria-selected]",
  "[aria-expanded]",
  "[data-sound]",
].join(",");
const silent = [
  '[data-sound="off"]',
  ":disabled",
  "[data-disabled]",
  '[aria-disabled="true"]',
  '[aria-readonly="true"]',
  "[inert]",
].join(",");
const selectionGroup = "[role=radiogroup],[role=tablist]";
const choices = "[role=radio],[role=tab]";
const range = "input[type=range]";
const sliderGroup = "[role=group][data-orientation]";
const activationKey = /^(Arrow(Up|Down|Left|Right)|Home|End|PageUp|PageDown|Enter| )$/;
const bindings = new WeakMap<HTMLElement, () => void>();

/**
 * Bind one DOM subtree, including controls mounted later. Returns a cleanup
 * function. Portals need a binding on their own container or a shared ancestor.
 */
export function bindSounds(root: HTMLElement, player: Player): () => void {
  bindings.get(root)?.();

  function emit(control: Element, cue: SoundName) {
    if (control.closest(silent)) return;
    const override =
      control.getAttribute("data-sound") ??
      (cue === "tick"
        ? control.closest(sliderGroup)?.getAttribute("data-sound")
        : undefined);
    const sound = override == null ? cue : soundNames.find((name) => name === override);
    if (!sound) return;
    const layer = control.closest("[data-material]");
    player.play(
      sound,
      layer?.getAttribute("data-material") === "raised" ? "raised" : "flat",
    );
  }

  function tick(input: Element) {
    if (!input.matches('[step="any" i]')) emit(input, "tick");
  }

  // Only observe the control being operated. Waiting for the committed ARIA
  // state covers key navigation and ignores repeated or rejected selections.
  let timeout: ReturnType<typeof setTimeout>;
  const observer = new MutationObserver((records) => {
    for (const { target, attributeName, oldValue } of records) {
      if (!(target instanceof Element) || !attributeName) continue;
      const value = target.getAttribute(attributeName);
      if (value === oldValue || value === null) continue;
      const on = value === "true";
      if (attributeName === "aria-valuenow" && target.matches(range)) {
        tick(target);
        continue;
      }
      if (target.matches(choices)) {
        if (!on) continue;
        emit(target, "select");
      } else if (attributeName === "aria-checked" && target.matches("[role=checkbox]")) {
        emit(target, on ? "check" : "uncheck");
      } else if (attributeName === "aria-expanded") {
        if (target.hasAttribute("aria-haspopup")) emit(target, on ? "open" : "close");
        else emit(target, on ? "expand" : "collapse");
      } else {
        emit(target, on ? "toggleOn" : "toggleOff");
      }
      observer.disconnect();
      break;
    }
  });

  function watch(control: Element) {
    clearTimeout(timeout);
    observer.observe(control, {
      subtree: true,
      attributeOldValue: true,
      attributeFilter: [
        "aria-checked",
        "aria-pressed",
        "aria-selected",
        "aria-expanded",
        "aria-valuenow",
      ],
    });
    // Avoid playing later programmatic changes. A held slider can outlast
    // the initial gesture, so keep observing until its drag finishes.
    function expire() {
      if (root.contains(control) && control.hasAttribute("data-dragging"))
        timeout = setTimeout(expire, 150);
      else observer.disconnect();
    }
    timeout = setTimeout(expire, 150);
  }

  function handle(event: Event) {
    const el = event.target;
    if (!(el instanceof Element)) return;
    if (event instanceof MouseEvent && event.button !== 0) return;
    if (event instanceof KeyboardEvent && !activationKey.test(event.key)) return;
    if (el.closest(silent)) return;
    if (
      event
        .composedPath()
        .find((node) => node instanceof HTMLElement && bindings.has(node)) !== root
    )
      return;
    if (event.type === "input") {
      // Base UI mirrors the slider value to aria-valuenow. Native inputs
      // emit input directly, also when operated by pressing a label.
      if (el.matches(range) && !el.hasAttribute("aria-valuenow")) tick(el);
      if (el.matches("input[type=checkbox]:not([aria-hidden=true])"))
        emit(el, el.matches(":checked") ? "check" : "uncheck");
      if (el.matches("input[type=radio]:not([aria-hidden=true])")) emit(el, "select");
      return;
    }

    observer.disconnect();
    const group = el.closest(sliderGroup);
    if (
      group?.querySelector("input[type=range][aria-valuenow]") &&
      root.contains(group)
    ) {
      watch(group);
      return;
    }
    // Base UI forwards label and keyboard activation to a hidden input
    // adjacent to the visible control, sometimes after a form value.
    let control = el.closest(action);
    if (el.matches("input[aria-hidden=true]")) {
      const sibling = el.previousElementSibling;
      control = sibling?.matches("input[type=hidden]")
        ? sibling.previousElementSibling
        : sibling;
      if (!control?.hasAttribute("aria-checked")) return;
    } else if (
      el.matches(
        "input:not([type=button],[type=submit],[type=reset]),textarea,[contenteditable=true]",
      )
    ) {
      return;
    }
    if (!control || !root.contains(control) || control.closest(silent)) return;

    if (control.matches(choices)) {
      const list = control.closest(selectionGroup);
      watch(list && root.contains(list) ? list : control);
    } else if (
      control.matches("[role=option],[role=menuitemradio],[role=menuitemcheckbox]")
    ) {
      if (event.type !== "click") return;
      if (control.matches("[role=menuitemcheckbox]"))
        emit(control, control.matches("[aria-checked=true]") ? "uncheck" : "check");
      else if (!control.matches("[aria-selected=true],[aria-checked=true]"))
        emit(control, "select");
    } else if (control.matches("[aria-checked],[aria-pressed],[aria-expanded]")) {
      watch(control);
    } else if (event.type === "click") {
      emit(control, "tap");
    }
  }

  const events = ["pointerdown", "click", "keydown", "input"];
  for (const event of events) root.addEventListener(event, handle, true);
  function unbind() {
    if (bindings.get(root) !== unbind) return;
    bindings.delete(root);
    clearTimeout(timeout);
    observer.disconnect();
    for (const event of events) root.removeEventListener(event, handle, true);
  }
  bindings.set(root, unbind);
  return unbind;
}
