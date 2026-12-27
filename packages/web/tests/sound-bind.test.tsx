import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { bindSounds } from "../src/sounds/index.js";
import {
  Button,
  Checkbox,
  Collapsible,
  CollapsibleTrigger,
  CollapsiblePanel,
  Input,
  Panel,
  Radio,
  RadioGroup,
  Segmented,
  Select,
  SelectTrigger,
  SelectValue,
  SelectPopup,
  SelectItem,
  Slider,
  Switch,
  Toggle,
  Toolbar,
  ToolbarButton,
  Tabs,
  TabsList,
  Tab,
} from "../src/ui/index.js";

afterEach(cleanup);

function bind(root: HTMLElement) {
  const play = vi.fn();
  const stop = bindSounds(root, { play });
  return {
    play,
    stop,
    user: userEvent.setup(),
    names: () => play.mock.calls.map(([name]) => name),
  };
}

it("uses the nearest material and fires just once for clicks and keyboard activation", async () => {
  const { container } = render(
    <Panel>
      <Button>
        <span>Save</span>
      </Button>
      <Toolbar aria-label="Format">
        <ToolbarButton>Bold</ToolbarButton>
      </Toolbar>
    </Panel>,
  );
  const { user, play, stop } = bind(container);
  await user.click(screen.getByText("Save"));
  await user.keyboard("{Enter}");
  await user.click(screen.getByText("Bold"));
  expect(play.mock.calls).toEqual([
    ["tap", "raised"],
    ["tap", "raised"],
    ["tap", "flat"],
  ]);
  stop();
  await user.click(screen.getByText("Save"));
  expect(play).toHaveBeenCalledTimes(3);
});

it("honors explicit actions, opt-out subtrees, busy states and text entry", async () => {
  const { container } = render(
    <>
      <Button data-sound="copy">Copy</Button>
      <Button data-sound="unknown">Unknown</Button>
      <Button disabled>Disabled</Button>
      <Button loading>Loading</Button>
      <Panel data-sound="off">
        <Button data-sound="start">Start</Button>
      </Panel>
      <Input aria-label="Title" />
    </>,
  );
  const { user, names, stop } = bind(container);
  for (const el of screen.getAllByRole("button")) fireEvent.click(el);
  await user.type(screen.getByRole("textbox"), "a b{ArrowLeft}");
  await user.hover(screen.getByText("Copy"));
  expect(names()).toEqual(["copy"]);
  stop();
});

it("follows actual switch, toggle and checkbox state including label and space activation", async () => {
  const { container } = render(
    <>
      <label>
        Sync
        <Switch name="sync" uncheckedValue="no" />
      </label>
      <Toggle>Bold</Toggle>
      <Checkbox aria-label="Notify" />
      <Checkbox aria-label="Locked" checked={false} />
    </>,
  );
  const { user, names, stop } = bind(container);
  await user.click(screen.getByText("Sync"));
  await user.click(screen.getByRole("switch"));
  await user.click(screen.getByText("Bold"));
  await user.click(screen.getByRole("checkbox", { name: "Notify" }));
  await user.keyboard(" ");
  await user.click(screen.getByRole("checkbox", { name: "Locked" }));
  expect(names()).toEqual(["toggleOn", "toggleOff", "toggleOn", "check", "uncheck"]);
  stop();
});

function Views() {
  const [value, set] = useState("a");
  return (
    <Segmented
      value={value}
      onValueChange={set}
      label="View"
      options={[
        { value: "a", label: "One" },
        { value: "b", label: "Two" },
      ]}
    />
  );
}

