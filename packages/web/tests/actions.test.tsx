import { Plus } from "@astrafoundry/design/icons/plus";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import {
  Button,
  Kbd,
  LinkButton,
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuTrigger,
  Panel,
  Spinner,
  Tab,
  Tabs,
  TabsList,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
  buttonClasses,
} from "../src/ui/index.js";
import { iconEdgeProps } from "../src/ui/icon-edge.js";

afterEach(cleanup);

function Icon() {
  return <svg data-testid="icon" viewBox="0 0 16 16" aria-hidden />;
}

describe("actions", () => {
  it("a loading button is busy and cannot be pressed again", () => {
    let presses = 0;
    render(
      <Button loading onClick={() => presses++}>
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect(button.getAttribute("aria-disabled")).toBe("true");
    fireEvent.click(button);
    expect(presses).toBe(0);
    expect(button.querySelector("[data-slot=spinner]")).toBeTruthy();
  });

  it("a spinner is hidden from assistive technology unless it is labelled", () => {
    render(
      <>
        <Spinner data-testid="quiet" />
        <Spinner label="Loading results" />
      </>,
    );
    expect(screen.getByTestId("quiet").getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByRole("status", { name: "Loading results" })).toBeTruthy();
  });

  it("a toggle reports whether it is pressed", () => {
    render(<Toggle aria-label="Bold">B</Toggle>);
    const toggle = screen.getByRole("button", { name: "Bold" });
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-pressed")).toBe("true");
  });

  it("a toggle group is a well of equal segments whose one thumb slides to the pressed one", () => {
    render(
      <ToggleGroup aria-label="Align" defaultValue={["left"]}>
        <ToggleGroupItem value="left">Left</ToggleGroupItem>
        <ToggleGroupItem value="center">Center</ToggleGroupItem>
        <ToggleGroupItem value="right">Right</ToggleGroupItem>
      </ToggleGroup>,
    );
    const group = screen.getByRole("group", { name: "Align" });
    expect(group.className).toContain("material-well");
    expect(group.className).toContain("auto-cols-fr");
    const thumb = group.querySelector<HTMLElement>("[data-slot=thumb]")!;
    expect(thumb.className).toContain("material-thumb");
    expect(thumb.style.getPropertyValue("--index")).toBe("0");
    expect(thumb.style.getPropertyValue("--count")).toBe("3");
    const left = screen.getByRole("button", { name: "Left" });
    expect(left.getAttribute("aria-pressed")).toBe("true");
    expect(left.className).not.toContain("material-thumb");
    fireEvent.click(screen.getByRole("button", { name: "Right" }));
    expect(thumb.style.getPropertyValue("--index")).toBe("2");
  });

  it("a toggle group that allows several keeps a face on each pressed item", () => {
    render(
      <ToggleGroup aria-label="Style" multiple defaultValue={["bold"]}>
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      </ToggleGroup>,
    );
    const group = screen.getByRole("group", { name: "Style" });
    expect(group.querySelector("[data-slot=thumb]")).toBeNull();
    expect(screen.getByRole("button", { name: "Bold" }).className).toContain(
      "data-pressed:material-thumb",
    );
  });

  it("a toolbar is a flat row of buttons", () => {
    render(
      <Panel>
        <Toolbar aria-label="Format">
          <ToolbarButton>Bold</ToolbarButton>
          <ToolbarSeparator />
          <ToolbarButton>Link</ToolbarButton>
        </Toolbar>
      </Panel>,
    );
    const toolbar = screen.getByRole("toolbar", { name: "Format" });
    // A toolbar is chrome: flat even inside a raised layer.
    expect(toolbar.getAttribute("data-material")).toBe("flat");
    expect(screen.getAllByRole("button")).toHaveLength(2);
    expect(screen.getByRole("separator")).toBeTruthy();
  });

  it("a key is a kbd element", () => {
    render(<Kbd>⌘K</Kbd>);
    expect(screen.getByText("⌘K").tagName).toBe("KBD");
  });
});

describe("iconEdgeProps and optical button spacing", () => {
  it("marks only plain text and number edges, ignoring null, booleans, and whitespace", () => {
    expect(iconEdgeProps(null)).toEqual({});
    expect(iconEdgeProps([null, false, true, "   ", undefined])).toEqual({});
    expect(iconEdgeProps("Save")).toEqual({
      "data-text-start": "",
      "data-text-end": "",
    });
    expect(iconEdgeProps(0)).toEqual({
      "data-text-start": "",
      "data-text-end": "",
    });
    expect(iconEdgeProps([false, <Icon key="i" />, null, "Export", "  "])).toEqual({
      "data-text-end": "",
    });
    expect(iconEdgeProps(["Continue", <Icon key="i" />, undefined])).toEqual({
      "data-text-start": "",
    });
    expect(iconEdgeProps([<Icon key="a" />, "Both", <Icon key="b" />])).toEqual({});
  });

  it("buttonClasses keeps symmetric base padding and adds optical icon rules per size", () => {
    const sm = buttonClasses("primary", "sm");
    expect(sm).toContain("px-3");
    expect(sm).toContain("[&_svg]:pointer-events-none");
    expect(sm).toContain("[&_svg]:shrink-0");
    expect(sm).toContain("has-[>:is(svg,[data-sunbeam])]:gap-1.5");
    expect(sm).toContain("[&_svg:not([class*='size-'])]:size-3.5");
    expect(sm).toContain(
      "not-data-text-start:has-[>:is(svg,[data-sunbeam]):first-child]:ps-2",
    );
    expect(sm).toContain(
      "not-data-text-end:has-[>:is(svg,[data-sunbeam]):last-child]:pe-2",
    );

    const md = buttonClasses("secondary", "md");
    expect(md).toContain("px-4");
    expect(md).toContain("gap-2");
    expect(md).toContain("has-[>:is(svg,[data-sunbeam])]:gap-1.5");
    expect(md).toContain("[&_svg:not([class*='size-'])]:size-4");
    expect(md).toContain(
      "not-data-text-start:has-[>:is(svg,[data-sunbeam]):first-child]:ps-3",
    );
    expect(md).toContain(
      "not-data-text-end:has-[>:is(svg,[data-sunbeam]):last-child]:pe-3",
    );

    const lg = buttonClasses("ghost", "lg");
    expect(lg).toContain("px-5");
    expect(lg).toContain("[&_svg:not([class*='size-'])]:size-[18px]");
    expect(lg).toContain(
      "not-data-text-start:has-[>:is(svg,[data-sunbeam]):first-child]:ps-4",
    );
    expect(lg).toContain(
      "not-data-text-end:has-[>:is(svg,[data-sunbeam]):last-child]:pe-4",
    );
  });

  it("matches real @astrafoundry/design/icons wrappers ([data-sunbeam]) as well as raw svgs", () => {
    render(
      <>
        <Button>
          <Plus aria-hidden />
          New project
        </Button>
        <Button>
          Continue
          <Plus aria-hidden />
        </Button>
        <Button>Plain</Button>
        <Tabs defaultValue="a">
          <TabsList aria-label="Segmented" variant="segmented">
            <Tab value="a">
              <Plus aria-hidden />
              Add
            </Tab>
          </TabsList>
        </Tabs>
      </>,
    );

    const hasIcon = ":has(> :is(svg, [data-sunbeam]))";
    const startIcon = ":not([data-text-start]):has(> :is(svg, [data-sunbeam]):first-child)";
    const endIcon = ":not([data-text-end]):has(> :is(svg, [data-sunbeam]):last-child)";

    const leading = screen.getByRole("button", { name: "New project" });
    expect(leading.querySelector("[data-sunbeam]")).toBeTruthy();
    expect(leading.matches(hasIcon)).toBe(true);
    expect(leading.matches(startIcon)).toBe(true);
    expect(leading.matches(endIcon)).toBe(false);

    const trailing = screen.getByRole("button", { name: "Continue" });
    expect(trailing.querySelector("[data-sunbeam]")).toBeTruthy();
    expect(trailing.matches(hasIcon)).toBe(true);
    expect(trailing.matches(startIcon)).toBe(false);
    expect(trailing.matches(endIcon)).toBe(true);

    const plain = screen.getByRole("button", { name: "Plain" });
    expect(plain.matches(hasIcon)).toBe(false);
    expect(plain.matches(startIcon)).toBe(false);
    expect(plain.matches(endIcon)).toBe(false);

    const tab = screen.getByRole("tab", { name: "Add" });
    expect(tab.querySelector("[data-sunbeam]")).toBeTruthy();
    expect(tab.matches(startIcon)).toBe(true);
    expect(tab.matches(endIcon)).toBe(false);
  });

  it("sets text-edge data attributes on Button and LinkButton for leading, trailing, both, and loading", () => {
    render(
      <>
        <Button>Plain</Button>
        <Button>
          <Icon />
          Leading
        </Button>
        <Button>
          Trailing
          <Icon />
        </Button>
        <Button>
          <Icon />
          Both
          <Icon />
        </Button>
        <Button loading size="sm">
          SmallWait
        </Button>
        <Button loading size="md">
          MediumWait
        </Button>
        <Button loading size="lg">
          LargeWait
        </Button>
        <Button loading data-text-start="">
          CallerEdge
        </Button>
        <LinkButton href="/next">
          Next
          <Icon />
        </LinkButton>
      </>,
    );

    const plain = screen.getByRole("button", { name: "Plain" });
    expect(plain.hasAttribute("data-text-start")).toBe(true);
    expect(plain.hasAttribute("data-text-end")).toBe(true);

    const leading = screen.getByRole("button", { name: "Leading" });
    expect(leading.hasAttribute("data-text-start")).toBe(false);
    expect(leading.hasAttribute("data-text-end")).toBe(true);

    const trailing = screen.getByRole("button", { name: "Trailing" });
    expect(trailing.hasAttribute("data-text-start")).toBe(true);
    expect(trailing.hasAttribute("data-text-end")).toBe(false);

    const both = screen.getByRole("button", { name: "Both" });
    expect(both.hasAttribute("data-text-start")).toBe(false);
    expect(both.hasAttribute("data-text-end")).toBe(false);

    const smWait = screen.getByRole("button", { name: "SmallWait" });
    expect(smWait.hasAttribute("data-text-start")).toBe(false);
    expect(smWait.hasAttribute("data-text-end")).toBe(true);
    expect(smWait.className).toContain("ps-2");
    expect(smWait.className).toContain("gap-1.5");

    const mdWait = screen.getByRole("button", { name: "MediumWait" });
    expect(mdWait.hasAttribute("data-text-start")).toBe(false);
    expect(mdWait.hasAttribute("data-text-end")).toBe(true);
    expect(mdWait.className).toContain("ps-3");
    expect(mdWait.className).toContain("gap-1.5");
    expect(mdWait.className).not.toMatch(/\bgap-2\b/);

    const lgWait = screen.getByRole("button", { name: "LargeWait" });
    expect(lgWait.hasAttribute("data-text-start")).toBe(false);
    expect(lgWait.hasAttribute("data-text-end")).toBe(true);
    expect(lgWait.className).toContain("ps-4");
    expect(lgWait.className).toContain("gap-1.5");

    const callerEdge = screen.getByRole("button", { name: "CallerEdge" });
    expect(callerEdge.hasAttribute("data-text-start")).toBe(true);

    const link = screen.getByRole("link", { name: "Next" });
    expect(link.hasAttribute("data-text-start")).toBe(true);
    expect(link.hasAttribute("data-text-end")).toBe(false);
  });

  it("applies icon edge rules on segmented Tab and NavigationMenuTrigger", () => {
    render(
      <>
        <Tabs defaultValue="a">
          <TabsList aria-label="Segmented" variant="segmented">
            <Tab value="a">
              <Icon />
              List
            </Tab>
            <Tab value="b">Text</Tab>
          </TabsList>
        </Tabs>
        <NavigationMenu aria-label="Main">
          <NavigationMenuItem>
            <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>
              <Icon />
              Explore
            </NavigationMenuTrigger>
          </NavigationMenuItem>
        </NavigationMenu>
      </>,
    );

    const listTab = screen.getByRole("tab", { name: "List" });
    expect(listTab.hasAttribute("data-text-start")).toBe(false);
    expect(listTab.hasAttribute("data-text-end")).toBe(true);
    expect(listTab.className).toContain("[&_svg]:shrink-0");
    expect(listTab.className).toContain(
      "not-data-text-start:has-[>:is(svg,[data-sunbeam]):first-child]:ps-2",
    );
    expect(listTab.className).toContain(
      "not-data-text-end:has-[>:is(svg,[data-sunbeam]):last-child]:pe-2",
    );

    const textTab = screen.getByRole("tab", { name: "Text" });
    expect(textTab.hasAttribute("data-text-start")).toBe(true);
    expect(textTab.hasAttribute("data-text-end")).toBe(true);

    const products = screen.getByRole("button", { name: "Products" });
    expect(products.hasAttribute("data-text-start")).toBe(true);
    expect(products.hasAttribute("data-text-end")).toBe(false);
    expect(products.className).toContain("pe-2");
    expect(products.querySelector("svg")?.getAttribute("class")).toContain(
      "translate-y-px",
    );

    const explore = screen.getByRole("button", { name: "Explore" });
    expect(explore.hasAttribute("data-text-start")).toBe(false);
    expect(explore.hasAttribute("data-text-end")).toBe(false);
  });
});
