import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Carousel,
  DataTable,
  ResizablePanels,
  Stat,
  Stepper,
  TagInput,
  Timeline,
  TreeView,
} from "../src/ui/workspace.js";
import { DateRangePicker } from "../src/ui/calendar.js";

afterEach(cleanup);

describe("DataTable", () => {
  const records = [
    { name: "Eli", seats: 10 },
    { name: "Ada", seats: 2 },
    { name: "Mika", seats: 18 },
  ];
  const labels = {
    table: "Projects",
    filter: "Search",
    empty: "No projects",
    previous: "Previous",
    next: "Next",
    summary: (page: number, pages: number, count: number) =>
      `${page} / ${pages} · ${count}`,
  };
  const columns = [
    { id: "name", label: "Name", value: (row: (typeof records)[number]) => row.name },
    { id: "seats", label: "Seats", value: (row: (typeof records)[number]) => row.seats },
  ];
  it("sorts raw numbers, searches every column and resets pagination without mutating the input", async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        rows={records}
        labels={labels}
        rowId={(row) => row.name}
        pageSize={2}
        columns={columns}
      />,
    );
    const button = screen.getByRole("button", { name: "Seats" });
    const first = () =>
      within(screen.getAllByRole("row")[1]).getAllByRole("cell")[0].textContent;
    await user.click(button);
    expect(first()).toBe("Ada");
    expect(button.closest("th")?.getAttribute("aria-sort")).toBe("ascending");
    await user.click(button);
    expect(first()).toBe("Mika");
    await user.click(button);
    expect(first()).toBe("Eli");
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByRole("status").textContent).toBe("2 / 2 · 3");
    const filter = screen.getByRole("searchbox");
    await user.type(filter, "dA");
    expect(first()).toBe("Ada");
    expect(screen.getByRole("status").textContent).toBe("1 / 1 · 1");
    await user.type(filter, "!");
    expect(screen.getByText("No projects")).toBeTruthy();
    expect(records.map((row) => row.name)).toEqual(["Eli", "Ada", "Mika"]);
  });
  it("selects a page, keeps other page selections and only passes existing rows to actions", async () => {
    const user = userEvent.setup();
    const receive = vi.fn();
    function table(rows: typeof records) {
      return (
        <DataTable
          rows={rows}
          labels={labels}
          rowId={(row) => row.name}
          pageSize={2}
          columns={columns}
          selection={{
            pageLabel: "This page",
            rowLabel: (row) => row.name,
            actions: (list, clear) => (
              <button
                onClick={() => {
                  receive(list);
                  clear();
                }}
              >
                Save {list.length}
              </button>
            ),
          }}
        />
      );
    }
    const app = render(table(records));
    await user.click(screen.getByRole("checkbox", { name: "Ada" }));
    expect(
      screen.getByRole("checkbox", { name: "This page" }).getAttribute("aria-checked"),
    ).toBe("mixed");
    await user.click(screen.getByRole("checkbox", { name: "This page" }));
    await user.click(screen.getByRole("button", { name: "Next" }));
    await user.click(screen.getByRole("checkbox", { name: "Mika" }));
    expect(screen.getByText("Save 3")).toBeTruthy();
    app.rerender(table(records.slice(1)));
    await user.click(screen.getByText("Save 2"));
    expect(receive).toHaveBeenCalledWith(records.slice(1));
    expect(screen.getByText("Save 0")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("1 / 1 · 2");
  });
  it("leaves a controlled query unchanged until the caller accepts the next state", async () => {
    const change = vi.fn();
    const state = { page: 1, sort: null, query: "", selected: [] };
    render(
      <DataTable
        rows={records}
        labels={labels}
        rowId={(row) => row.name}
        columns={columns}
        state={state}
        onStateChange={change}
      />,
    );
    const input = screen.getByRole<HTMLInputElement>("searchbox");
    fireEvent.change(input, { target: { value: "M" } });
    expect(change).toHaveBeenCalledWith({ ...state, query: "M" });
    expect(input.value).toBe("");
  });
});

describe("DateRangePicker", () => {
  it("does not commit a partial range, dismisses drafts and normalizes reverse clicks", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    const day = (n: number) => new Date(2026, 10, n);
    render(
      <DateRangePicker
        label="Period"
        placeholder="Select"
        onValueChange={change}
        defaultValue={{ from: day(2), to: day(8) }}
        format={(value) => String(value.getDate())}
      />,
    );
    const trigger = screen.getByRole("button", { name: /Period/ });
    await user.click(trigger);
    await user.click(await screen.findByRole("button", { name: /November 12th, 2026/ }));
    expect(change).not.toHaveBeenCalled();
    await user.keyboard("{Escape}");
    expect(trigger.textContent).toBe("2 – 8");
    await user.click(trigger);
    await user.click(await screen.findByRole("button", { name: /November 20th, 2026/ }));
    expect(change).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: /November 14th, 2026/ }));
    expect(change).toHaveBeenCalledWith({ from: day(14), to: day(20) });
    expect(trigger.textContent).toBe("14 – 20");
  });
});

