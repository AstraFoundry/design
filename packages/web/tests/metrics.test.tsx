import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { StrictMode, useState } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DateStrip } from "../src/ui/date-strip.js";
import { Dial } from "../src/ui/dial.js";
import {
  Countdown,
  DotMatrixChart,
  MiniBarChart,
  Sparkline,
  formatCountdown,
} from "../src/ui/metrics.js";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("compact charts", () => {
  it("keeps a readable summary when all samples are missing", () => {
    render(
      <>
        <Sparkline label="Heart rate" values={[null, NaN, Infinity]} empty="No reading" />
        <DotMatrixChart label="Revenue" values={[]} />
        <MiniBarChart label="Focus" items={[]} />
      </>,
    );
    expect(screen.getByRole("img", { name: "Heart rate" }).textContent).toBe(
      "No reading",
    );
    expect(
      screen.getByRole("img", { name: "Revenue" }).querySelector("circle"),
    ).toBeNull();
    expect(screen.getByRole("group", { name: "Focus" }).childElementCount).toBe(0);
  });

  it("keeps gaps open and does not mark a missing last value as live", () => {
    const { rerender } = render(
      <Sparkline label="BPM" values={[70, 72, null, 73, 75, null]} area endPoint />,
    );
    const chart = screen.getByRole("img", { name: "BPM" });
    expect(chart.querySelectorAll('path[fill="none"]')).toHaveLength(2);
    expect(chart.querySelectorAll('path[fill="var(--flat-face-hover)"]')).toHaveLength(2);
    expect(chart.querySelector("[data-endpoint]")).toBeNull();
    rerender(<Sparkline label="BPM" values={[70]} endPoint />);
    expect(chart.querySelector("[data-endpoint]")?.getAttribute("cx")).toBe("100");
    expect(chart.innerHTML).not.toMatch(/NaN|Infinity/);
  });

  it("clips outliers to a fixed domain and fills areas with the flat face token", () => {
    render(
      <>
        <Sparkline label="First" values={[-5, 30]} domain={[0, 20]} area />
        <Sparkline label="Second" values={[8, 8]} area />
      </>,
    );
    const [first, second] = screen.getAllByRole("img");
    expect(first.querySelector('path[fill="none"]')?.getAttribute("d")).toBe(
      "M3 46 L197 4",
    );
    for (const chart of [first, second]) {
      expect(chart.querySelector("linearGradient")).toBeNull();
      expect(chart.querySelector('path[fill="var(--flat-face-hover)"]')).toBeTruthy();
    }
    expect(second.innerHTML).not.toMatch(/NaN|Infinity/);
  });

  it("caps matrix rows, mutes older columns and skips nonnumeric samples", () => {
    render(
      <DotMatrixChart
        label="Weekly revenue"
        values={[-4, NaN, 50, 150]}
        rows={100}
        max={100}
        mutedUntil={2}
      />,
    );
    const columns = screen.getByRole("img").querySelectorAll("g");
    expect([...columns].map((column) => column.childElementCount)).toEqual([
      0, 0, 32, 64,
    ]);
    expect(Number(columns[0].getAttribute("opacity"))).toBeLessThan(1);
    expect(columns[2].getAttribute("opacity")).toBe("1");
  });

  it("uses static bar descriptions until the owner makes bars selectable", async () => {
    const user = userEvent.setup();
    const select = vi.fn();
    const items = [
      { label: "Mon", value: 30, valueText: "30 minutes", caption: "M" },
      { label: "Tue", value: 60, valueText: "1 hour", caption: "T" },
    ];
    const { rerender } = render(<MiniBarChart label="Focus" items={items} />);
    expect(screen.getByRole("img", { name: "Mon 30 minutes" }).textContent).toBe("M");
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<MiniBarChart label="Focus" items={items} selected={0} onSelect={select} />);
    const tuesday = screen.getByRole("button", { name: "Tue 1 hour" });
    await user.tab();
    await user.tab();
    await user.keyboard("{Enter}");
    expect(select).toHaveBeenCalledWith(1);
    expect(tuesday.getAttribute("aria-pressed")).toBe("false");
    rerender(<MiniBarChart label="Focus" items={items} selected={1} onSelect={select} />);
    expect(tuesday.getAttribute("aria-pressed")).toBe("true");
  });
});

