"use client";

import { Alert, AlertDescription, AlertTitle } from "@astrafoundry/design/ui";

export default function AlertTonesZh() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Alert tone="info">
        <AlertTitle>周日计划维护</AlertTitle>
        <AlertDescription>同步服务将于 UTC 02:00 至 02:30 暂停。</AlertDescription>
      </Alert>
      <Alert tone="success">
        <AlertTitle>域名已验证</AlertTitle>
        <AlertDescription>acme.dev 已指向当前工作区。</AlertDescription>
      </Alert>
      <Alert tone="danger">
        <AlertTitle>付款失败</AlertTitle>
        <AlertDescription>请更新绑定银行卡以保留当前套餐。</AlertDescription>
      </Alert>
    </div>
  );
}