it("plays only for changes in segmented, radio and tab groups", async () => {
  const { container } = render(
    <>
      <Views />
      <RadioGroup aria-label="Plan" defaultValue="a">
        <Radio value="a" aria-label="A" />
        <Radio value="b" aria-label="B" />
      </RadioGroup>
      <Tabs defaultValue="a">
        <TabsList aria-label="Project">
          <Tab value="a">Overview</Tab>
          <Tab value="b">Activity</Tab>
        </TabsList>
      </Tabs>
    </>,
  );
  const { user, names, stop } = bind(container);
  for (const el of [
    screen.getByText("Two"),
    screen.getByRole("radio", { name: "B" }),
    screen.getByText("Activity"),
  ]) {
    await user.click(el);
    await user.click(el);
    await user.keyboard("{ArrowLeft}");
  }
  expect(names()).toEqual(Array(6).fill("select"));
  stop();
});

it("reflects disclosures and only ticks when the slider value changes", async () => {
  const { container } = render(
    <>
      <Collapsible>
        <CollapsibleTrigger>Details</CollapsibleTrigger>
        <CollapsiblePanel>More</CollapsiblePanel>
      </Collapsible>
      <Slider aria-label="Zoom" defaultValue={90} step={10} />
    </>,
  );
  const { user, names, stop } = bind(container);
  await user.click(screen.getByText("Details"));
  await user.click(screen.getByText("Details"));
  screen.getByRole("slider").focus();
  await user.keyboard("{ArrowRight}{ArrowRight}");
  expect(names()).toEqual(["expand", "collapse", "tick"]);
  stop();
});

it("keeps bindings scoped to the nearest live root, including controls mounted later", () => {
  const { container, rerender } = render(<Panel />);
  const outer = bind(container);
  const inner = bind(container.firstElementChild as HTMLElement);
  rerender(
    <Panel>
      <Button>Action</Button>
    </Panel>,
  );
  fireEvent.click(screen.getByText("Action"));
  expect(inner.names()).toEqual(["tap"]);
  expect(outer.names()).toEqual([]);
  inner.stop();
  fireEvent.click(screen.getByText("Action"));
  expect(outer.names()).toEqual(["tap"]);
  outer.stop();
});

it("plays one selection in the raised portal without a second trigger cue", async () => {
  render(
    <Select defaultValue="light" items={{ light: "Light", dark: "Dark" }}>
      <SelectTrigger aria-label="Theme">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        <SelectItem value="light">Light</SelectItem>
        <SelectItem value="dark">Dark</SelectItem>
      </SelectPopup>
    </Select>,
  );
  const { user, play, stop } = bind(document.body);
  await user.click(screen.getByRole("combobox", { name: "Theme" }));
  await user.click(await screen.findByRole("option", { name: "Dark" }));
  stop();
  expect(play.mock.calls).toEqual([
    ["open", "flat"],
    ["select", "raised"],
  ]);
});

it("emits once for native inputs even with explicit cues", async () => {
  const { container } = render(
    <>
      <label>
        <input type="checkbox" data-sound="confirm" /> Confirm
      </label>
      <input type="radio" aria-label="Radio" />
      <input type="range" aria-label="Volume" />
      <input type="range" aria-label="Continuous" step="any" />
    </>,
  );
  const { user, names, stop } = bind(container);
  await user.click(screen.getByRole("checkbox"));
  await user.click(screen.getByRole("radio"));
  for (const slider of screen.getAllByRole("slider")) {
    fireEvent.input(slider, { target: { value: "20" } });
  }
  stop();
  expect(names()).toEqual(["confirm", "select", "tick"]);
});

it("keeps continuous settings quiet and detaches pending observers on cleanup", async () => {
  const { container } = render(
    <>
      <Slider aria-label="Level" data-sound="off" defaultValue={20} />
      <Switch aria-label="Sync" checked={false} />
    </>,
  );
  const { user, names, stop } = bind(container);
  screen.getByRole("slider").focus();
  await user.keyboard("{ArrowRight}{ArrowRight}");
  expect(screen.getByRole("slider").getAttribute("aria-valuenow")).toBe("22");
  const control = screen.getByRole("switch");
  fireEvent.click(control);
  stop();
  control.setAttribute("aria-checked", "true");
  await Promise.resolve();
  expect(names()).toEqual([]);
});
