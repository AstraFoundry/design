import { cleanup, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  AgentApproval,
  AgentStep,
  AgentTrace,
  type AgentDecision,
} from "../src/ui/index.js";

afterEach(cleanup);

describe("agent trace", () => {
  it("names the run and exposes each step's current status without adding empty controls", () => {
    render(
      <AgentTrace label="发布">
        <AgentStep title="检查" status="success" statusLabel="通过" meta="1.4 s" />
        <AgentStep title="写入" status="pending" statusLabel="等待确认">
          {false}
        </AgentStep>
      </AgentTrace>,
    );
    const trace = within(screen.getByRole("list", { name: "发布" }));
    expect(trace.getAllByRole("listitem")).toHaveLength(2);
    expect(trace.getByRole("status", { name: "检查" }).textContent).toBe("通过");
    expect(trace.getByRole("status", { name: "写入" }).textContent).toBe("等待确认");
    expect(trace.getByText("1.4 s")).toBeTruthy();
    expect(trace.queryByRole("button")).toBeNull();
  });

  it("keeps the reader's disclosure open when the tool finishes", async () => {
    const user = userEvent.setup();
    const run = (failed: boolean) => (
      <AgentTrace label="Build">
        <AgentStep
          title="Run tests"
          status={failed ? "error" : "running"}
          statusLabel={failed ? "Failed" : "Running"}
        >
          <code>{failed ? "1 failed" : "2 passed"}</code>
        </AgentStep>
      </AgentTrace>
    );
    const { rerender } = render(run(false));
    const trigger = screen.getByRole("button", { name: "Run tests" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    await user.tab();
    await user.keyboard("{Enter}");
    expect(screen.getByText("2 passed")).toBeTruthy();
    rerender(run(true));
    expect(screen.getByRole("status").textContent).toBe("Failed");
    expect(screen.getByText("1 failed")).toBeTruthy();
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    await user.keyboard(" ");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("allows a parent to control the output", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(
      <AgentTrace label="Release">
        <AgentStep
          title="Deploy"
          status="cancelled"
          statusLabel="Cancelled"
          open
          onOpenChange={change}
        >
          No changes made.
        </AgentStep>
      </AgentTrace>,
    );
    const trigger = screen.getByRole("button", { name: "Deploy" });
    await user.click(trigger);
    expect(change).toHaveBeenCalledWith(false);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
  });
});

describe("agent approval", () => {
  const labels = { title: "写入文件？", approveLabel: "允许", rejectLabel: "拒绝" };

  it.each(["approve", "reject"] as const)(
    "guards both actions while %s is pending",
    async (decision) => {
      const user = userEvent.setup();
      const onDecision = vi.fn();
      const request = (pending?: AgentDecision) => (
        <AgentApproval {...labels} onDecision={onDecision} pending={pending}>
          README.md
        </AgentApproval>
      );
      const { rerender } = render(request());
      const group = within(screen.getByRole("group", { name: labels.title }));
      expect(group.getByText("README.md")).toBeTruthy();
      const approve = group.getByRole("button", { name: labels.approveLabel });
      const reject = group.getByRole("button", { name: labels.rejectLabel });
      const selected = decision === "approve" ? approve : reject;
      await user.click(selected);
      expect(onDecision).toHaveBeenCalledWith(decision);
      rerender(request(decision));
      expect(document.activeElement).toBe(selected);
      expect(selected.getAttribute("aria-busy")).toBe("true");
      await user.keyboard("{Enter}");
      await user.click(reject);
      await user.click(approve);
      expect(onDecision).toHaveBeenCalledTimes(1);
    },
  );

  it("disables both choices when the request expires", () => {
    render(<AgentApproval {...labels} onDecision={vi.fn()} disabled />);
    for (const button of screen.getAllByRole("button")) {
      expect(button.hasAttribute("disabled")).toBe(true);
    }
  });
});
