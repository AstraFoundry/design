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

const items = ["相机", "三脚架", "备用电池"];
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
              重新开始
            </Button>
          )
        }
      >
        <AgentTrace label="整理器材清单" className="mb-4">
          <AgentStep title="读取拍摄计划" status="success" statusLabel="已完成">
            清晨 6:30 在湖边拍摄日出，需要长曝光。
          </AgentStep>
          <AgentStep title="选择器材" status="success" statusLabel="已完成" defaultOpen>
            {items.join("、")}
          </AgentStep>
          <AgentStep
            title="导出 Markdown"
            status={decision ? (approved ? "success" : "cancelled") : "pending"}
            statusLabel={decision ? (approved ? "已就绪" : "已跳过") : "待确认"}
          />
        </AgentTrace>
        {decision ? (
          approved ? (
            <LinkButton
              size="sm"
              href={`data:text/markdown;charset=utf-8,${encodeURIComponent(checklist)}`}
              download="器材清单.md"
            >
              <Download aria-hidden />
              下载器材清单.md
            </LinkButton>
          ) : (
            <p>未生成文件。</p>
          )
        ) : (
          <AgentApproval
            title="生成器材清单.md？"
            approveLabel="生成文件"
            rejectLabel="跳过"
            onDecision={setDecision}
          >
            文件只包含清单中的物品。
          </AgentApproval>
        )}
      </ChatMessage>
    </div>
  );
}
