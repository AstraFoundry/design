"use client";

import { Children, type ReactNode } from "react";
import {
  Message,
  MessageBubble,
  MessageBubbleContent,
  MessageContent,
  MessageFooter,
  MessageHeader,
  MessageTyping,
} from "../beui/components/agents/message.js";
import { cn } from "../lib/cn.js";
import { ActorAvatar, type ActorKind } from "./actor-avatar.js";
import { Avatar } from "./display.js";

export interface ChatMessageProps {
  name: string;
  kind: ActorKind;
  /** A portrait for either side of the conversation, including the viewer. */
  avatarSrc?: string;
  /** Agent role shown next to the name. */
  role?: string;
  /** Messages from the viewer align to the end. */
  own?: boolean;
  /** Use plain for long answers or embedded tools. Defaults to a bubble. */
  variant?: "bubble" | "plain";
  animateIn?: boolean;
  children?: ReactNode;
  /** Shows a typing indicator with this label until the first content arrives. */
  typingLabel?: string;
  /** Activity, plans or tool output below the message. */
  after?: ReactNode;
  /** Controls below the message and its related activity. */
  actions?: ReactNode;
}

/** One turn in a conversation. */
export function ChatMessage({
  name,
  kind,
  avatarSrc,
  role,
  own = false,
  variant = "bubble",
  animateIn = true,
  children,
  typingLabel,
  after,
  actions,
}: ChatMessageProps) {
  const plain = variant === "plain";
  const hasContent = Children.toArray(children).some((child) => child !== "");
  const text = cn(
    "text-pretty [overflow-wrap:anywhere]",
    typeof children === "string" && "whitespace-pre-wrap",
  );
  const avatar = avatarSrc ? (
    <Avatar
      aria-hidden
      name={name}
      src={avatarSrc}
      className={cn(!plain && (own ? "mt-1.5" : "mt-7"))}
    />
  ) : own ? null : (
    <ActorAvatar
      name={name}
      kind={kind}
      size="sm"
      className={plain ? undefined : "mt-5"}
    />
  );

  let body: ReactNode;
  if (!hasContent) {
    body = typingLabel && (
      <MessageTyping label={typingLabel} className="text-muted-foreground" />
    );
  } else if (plain) {
    body = (
      <div
        className={cn(
          "max-w-full text-sm leading-6 text-foreground [&>p+p]:mt-2 [&>pre]:overflow-x-auto",
          "[&_a:not([class])]:underline [&_a:not([class])]:underline-offset-4",
          !own && "w-full",
          text,
        )}
      >
        {children}
      </div>
    );
  } else {
    body = (
      <MessageBubble variant={own ? "solid" : "soft"} animateIn={animateIn}>
        <MessageBubbleContent className={cn("max-w-[92%]", text)}>
          {children}
        </MessageBubbleContent>
      </MessageBubble>
    );
  }

  return (
    <Message
      from={own ? "user" : "assistant"}
      animateIn={animateIn}
      aria-label={name}
      className="min-w-0"
    >
      {(!plain || own) && avatar}
      <MessageContent>
        {own ? null : (
          <MessageHeader className={cn("w-full text-xs", plain && "px-0")}>
            {plain && avatar}
            <span title={name} className="truncate font-medium text-foreground">
              {name}
            </span>
            {role ? (
              <span title={role} className="max-w-3/5 shrink-0 truncate">
                {role}
              </span>
            ) : null}
          </MessageHeader>
        )}
        {body}
        {after ? (
          <div className={cn("w-full", !plain && "max-w-[92%]")}>{after}</div>
        ) : null}
        {actions ? (
          <MessageFooter className="max-w-full flex-wrap px-0 text-xs">
            {actions}
          </MessageFooter>
        ) : null}
      </MessageContent>
    </Message>
  );
}