describe("Countdown", () => {
  it("rounds partial seconds up, keeps total hours and never displays negative time", () => {
    expect(formatCountdown(3599.01)).toBe("01:00:00");
    expect(formatCountdown(25 * 3600 + 61)).toBe("25:01:01");
    expect(formatCountdown(-1)).toBe("00:00:00");
    expect(formatCountdown(NaN)).toBe("00:00:00");
  });

  it("renders a stable server placeholder and leaves invalid deadlines unscheduled", () => {
    vi.useFakeTimers();
    expect(
      renderToString(<Countdown label="Launch" deadline={Date.now() + 1000} />),
    ).toContain("--:--:--");
    const done = vi.fn();
    render(<Countdown label="Launch" deadline={Infinity} onComplete={done} />);
    expect(screen.getByRole("timer", { name: "Launch" }).textContent).toBe("--:--:--");
    expect(vi.getTimerCount()).toBe(0);
    expect(done).not.toHaveBeenCalled();
  });

  it("ticks at the deadline's boundaries, resyncs after sleep and completes only once", () => {
    vi.useFakeTimers();
    vi.setSystemTime(10000);
    const complete = vi.fn();
    render(
      <StrictMode>
        <Countdown label="Launch" deadline={12100} onComplete={complete} />
      </StrictMode>,
    );
    const timer = screen.getByRole("timer", { name: "Launch" });
    expect(timer.textContent).toBe("00:00:03");
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(timer.textContent).toBe("00:00:02");
    vi.setSystemTime(20000);
    fireEvent(document, new Event("visibilitychange"));
    fireEvent(document, new Event("visibilitychange"));
    expect(timer.textContent).toBe("00:00:00");
    expect(complete).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("reschedules a new deadline, accepts custom formatting and cancels on unmount", () => {
    vi.useFakeTimers();
    vi.setSystemTime(0);
    const done = vi.fn();
    const { rerender, unmount } = render(
      <Countdown label="Close" deadline={1000} onComplete={done} />,
    );
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(done).toHaveBeenCalledTimes(1);
    rerender(
      <Countdown
        label="Close"
        deadline={3000}
        format={(seconds) => `${seconds} s`}
        onComplete={done}
      />,
    );
    expect(screen.getByRole("timer").textContent).toBe("2 s");
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(done).toHaveBeenCalledTimes(2);
    rerender(<Countdown label="Close" deadline={6000} onComplete={done} />);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
    vi.setSystemTime(7000);
    fireEvent(document, new Event("visibilitychange"));
    expect(done).toHaveBeenCalledTimes(2);
  });
});

describe("Dial", () => {
  it("exposes a formatted slider and waits for controlled updates", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    const props = {
      label: "Temperature",
      min: 10,
      max: 40,
      step: 0.5,
      onValueChange: change,
      format: (n: number) => `${n}°C`,
    };
    const { rerender } = render(<Dial {...props} value={15} />);
    const dial = screen.getByRole("slider", { name: "Temperature" });
    await user.tab();
    expect(document.activeElement).toBe(dial);
    expect(dial.querySelector(".material-well .material-thumb")?.textContent).toBe(
      "15°C",
    );
    await user.keyboard("{ArrowRight}{ArrowDown}{PageUp}{PageDown}{Home}{End}");
    expect(change.mock.calls.map(([n]) => n)).toEqual([15.5, 14.5, 20, 10, 10, 40]);
    expect(dial.getAttribute("aria-valuenow")).toBe("15");
    rerender(<Dial {...props} value={45} />);
    expect(dial.getAttribute("aria-valuetext")).toBe("40°C");
    await user.keyboard("{ArrowUp}");
    expect(change).toHaveBeenCalledTimes(6);
  });

  it("maps captured pointer positions, ignoring the center and secondary button", () => {
    const change = vi.fn();
    render(<Dial label="Volume" value={20} onValueChange={change} />);
    const dial = screen.getByRole("slider");
    vi.spyOn(dial, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 120, 120));
    const capture = vi.fn();
    Object.assign(dial, {
      setPointerCapture: capture,
      hasPointerCapture: (id: number) => id === 1,
    });
    fireEvent.pointerDown(dial, { pointerId: 1, button: 2, clientX: 60, clientY: 0 });
    expect(capture).not.toHaveBeenCalled();
    fireEvent.pointerDown(dial, { pointerId: 1, button: 0, clientX: 60, clientY: 0 });
    expect(capture).toHaveBeenCalledWith(1);
    fireEvent.pointerMove(dial, { pointerId: 1, clientX: 60, clientY: 60 });
    fireEvent.pointerMove(dial, { pointerId: 2, clientX: 120, clientY: 60 });
    fireEvent.pointerMove(dial, { pointerId: 1, clientX: 65, clientY: 110 });
    fireEvent.pointerMove(dial, { pointerId: 1, clientX: 55, clientY: 110 });
    expect(change.mock.calls.map(([n]) => n)).toEqual([50, 100, 0]);
  });

  it("locks disabled and degenerate ranges", () => {
    const change = vi.fn();
    render(
      <>
        <Dial label="A" value={4} disabled onValueChange={change} />
        <Dial label="B" value={4} min={4} max={4} onValueChange={change} />
        <Dial label="C" value={4} step={0} onValueChange={change} />
        <Dial label="D" value={NaN} onValueChange={change} />
        <Dial label="E" value={3} step={NaN} onValueChange={change} />
      </>,
    );
    for (const dial of screen.getAllByRole("slider")) {
      expect(dial.tabIndex).toBe(-1);
      expect(dial.innerHTML).not.toMatch(/NaN|Infinity/);
      expect(dial.getAttribute("aria-disabled")).toBe("true");
      fireEvent.keyDown(dial, { key: "ArrowUp" });
    }
    expect(change).not.toHaveBeenCalled();
  });
});