describe("TagInput", () => {
  it("respects composition, deduplicates pasted values and serializes one field per tag", async () => {
    const user = userEvent.setup();
    render(
      <form aria-label="Tags">
        <TagInput name="topics" label="Topic" removeLabel={(tag) => "Remove " + tag} />
      </form>,
    );
    const input = screen.getByRole("textbox");
    await user.type(input, "设计");
    fireEvent.keyDown(input, { key: "Enter", isComposing: true });
    expect(screen.queryByRole("button")).toBeNull();
    await user.keyboard("{Enter}");
    await user.paste("设计， Docs , UI\nDocs");
    const form = screen.getByRole<HTMLFormElement>("form");
    expect(new FormData(form).getAll("topics")).toEqual(["设计", "Docs", "UI"]);
    await user.keyboard("{Backspace}");
    await user.click(screen.getByRole("button", { name: "Remove Docs" }));
    expect(document.activeElement).toBe(input);
    expect(new FormData(form).getAll("topics")).toEqual(["设计"]);
  });
});

describe("TreeView", () => {
  it("navigates only visible rows and keeps selection apart from focus", async () => {
    const user = userEvent.setup();
    const pick = vi.fn();
    render(
      <TreeView
        label="Files"
        items={[
          {
            id: "root",
            label: "Source",
            children: [
              { id: "code", label: "App.tsx" },
              { id: "style", label: "Theme.css" },
            ],
          },
          { id: "read", label: "Readme" },
        ]}
        onValueChange={pick}
      />,
    );
    const row = (name: string) => screen.getByRole("treeitem", { name });
    await user.tab();
    expect(document.activeElement).toBe(row("Source"));
    await user.keyboard("{ArrowRight}{ArrowRight}");
    expect(document.activeElement).toBe(row("App.tsx"));
    expect(row("App.tsx").getAttribute("aria-level")).toBe("2");
    expect(row("App.tsx").getAttribute("aria-setsize")).toBe("2");
    expect(row("Theme.css").getAttribute("aria-posinset")).toBe("2");
    await user.keyboard("t");
    expect(document.activeElement).toBe(row("Theme.css"));
    expect(pick).not.toHaveBeenCalled();
    await user.keyboard("{Enter}");
    expect(row("Theme.css").getAttribute("aria-selected")).toBe("true");
    await user.keyboard("{ArrowLeft}{ArrowLeft}{ArrowDown}");
    expect(document.activeElement).toBe(row("Readme"));
    expect(screen.queryByText("Theme.css")).toBeNull();
    expect(
      screen.getAllByRole("treeitem").filter((item) => item.tabIndex === 0),
    ).toHaveLength(1);
  });
});

describe("ResizablePanels", () => {
  it("uses the correct axis and clamps keyboard resizing to the declared limits", async () => {
    const user = userEvent.setup();
    render(
      <ResizablePanels label="Editor" min={20} max={75} orientation="vertical">
        <p>Draft</p>
        <p>Notes</p>
      </ResizablePanels>,
    );
    await user.tab();
    const split = screen.getByRole("separator", { name: "Editor" });
    expect(split.getAttribute("aria-orientation")).toBe("horizontal");
    await user.keyboard("{Shift>}{ArrowDown}{/Shift}{ArrowRight}");
    expect(split.getAttribute("aria-valuenow")).toBe("60");
    await user.keyboard("{Home}{ArrowUp}");
    expect(split.getAttribute("aria-valuenow")).toBe("20");
    await user.keyboard("{End}{ArrowDown}");
    expect(split.getAttribute("aria-valuenow")).toBe("75");
  });
});

describe("Carousel", () => {
  it("wraps manually, announces the current item and leaves arrow keys alone in editable children", async () => {
    const user = userEvent.setup();
    const labels = {
      region: "Examples",
      previous: "Previous",
      next: "Next",
      position: (n: number, total: number) => n + " / " + total,
    };
    render(
      <Carousel
        slides={["Notes", <input aria-label="Edit" key="edit" />, "Review"]}
        labels={labels}
      />,
    );
    await user.tab();
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("status").textContent).toBe("3 / 3");
    expect(screen.queryByRole("textbox")).toBeNull();
    await user.keyboard("{Home}{ArrowRight}{Tab}{ArrowRight}");
    expect(document.activeElement).toBe(screen.getByRole("textbox"));
    await user.click(screen.getByRole("button", { name: "Previous" }));
    expect(screen.getByText("Notes")).toBeTruthy();
  });
});

describe("Activity displays", () => {
  it("marks the current step, disables blocked steps and preserves text in a timeline and a statistic", async () => {
    const user = userEvent.setup();
    const pick = vi.fn();
    render(
      <>
        <Stepper
          label="Review"
          value="b"
          onValueChange={pick}
          items={[
            { id: "a", label: "Draft" },
            { id: "b", label: "Review" },
            { id: "c", label: "Send", disabled: true },
          ]}
        />
        <Timeline
          label="Activity"
          items={[{ id: "one", title: "Changes saved", time: "13:24", tone: "success" }]}
        />
        <Stat label="Seats" value={0} detail="No seats used" />
      </>,
    );
    expect(
      screen.getByRole("button", { name: "Review" }).getAttribute("aria-current"),
    ).toBe("step");
    await user.click(screen.getByRole("button", { name: "Send" }));
    await user.click(screen.getByRole("button", { name: "Draft" }));
    expect(pick).toHaveBeenCalledTimes(1);
    expect(pick).toHaveBeenCalledWith("a");
    expect(
      within(screen.getByRole("list", { name: "Activity" })).getByText("Changes saved"),
    ).toBeTruthy();
    expect(screen.getByText("Seats").tagName).toBe("DT");
    expect(screen.getByText("0").tagName).toBe("DD");
  });
});
