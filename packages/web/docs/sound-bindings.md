# Bind sounds to a Sunbeam view

Call `bindSounds` after the view mounts. One binding listens to the chosen DOM subtree, including controls added later. Creating a player leaves sound off until the user opts in.

```ts
import { bindSounds, createSoundPlayer } from "@astrafoundry/design/sounds";

const sounds = createSoundPlayer();

export function mount(root: HTMLElement) {
  return bindSounds(root, sounds);
}

export function setSoundPreference(enabled: boolean) {
  sounds.setEnabled(enabled);
  if (enabled) sounds.play("toggleOn");
}
```

Keep the sound preference control outside the binding or give it `data-sound="off"`. Save the preference in the application. Call the function returned by `mount` when removing the view. Dispose the shared player when the application shuts down.

The nearest `data-material` sets the voice. A panel sounds raised by default, while a toolbar inside that same panel sounds flat. A portal mounted outside the bound subtree needs its own binding or a shared ancestor such as `document.body`. Nested bindings use the innermost root. Binding the same root again replaces its previous listener.

## Which interactions play

| Interaction | Cue |
| --- | --- |
| Button, icon button, link or menu action | `tap` on activation, including keyboard clicks |
| Switch or toggle | `toggleOn` or `toggleOff` |
| Checkbox | `check` or `uncheck` |
| Radio, segmented control, tab or new option | `select` |
| Accordion or collapsible trigger | `expand` or `collapse` |
| Popup trigger with `aria-haspopup` and `aria-expanded` | `open` or `close` when the trigger changes it |
| Stepped slider | `tick` on value changes, rate limited by the player |

The binding watches state changes on the active control for 150 ms after an interaction, extending this window through a slider drag. Use `play` directly when delayed state, a programmatic update or an asynchronous result needs feedback. In particular, play `success` after a save resolves and pair any error cue with a visible explanation.

Use `data-sound` on a control to choose a cue by name. Unknown names keep the action silent. Set `data-sound="off"` on any subtree for silence, including controls with manual feedback and sliders that feel continuous. Native ranges with `step="any"` are silent. Text entry, hovering, disabled and loading buttons stay quiet.

```tsx
<Panel>
  <Button data-sound="undo" onClick={undo}>Undo</Button>
  <Slider aria-label="Volume" data-sound="off" defaultValue={65} />
</Panel>
```