describe("DateStrip", () => {
  it("omits invalid date windows before formatting or allocating rows", () => {
    const props = { label: "Days", start: new Date(2026, 1, 2), onValueChange: vi.fn() };
    const { container, rerender } = render(
      <DateStrip {...props} start={new Date(NaN)} />,
    );
    expect(container.childElementCount).toBe(0);
    for (const count of [Infinity, NaN, 0, -1, 1.5, Number.MAX_SAFE_INTEGER]) {
      rerender(<DateStrip {...props} count={count} />);
      expect(container.childElementCount).toBe(0);
    }
    rerender(<DateStrip {...props} count={1} locale="zh-CN" />);
    expect(screen.getByRole("radio").lastElementChild?.textContent).toBe("02");
  });

  it("crosses a leap day, skips disabled dates and keeps one tab stop", async () => {
    const user = userEvent.setup();
    const start = new Date(2024, 1, 28, 16);
    function Days() {
      const [value, setValue] = useState(start);
      return (
        <DateStrip
          label="Delivery"
          locale="en-US"
          start={start}
          count={4}
          value={value}
          onValueChange={setValue}
          disabled={(day) => day.getDate() === 1}
        />
      );
    }
    render(<Days />);
    const buttons = within(
      screen.getByRole("radiogroup", { name: "Delivery" }),
    ).getAllByRole("radio");
    expect(buttons.map((el) => el.tabIndex)).toEqual([0, -1, -1, -1]);
    expect(buttons[1].getAttribute("aria-label")).toBe("Thursday, February 29, 2024");
    await user.tab();
    await user.keyboard("{ArrowRight}");
    expect(buttons[1].getAttribute("aria-checked")).toBe("true");
    const face = screen
      .getByRole("radiogroup")
      .querySelector<HTMLElement>(".material-well .segment-thumb");
    expect(face?.style.getPropertyValue("--index")).toBe("1");
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(buttons[3]);
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(buttons[0]);
    await user.keyboard("{End}");
    expect(buttons[3].getAttribute("aria-checked")).toBe("true");
    await user.keyboard("{Home}");
    expect(buttons[0].getAttribute("aria-checked")).toBe("true");
    expect(start.getHours()).toBe(16);
  });

  it("supports local names, controlled click selection and an entirely disabled week", async () => {
    const user = userEvent.setup();
    const start = new Date(2026, 11, 31);
    const change = vi.fn();
    const props = { label: "日期", locale: "zh-CN", start, onValueChange: change };
    const { rerender } = render(<DateStrip {...props} />);
    expect(screen.getAllByRole("radio")).toHaveLength(7);
    const day = screen.getByRole("radio", { name: /2027年1月1日/ });
    await user.click(day);
    expect(change).toHaveBeenCalledWith(new Date(2027, 0, 1));
    expect(day.getAttribute("aria-checked")).toBe("false");
    rerender(<DateStrip {...props} disabled={() => true} />);
    expect(screen.getAllByRole("radio").every((el) => el.tabIndex === -1)).toBe(true);
    await user.click(day);
    expect(change).toHaveBeenCalledTimes(1);
  });
});
