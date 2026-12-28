import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AnimatedNumber } from "../src/ui/animated-number.js";
import { Slider } from "../src/ui/choice.js";
import { Avatar, AvatarGroup, Meter, Progress } from "../src/ui/display.js";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("circular indicators", () => {
  it("keeps the measurement and task roles and respects the entire range", () => {
    render(
      <>
        <Meter
          shape="ring"
          aria-label="Space"
          min={10}
          max={30}
          value={15}
          ringLabel="25%"
        />
        <Progress shape="ring" aria-label="Upload" value={200} tone="result" />
      </>,
    );
    const meter = screen.getByRole("meter", { name: "Space" });
    const task = screen.getByRole("progressbar", { name: "Upload" });
    expect(meter.getAttribute("aria-valuenow")).toBe("15");
    expect(meter.classList.contains("material-well")).toBe(true);
    expect(screen.getByText("25%").classList.contains("material-thumb")).toBe(true);
    expect(
      meter.querySelector("circle:last-child")?.getAttribute("stroke-dashoffset"),
    ).toBe("0.75");
    expect(screen.getByText("25%").getAttribute("aria-hidden")).toBe("true");
    expect(task.querySelector(".stroke-primary")?.getAttribute("stroke-dashoffset")).toBe(
      "0",
    );
    expect(meter.querySelector(".stroke-primary")).toBeNull();
  });

  it("shows a partial waiting arc with no fake value, then clears the cap at zero", () => {
    const { rerender } = render(
      <Progress shape="ring" value={null} aria-label="Upload" />,
    );
    const task = screen.getByRole("progressbar");
    expect(task.hasAttribute("aria-valuenow")).toBe(false);
    expect(task.querySelector("circle:last-child")?.getAttribute("class")).toContain(
      "motion-safe:animate-spin",
    );
    rerender(<Progress shape="ring" value={0} aria-label="Upload" />);
    expect(task.querySelector("circle:last-child")?.getAttribute("stroke-linecap")).toBe(
      "butt",
    );
    expect(task.getAttribute("aria-valuenow")).toBe("0");
  });
});

describe("avatar disclosure", () => {
  const faces = [
    <Avatar key="a" name="Ada" status={{ label: "Speaking", icon: <i /> }} />,
    <Avatar key="b" name="Bo" status={{ label: "Online", tone: "success" }} />,
    <Avatar key="c" name="Cy" />,
  ];
  it("announces statuses and toggles the rest with the keyboard without losing focus", async () => {
    const user = userEvent.setup();
    render(
      <AvatarGroup
        label="People"
        maxVisible={1}
        overflowLabel={(n) => `Show ${n}`}
        collapseLabel="Collapse"
      >
        {faces}
      </AvatarGroup>,
    );
    expect(screen.getByRole("img", { name: "Ada, Speaking" })).toBeTruthy();
    expect(screen.queryByRole("img", { name: /Bo/ })).toBeNull();
    const open = screen.getByRole("button", { name: "Show 2" });
    expect(open.textContent).toBe("+2");
    await user.tab();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("img", { name: "Bo, Online" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Collapse" })).toBe(document.activeElement);
    await user.keyboard(" ");
    expect(open.getAttribute("aria-expanded")).toBe("false");
  });
  it("allows a parent to control disclosure and hides the button when everyone fits", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    const { rerender } = render(
      <AvatarGroup
        label="People"
        maxVisible={2}
        expanded={false}
        onExpandedChange={change}
      >
        {faces}
      </AvatarGroup>,
    );
    await user.click(screen.getByRole("button"));
    expect(change).toHaveBeenCalledWith(true);
    expect(screen.queryByRole("img", { name: "Cy" })).toBeNull();
    rerender(
      <AvatarGroup label="People" maxVisible={3}>
        {faces}
      </AvatarGroup>,
    );
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("vertical sliders", () => {
  it("supports keys and fills from the bottom, including the wide icon style", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Slider
        aria-label="Volume"
        orientation="vertical"
        icon={<i />}
        defaultValue={25}
      />,
    );
    const thumb = screen.getByRole("slider", { name: "Volume" }) as HTMLInputElement;
    expect(thumb.getAttribute("aria-orientation")).toBe("vertical");
    expect(thumb.closest(".material-thumb")?.querySelector("i")).toBeTruthy();
    expect(container.querySelectorAll("i")).toHaveLength(1);
    const indicator = container.querySelector<HTMLElement>(".material-bar")!;
    expect(indicator.style.height).toBe("25%");
    await user.tab();
    await user.keyboard("{ArrowUp}");
    expect(thumb.value).toBe("26");
    await user.keyboard("{Home}");
    expect(indicator.style.height).toBe("0%");
    await user.keyboard("{End}");
    expect(indicator.style.height).toBe("100%");
  });
  it("keeps both independently named thumbs in a vertical range", () => {
    render(
      <Slider
        orientation="vertical"
        defaultValue={[20, 60]}
        thumbLabels={["Minimum", "Maximum"]}
      />,
    );
    expect(screen.getByRole("slider", { name: "Minimum" })).toBeTruthy();
    expect(screen.getByRole("slider", { name: "Maximum" })).toBeTruthy();
  });
});

describe("AnimatedNumber", () => {
  it("announces the current localized figure independently of animating digits", () => {
    const { container, rerender } = render(
      <AnimatedNumber value={1234.5} locale="de-DE" />,
    );
    expect(container.querySelector(".sr-only")?.textContent).toBe("1.234,5");
    rerender(<AnimatedNumber value={0.38} format={{ style: "percent" }} />);
    expect(container.querySelector(".sr-only")?.textContent).toBe("38%");
    expect(container.querySelectorAll("[aria-hidden=true]")).toHaveLength(1);
  });
  it("shows the new formatted text immediately when reduced motion is on", () => {
    vi.stubGlobal("matchMedia", () => ({
      matches: true,
      addEventListener() {},
      removeEventListener() {},
    }));
    const { container, rerender } = render(<AnimatedNumber value={999} />);
    rerender(<AnimatedNumber value={1000} />);
    const visible = container.querySelector("[aria-hidden=true]")!;
    expect(visible.textContent).toBe("1,000");
    expect(visible.childElementCount).toBe(0);
  });
});
