"use client";

import {
  AgentApproval,
  AgentStep,
  AgentTrace,
  Button,
  ChatImage,
  ChatImageGroup,
  ChatMessage,
  LinkButton,
  Menu,
  MenuItem,
  MenuPopup,
  MenuTrigger,
  type AgentDecision,
} from "@astrafoundry/design/ui";
import { Download } from "@astrafoundry/icons/download";
import { Plus } from "@astrafoundry/icons/plus";
import { useEffect, useRef, useState } from "react";
import { useDocsLang } from "@/components/lang";
import { mina, ren } from "@/lib/avatars/portraits";
import { imageLabels } from "../chat/labels";
import { exportProof, layout, useCovers, type Cover } from "./proof";

function ProofReview({ covers, zh }: { covers: Cover[]; zh: boolean }) {
  const [decision, setDecision] = useState<AgentDecision>();
  const [result, setResult] = useState<string>();
  const [failed, setFailed] = useState(false);
  const { width, height } = layout(covers);
  const skipped = decision === "reject";
  const saving = decision === "approve" && !result && !failed;
  const statusLabels = {
    pending: zh ? "待确认" : "Waiting",
    running: zh ? "合成中" : "Composing",
    success: zh ? "已就绪" : "Ready",
    cancelled: zh ? "已跳过" : "Skipped",
    error: zh ? "失败" : "Failed",
  };
  let status: keyof typeof statusLabels = "pending";
  if (skipped) status = "cancelled";
  else if (saving) status = "running";
  else if (result) status = "success";
  else if (failed) status = "error";

  useEffect(() => {
    if (decision !== "approve") return;
    let current = true;
    let url: string | undefined;
    exportProof(covers).then(
      (blob) => {
        if (current) {
          url = URL.createObjectURL(blob);
          setResult(url);
        }
      },
      () => {
        if (current) setFailed(true);
      },
    );
    return () => {
      current = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [covers, decision]);

  return (
    <>
      <AgentTrace label={zh ? "制作封面校样" : "Prepare a cover proof"} className="mb-4">
        <AgentStep
          title={zh ? "读取原图尺寸" : "Check originals"}
          status="success"
          statusLabel={zh ? "已完成" : "Done"}
        >
          {covers.map(({ alt, width, height }, i) => (
            <div key={i} className="flex flex-wrap justify-between gap-x-2">
              <span>{alt}</span>
              <span className="tabular-nums">
                {width} × {height}
              </span>
            </div>
          ))}
        </AgentStep>
        <AgentStep
          title={zh ? "等高并排" : "Match heights"}
          status="success"
          statusLabel={`${width} × ${height} px`}
        />
        <AgentStep
          title={zh ? "导出校样" : "Export proof"}
          status={status}
          statusLabel={statusLabels[status]}
        />
      </AgentTrace>
      {result ? (
        <div className="grid justify-items-start gap-3">
          <ChatImage
            src={result}
            alt={zh ? "封面校样" : "Cover proof"}
            labels={zh ? imageLabels : undefined}
            width={width}
            height={height}
            className="max-h-64 [&_img]:object-contain"
            reveal
          />
          <LinkButton size="sm" href={result} download="cover-proof.png">
            <Download aria-hidden />
            {zh ? "下载校样" : "Download proof"}
          </LinkButton>
        </div>
      ) : skipped || failed ? (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setFailed(false);
            setDecision(undefined);
          }}
        >
          {zh ? "重新确认" : "Review again"}
        </Button>
      ) : (
        <AgentApproval
          title={zh ? "导出 cover-proof.png？" : "Export cover-proof.png?"}
          approveLabel={zh ? "合成 PNG" : "Create PNG"}
          rejectLabel={zh ? "跳过" : "Skip"}
          pending={saving ? "approve" : undefined}
          onDecision={setDecision}
        >
          {zh
            ? "原图保留在本机，合成后可以预览和下载。"
            : "The originals stay on this device. Preview the result before downloading."}
        </AgentApproval>
      )}
    </>
  );
}

export default function CoverProof() {
  const zh = useDocsLang() === "zh";
  const input = useRef<HTMLInputElement>(null);
  const { covers, failed, choose } = useCovers(zh);
  const error = zh ? "请选择两张可以打开的图片。" : "Choose two readable images.";

  return (
    <div
      className="w-full min-w-0 max-w-lg space-y-4"
      onDragOver={(event) => {
        if (event.dataTransfer.types.includes("Files")) event.preventDefault();
      }}
      onDrop={(event) => {
        if (event.dataTransfer.files.length) {
          event.preventDefault();
          choose(Array.from(event.dataTransfer.files));
        }
      }}
    >
      <ChatMessage
        name={zh ? "我" : "You"}
        kind="person"
        own
        avatarSrc={mina.src}
        animateIn={false}
        after={
          covers && (
            <ChatImageGroup
              images={covers}
              className="ms-auto max-w-56 items-center [&_button]:max-h-28 [&_img]:object-contain"
              labels={zh ? imageLabels : undefined}
            />
          )
        }
        actions={
          <Menu>
            <input
              type="file"
              multiple
              accept="image/*"
              hidden
              ref={input}
              onChange={(event) => {
                if (event.target.files?.length) choose(Array.from(event.target.files));
                event.target.value = "";
              }}
            />
            <MenuTrigger render={<Button size="sm" variant="ghost" />}>
              <Plus aria-hidden />
              {zh ? "更换图片" : "Change images"}
            </MenuTrigger>
            <MenuPopup align="end">
              <MenuItem onClick={() => input.current?.click()}>
                {zh ? "上传两张图片" : "Upload two images"}
              </MenuItem>
              <MenuItem onClick={() => choose()}>
                {zh ? "使用示例图片" : "Use sample images"}
              </MenuItem>
            </MenuPopup>
          </Menu>
        }
      >
        {zh
          ? "帮我把两张封面并排拼在一起，保留完整画面。"
          : "Put these covers side by side without cropping either one."}
      </ChatMessage>
      <ChatMessage
        name="Pico"
        kind="agent"
        avatarSrc={ren.src}
        variant="plain"
        animateIn={false}
        typingLabel={zh ? "读取图片" : "Reading images"}
      >
        {failed ? (
          <span role="alert">{error}</span>
        ) : covers ? (
          <ProofReview key={covers[0].src} covers={covers} zh={zh} />
        ) : null}
      </ChatMessage>
    </div>
  );
}
