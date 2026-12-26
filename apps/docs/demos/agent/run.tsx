"use client";

import {
  AgentApproval,
  AgentStep,
  AgentTrace,
  Button,
  ChatMessage,
  LinkButton,
  type AgentDecision,
} from "@astrafoundry/design/ui";
import { Download } from "@astrafoundry/icons/download";
import { useState } from "react";
import { ren } from "@/lib/avatars/portraits";

const items = ["Camera", "Tripod", "Spare battery"];
const checklist = items.map((item) => `- [ ] ${item}`).join("\n");

export default function ExportList() {
  const [decision, setDecision] = useState<AgentDecision>();
  const approved = decision === "approve";

  return (
    <div className="w-full min-w-0 max-w-lg">
      <ChatMessage
        name="Pico"
        avatarSrc={ren.src}
        kind="agent"
        variant="plain"
        animateIn={false}
        actions={
          decision && (
            <Button size="sm" variant="ghost" onClick={() => setDecision(undefined)}>
              Start over
            </Button>
          )
        }
      >
        <AgentTrace label="Prepare a packing list" className="mb-4">
          <AgentStep title="Read shoot plan" status="success" statusLabel="Done">
            Sunrise at the lake, 06:30. Long exposure.
          </AgentStep>
          <AgentStep
            title="Pick equipment"
            status="success"
            statusLabel="Done"
            defaultOpen
          >
            {items.join(", ")}
          </AgentStep>
          <AgentStep
            title="Export as Markdown"
            status={decision ? (approved ? "success" : "cancelled") : "pending"}
            statusLabel={decision ? (approved ? "Ready" : "Skipped") : "Waiting"}
          />
        </AgentTrace>
        {decision ? (
          approved ? (
            <LinkButton
              size="sm"
              href={`data:text/markdown;charset=utf-8,${encodeURIComponent(checklist)}`}
              download="gear.md"
            >
              <Download aria-hidden />
              Download gear.md
            </LinkButton>
          ) : (
            <p>No file created.</p>
          )
        ) : (
          <AgentApproval
            title="Create gear.md?"
            approveLabel="Create file"
            rejectLabel="Skip"
            onDecision={setDecision}
          >
            The file will include only the packing list.
          </AgentApproval>
        )}
      </ChatMessage>
    </div>
  );
}
