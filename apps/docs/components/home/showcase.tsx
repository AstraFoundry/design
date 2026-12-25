"use client";

import { AlignCenter } from "@astrafoundry/icons/align-center";
import { AlignLeft } from "@astrafoundry/icons/align-left";
import { AlignRight } from "@astrafoundry/icons/align-right";
import { Bell } from "@astrafoundry/icons/bell";
import { Camera } from "@astrafoundry/icons/camera";
import { Command as CommandIcon } from "@astrafoundry/icons/command";
import { Download } from "@astrafoundry/icons/download";
import { Mail } from "@astrafoundry/icons/mail";
import { MoreHorizontal } from "@astrafoundry/icons/more-horizontal";
import { Search } from "@astrafoundry/icons/search";
import { Trash } from "@astrafoundry/icons/trash";
import { Upload } from "@astrafoundry/icons/upload";
import {
  Alert,
  AlertDescription,
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertTitle,
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Card,
  CardDescription,
  CardTitle,
  Checkbox,
  CheckboxGroup,
  Combobox,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  Command,
  CommandCollection,
  CommandGroup,
  CommandGroupLabel,
  CommandItem,
  CommandList,
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  IconButton,
  Input,
  InputGroup,
  InputGroupAddon,
  Kbd,
  Label,
  Menu,
  MenuCheckboxItem,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
  Meter,
  Panel,
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
  Progress,
  Radio,
  RadioGroup,
  Segmented,
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
  Slider,
  Switch,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TabPanel,
  Tabs,
  TabsList,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  useToast,
} from "@astrafoundry/design/ui";
import { useState } from "react";
import { UI } from "@/lib/i18n-ui";
import type { DocsLang } from "@/lib/lang";

type Quality = "sd" | "hd" | "4k";
type Ratio = "portrait" | "landscape" | "square";
type StatusFilter = "all" | "shipped" | "review";

const QUALITY_META: Record<Quality, { dims: string; size: string }> = {
  sd: { dims: "1280×720", size: "18\u00A0MB" },
  hd: { dims: "1920×1080", size: "42\u00A0MB" },
  "4k": { dims: "3840×2160", size: "118\u00A0MB" },
};

const T = {
  zh: {
    tabs: {
      workspace: "工作台",
      forms: "表单",
      overlays: "浮层",
      data: "数据表",
    },
    tabsLabel: "示例分类",
    orientation: "画幅",
    portrait: "纵向",
    landscape: "横向",
    square: "方形",
    capture: "保存快照",
    captureDone: "已保存快照",
    download: "下载",
    autoSave: "自动保存",
    compact: "紧凑密度",
    zoom: "画布缩放",
    align: "对齐",
    alignLeft: "左对齐",
    alignCenter: "居中",
    alignRight: "右对齐",
    storage: "团队空间",
    storageNote: "已用 {used}\u00A0GB，共 {quota}\u00A0GB",
    healthy: "正常",
    busy: "接近上限",
    planLabel: "空间配额",
    uploadBtn: "模拟上传",
    uploading: "同步进度",
    uploadDone: "已同步 100%",
    members: "协作者",
    people: [
      { initial: "林", name: "林溪" },
      { initial: "周", name: "周宁" },
      { initial: "陈", name: "陈远" },
    ],
    noticeTitle: "同步规则",
    noticeBody: "改动在 100ms 内写入本地缓存。",
    inviteTitle: "添加成员",
    inviteDesc: "填写工作邮箱并分配默认权限。",
    email: "工作邮箱",
    emailError: "请输入有效的邮箱地址",
    role: "角色",
    roles: { editor: "编辑者", reviewer: "审阅者", admin: "管理员" },
    scope: "范围",
    scopeProject: "当前项目",
    scopeWorkspace: "整个工作区",
    sendWelcome: "发送欢迎邮件",
    sendInvite: "发送邀请",
    inviteSent: "已发送邀请",
    formsLeftTitle: "筛选与地址",
    formsLeftDesc: "组合输入框、可搜索下拉和即时校验。",
    timezone: "时区",
    timezonePlaceholder: "搜索时区",
    timezoneEmpty: "无匹配时区",
    showList: "展开列表",
    clearList: "清空",
    domain: "自定义域名",
    formsRightTitle: "参数与画质",
    formsRightDesc: "切换档位会实时更新分辨率与体积估算。",
    quality: "导出画质",
    channels: "通知渠道",
    channelEmail: "邮件摘要",
    channelDesktop: "桌面提醒",
    channelWebhook: "Webhook 回调",
    bitrate: "码率上限",
    overlaysLeftTitle: "菜单与命令",
    overlaysLeftDesc: "从触发点展开，键盘可完整操作。",
    actionsMenu: "操作菜单",
    rename: "重命名",
    duplicate: "创建副本",
    pinRow: "置顶显示",
    archive: "归档",
    popoverBtn: "筛选条件",
    popoverTitle: "显示选项",
    popoverDesc: "调整当前列表的排序和密度。",
    commandBtn: "打开命令面板",
    commandLabel: "命令面板",
    commandPlaceholder: "输入动作或组件名…",
    commandEmpty: "没有匹配命令",
    cmdCreateTitle: "新建",
    cmdCreateItems: ["新建项目", "新建页面", "新建组件"],
    cmdNavTitle: "跳转",
    cmdNavItems: ["颜色规范", "材质规范", "图标库"],
    overlaysRightTitle: "对话框与提示",
    overlaysRightDesc: "破坏性确认使用次级按钮与危险图标。",
    editDialogBtn: "打开对话框",
    editDialogTitle: "编辑项目名称",
    editDialogDesc: "更新后所有协作者会看到新名称。",
    projectName: "项目名称",
    save: "保存",
    deleteBtn: "删除草稿",
    deleteTitle: "删除未发布草稿？",
    deleteDesc: "当前草稿包含 3 条未提交变更，删除后无法恢复。",
    keep: "保留",
    confirmDelete: "删除",
    deletedToast: "草稿已删除",
    toastGroup: "通知示例",
    toastSuccess: "成功",
    toastInfo: "信息",
    toastDanger: "错误",
    darkExportLabel: "暗色导出面板",
    exportBtn: "导出 {quality}",
    exportStarted: "开始导出 {quality}（{dims}）",
    dataFilterPlaceholder: "筛选组件名称或负责人…",
    statusFilterLabel: "状态筛选",
    statusAll: "全部",
    statusShipped: "已发布",
    statusReview: "评审中",
    colComponent: "组件",
    colOwner: "负责人",
    colStatus: "状态",
    colCoverage: "完成度",
    colUpdated: "更新",
    rows: [
      { id: "button", name: "Button", owner: "林溪", status: "shipped", progress: 100, updated: "2 小时前" },
      { id: "select", name: "Select", owner: "周宁", status: "shipped", progress: 100, updated: "昨天" },
      { id: "command", name: "Command", owner: "陈远", status: "shipped", progress: 96, updated: "3 天前" },
      { id: "date-picker", name: "DatePicker", owner: "林溪", status: "review", progress: 82, updated: "4 天前" },
      { id: "table", name: "Table", owner: "周宁", status: "shipped", progress: 100, updated: "上周" },
    ],
    enterHint: "执行",
    escHint: "关闭",
  },
  en: {
    tabs: {
      workspace: "Workspace",
      forms: "Forms",
      overlays: "Overlays",
      data: "Data table",
    },
    tabsLabel: "Studio category",
    orientation: "Frame",
    portrait: "Portrait",
    landscape: "Landscape",
    square: "Square",
    capture: "Save snapshot",
    captureDone: "Snapshot saved",
    download: "Download",
    autoSave: "Auto save",
    compact: "Compact density",
    zoom: "Canvas zoom",
    align: "Align",
    alignLeft: "Align left",
    alignCenter: "Align center",
    alignRight: "Align right",
    storage: "Team storage",
    storageNote: "{used}\u00A0GB of {quota}\u00A0GB used",
    healthy: "Healthy",
    busy: "Near limit",
    planLabel: "Quota plan",
    uploadBtn: "Simulate upload",
    uploading: "Sync progress",
    uploadDone: "Sync complete",
    members: "Collaborators",
    people: [
      { initial: "MS", name: "Mina Sato" },
      { initial: "LP", name: "Leo Park" },
      { initial: "HL", name: "Hana Lin" },
    ],
    noticeTitle: "Sync rule",
    noticeBody: "Edits write to the local cache within 100ms.",
    inviteTitle: "Add member",
    inviteDesc: "Enter a work email and assign a default role.",
    email: "Work email",
    emailError: "Enter a valid email address",
    role: "Role",
    roles: { editor: "Editor", reviewer: "Reviewer", admin: "Admin" },
    scope: "Scope",
    scopeProject: "This project",
    scopeWorkspace: "Workspace",
    sendWelcome: "Send welcome email",
    sendInvite: "Send invite",
    inviteSent: "Invite sent",
    formsLeftTitle: "Filter and domain",
    formsLeftDesc: "Input groups, searchable comboboxes, and inline validation.",
    timezone: "Time zone",
    timezonePlaceholder: "Search time zones",
    timezoneEmpty: "No matching time zone",
    showList: "Show list",
    clearList: "Clear",
    domain: "Custom domain",
    formsRightTitle: "Parameters and quality",
    formsRightDesc: "Switching tiers updates resolution and file size immediately.",
    quality: "Export quality",
    channels: "Notifications",
    channelEmail: "Email digest",
    channelDesktop: "Desktop alerts",
    channelWebhook: "Webhook callback",
    bitrate: "Bitrate cap",
    overlaysLeftTitle: "Menus and command",
    overlaysLeftDesc: "Open from the trigger with complete keyboard support.",
    actionsMenu: "Actions menu",
    rename: "Rename",
    duplicate: "Duplicate",
    pinRow: "Pin to top",
    archive: "Archive",
    popoverBtn: "Display filter",
    popoverTitle: "View options",
    popoverDesc: "Adjust sorting and row density for this list.",
    commandBtn: "Open command palette",
    commandLabel: "Command palette",
    commandPlaceholder: "Type an action or component…",
    commandEmpty: "No matching command",
    cmdCreateTitle: "Create",
    cmdCreateItems: ["New project", "New page", "New component"],
    cmdNavTitle: "Go to",
    cmdNavItems: ["Color rules", "Material rules", "Icon library"],
    overlaysRightTitle: "Dialogs and alerts",
    overlaysRightDesc: "Destructive dialogs pair a secondary button with a danger icon.",
    editDialogBtn: "Open dialog",
    editDialogTitle: "Rename project",
    editDialogDesc: "Collaborators see the new name immediately.",
    projectName: "Project name",
    save: "Save",
    deleteBtn: "Delete draft",
    deleteTitle: "Delete unpublished draft?",
    deleteDesc: "Three local edits are unsaved. Deleting removes them permanently.",
    keep: "Keep it",
    confirmDelete: "Delete",
    deletedToast: "Draft deleted",
    toastGroup: "Toast triggers",
    toastSuccess: "Success",
    toastInfo: "Info",
    toastDanger: "Error",
    darkExportLabel: "Dark export panel",
    exportBtn: "Export {quality}",
    exportStarted: "Export queued: {quality} ({dims})",
    dataFilterPlaceholder: "Filter component or owner…",
    statusFilterLabel: "Status filter",
    statusAll: "All",
    statusShipped: "Shipped",
    statusReview: "Review",
    colComponent: "Component",
    colOwner: "Owner",
    colStatus: "Status",
    colCoverage: "Coverage",
    colUpdated: "Updated",
    rows: [
      { id: "button", name: "Button", owner: "Mina Sato", status: "shipped", progress: 100, updated: "2h ago" },
      { id: "select", name: "Select", owner: "Leo Park", status: "shipped", progress: 100, updated: "Yesterday" },
      { id: "command", name: "Command", owner: "Hana Lin", status: "shipped", progress: 96, updated: "3d ago" },
      { id: "date-picker", name: "DatePicker", owner: "Mina Sato", status: "review", progress: 82, updated: "4d ago" },
      { id: "table", name: "Table", owner: "Leo Park", status: "shipped", progress: 100, updated: "Last week" },
    ],
    enterHint: "run",
    escHint: "close",
  },
} as const;

const TIMEZONES = [
  "Asia/Shanghai",
  "Asia/Singapore",
  "Asia/Tokyo",
  "Europe/Berlin",
  "Europe/London",
  "America/New_York",
  "America/Los_Angeles",
];

/** Balanced, fully interactive component studio with zero dead controls. */
export function Showcase({ lang }: { lang: DocsLang }) {
  const t = T[lang];
  const ui = UI[lang];
  const toast = useToast();

  // Workspace tab state
  const [ratio, setRatio] = useState<Ratio>("landscape");
  const [autoSave, setAutoSave] = useState(true);
  const [compact, setCompact] = useState(false);
  const [zoom, setZoom] = useState(125);
  const [quota, setQuota] = useState<"10" | "20">("10");
  const [uploadPct, setUploadPct] = useState(64);
  const [email, setEmail] = useState("mina@astrafoundry.si");
  const [emailError, setEmailError] = useState(false);
  const [role, setRole] = useState("editor");
  const [scope, setScope] = useState("project");
  const [welcome, setWelcome] = useState(true);

  // Forms tab state
  const [quality, setQuality] = useState<Quality>("hd");
  const [bitrate, setBitrate] = useState(24);
  const [domain, setDomain] = useState("design.astrafoundry.si");
  const [channels, setChannels] = useState<string[]>(["email", "desktop"]);

  // Overlays tab state
  const [pinned, setPinned] = useState(true);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [projectName, setProjectName] = useState("Sunbeam Docs");
  const [darkQuality, setDarkQuality] = useState<Quality>("hd");

  // Data tab state
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [tableQuery, setTableQuery] = useState("");

  const usedGb = 7.2;
  const quotaGb = Number(quota);
  const storagePct = Math.round((usedGb / quotaGb) * 100);
  const filteredRows = t.rows.filter((row) => {
    const matchesStatus = statusFilter === "all" || row.status === statusFilter;
    const q = tableQuery.trim().toLowerCase();
    const matchesText =
      !q || row.name.toLowerCase().includes(q) || row.owner.toLowerCase().includes(q);
    return matchesStatus && matchesText;
  });

  function handleInviteSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@") || !email.includes(".")) {
      setEmailError(true);
      return;
    }
    setEmailError(false);
    toast.add({
      title: t.inviteSent,
      description: `${email} · ${t.roles[role as keyof typeof t.roles]}`,
      type: "success",
    });
  }

  function handleUploadBump() {
    setUploadPct((prev) => {
      const next = prev >= 100 ? 24 : Math.min(100, prev + 18);
      if (next === 100) {
        toast.add({ title: t.uploadDone, type: "success" });
      }
      return next;
    });
  }

  return (
    <Tabs defaultValue="workspace" className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <TabsList variant="segmented" aria-label={t.tabsLabel}>
          <Tab value="workspace">{t.tabs.workspace}</Tab>
          <Tab value="forms">{t.tabs.forms}</Tab>
          <Tab value="overlays">{t.tabs.overlays}</Tab>
          <Tab value="data">{t.tabs.data}</Tab>
        </TabsList>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Kbd>Tab</Kbd>
          <Kbd>Enter</Kbd>
          <Kbd>Esc</Kbd>
        </div>
      </div>

      {/* Tab 1: Workspace (3 balanced equal-height columns) */}
      <TabPanel value="workspace" className="pt-0">
        <div className="grid items-stretch gap-4 lg:grid-cols-3">
          {/* Column 1: Raised controls panel */}
          <Panel className="flex h-full flex-col justify-between gap-4 p-5">
            <div className="flex flex-col gap-4">
              <Segmented
                label={t.orientation}
                value={ratio}
                onValueChange={setRatio}
                className="w-full"
                options={[
                  { value: "portrait", label: t.portrait },
                  { value: "landscape", label: t.landscape },
                  { value: "square", label: t.square },
                ]}
              />

              <div className="material-well flex items-center justify-between rounded-continuous-xl px-3 py-2.5 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">
                  {t[ratio]}
                </span>
                <span className="font-mono tabular-nums">
                  {ratio === "portrait"
                    ? "3:4"
                    : ratio === "square"
                      ? "1:1"
                      : "16:9"} · {zoom}%
                </span>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={() =>
                    toast.add({
                      title: t.captureDone,
                      description: `${t[ratio]} · ${zoom}%`,
                      type: "success",
                    })
                  }
                >
                  <Camera aria-hidden className="size-4" />
                  {t.capture}
                </Button>
                <Tooltip content={t.download}>
                  <IconButton
                    label={t.download}
                    variant="secondary"
                    onClick={() =>
                      toast.add({
                        title: t.download,
                        description: `${t[ratio]} · ${zoom}%`,
                        type: "info",
                      })
                    }
                  >
                    <Download aria-hidden />
                  </IconButton>
                </Tooltip>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-foreground">{t.zoom}</span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {zoom}%
                  </span>
                </div>
                <Slider
                  aria-label={t.zoom}
                  value={zoom}
                  min={50}
                  max={200}
                  step={5}
                  onValueChange={(value) => {
                    const next = Array.isArray(value) ? value[0] : value;
                    if (typeof next === "number") setZoom(next);
                  }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-border pt-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="sc-autosave" className="cursor-pointer font-normal">
                  {t.autoSave}
                </Label>
                <Switch
                  id="sc-autosave"
                  size="sm"
                  checked={autoSave}
                  onCheckedChange={setAutoSave}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="sc-compact" className="cursor-pointer font-normal">
                  {t.compact}
                </Label>
                <Switch
                  id="sc-compact"
                  size="sm"
                  checked={compact}
                  onCheckedChange={setCompact}
                />
              </div>
              <div className="flex items-center justify-between pt-0.5">
                <span className="text-xs text-muted-foreground">{t.align}</span>
                <ToggleGroup aria-label={t.align} defaultValue={["left"]}>
                  <ToggleGroupItem value="left" aria-label={t.alignLeft}>
                    <AlignLeft aria-hidden />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="center" aria-label={t.alignCenter}>
                    <AlignCenter aria-hidden />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="right" aria-label={t.alignRight}>
                    <AlignRight aria-hidden />
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>
            </div>
          </Panel>

          {/* Column 2: Storage, Meter, Progress, Alert */}
          <Card className="flex h-full flex-col justify-between gap-4">
            <div className="flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <CardTitle>{t.storage}</CardTitle>
                  <CardDescription>
                    {t.storageNote
                      .replace("{used}", usedGb.toFixed(1))
                      .replace("{quota}", String(quotaGb))}
                  </CardDescription>
                </div>
                <Badge tone={storagePct >= 70 ? "info" : "success"}>
                  {storagePct >= 70 ? t.busy : t.healthy}
                </Badge>
              </div>

              <Meter value={storagePct} aria-label={t.storage} />

              <Segmented
                label={t.planLabel}
                value={quota}
                onValueChange={setQuota}
                className="w-full"
                options={[
                  { value: "10", label: "10\u00A0GB" },
                  { value: "20", label: "20\u00A0GB" },
                ]}
              />

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-foreground">{t.uploading}</span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {uploadPct}%
                  </span>
                </div>
                <Progress value={uploadPct} aria-label={t.uploading} />
              </div>

              <Alert tone="info">
                <AlertTitle>{t.noticeTitle}</AlertTitle>
                <AlertDescription>{t.noticeBody}</AlertDescription>
              </Alert>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
              <AvatarGroup
                label={t.members}
                className="shrink-0 -space-x-1 *:ring-2 *:ring-card"
              >
                {t.people.map((person) => (
                  <Avatar
                    key={person.name}
                    name={person.initial}
                    title={person.name}
                    size="sm"
                    className="size-7 bg-secondary text-[10px] leading-none text-secondary-foreground"
                  />
                ))}
              </AvatarGroup>
              <Button variant="secondary" size="sm" onClick={handleUploadBump}>
                <Upload aria-hidden className="size-3.5" />
                {t.uploadBtn}
              </Button>
            </div>
          </Card>

          {/* Column 3: Invite Form */}
          <Card className="flex h-full flex-col justify-between">
            <form
              onSubmit={handleInviteSubmit}
              className="flex h-full flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-4">
                <div>
                  <CardTitle>{t.inviteTitle}</CardTitle>
                  <CardDescription>{t.inviteDesc}</CardDescription>
                </div>

                <Field invalid={emailError}>
                  <FieldLabel>{t.email}</FieldLabel>
                  <InputGroup size="sm" className="w-full">
                    <InputGroupAddon>
                      <Mail aria-hidden />
                    </InputGroupAddon>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError(false);
                      }}
                      placeholder="name@astrafoundry.si"
                    />
                  </InputGroup>
                  {emailError ? <FieldError>{t.emailError}</FieldError> : null}
                </Field>

                <Field>
                  <FieldLabel>{t.role}</FieldLabel>
                  <Select
                    items={t.roles}
                    value={role}
                    onValueChange={(value) => value && setRole(value)}
                  >
                    <SelectTrigger size="sm" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectPopup>
                      {Object.entries(t.roles).map(([key, label]) => (
                        <SelectItem key={key} value={key}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectPopup>
                  </Select>
                </Field>

                <div className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-foreground">{t.scope}</span>
                  <RadioGroup
                    value={scope}
                    onValueChange={(value) => setScope(String(value))}
                    className="flex-row flex-wrap gap-4"
                  >
                    <Label className="cursor-pointer font-normal">
                      <Radio value="project" />
                      {t.scopeProject}
                    </Label>
                    <Label className="cursor-pointer font-normal">
                      <Radio value="workspace" />
                      {t.scopeWorkspace}
                    </Label>
                  </RadioGroup>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-border pt-3">
                <Label className="cursor-pointer font-normal">
                  <Checkbox
                    checked={welcome}
                    onCheckedChange={(checked) => setWelcome(Boolean(checked))}
                  />
                  {t.sendWelcome}
                </Label>
                <Button type="submit" variant="secondary" className="w-full">
                  {t.sendInvite}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </TabPanel>

      {/* Tab 2: Forms (2 balanced equal-height cards) */}
      <TabPanel value="forms" className="pt-0">
        <div className="grid items-stretch gap-4 md:grid-cols-2">
          <Card className="flex h-full flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <div>
                <CardTitle>{t.formsLeftTitle}</CardTitle>
                <CardDescription>{t.formsLeftDesc}</CardDescription>
              </div>

              <Field>
                <FieldLabel>{t.timezone}</FieldLabel>
                <Combobox items={TIMEZONES} defaultValue="Asia/Tokyo">
                  <ComboboxInput
                    aria-label={t.timezone}
                    placeholder={t.timezonePlaceholder}
                    triggerLabel={t.showList}
                    clearLabel={t.clearList}
                    className="w-full"
                  />
                  <ComboboxPopup empty={t.timezoneEmpty}>
                    <ComboboxList>
                      {(zone: string) => (
                        <ComboboxItem key={zone} value={zone}>
                          {zone}
                        </ComboboxItem>
                      )}
                    </ComboboxList>
                  </ComboboxPopup>
                </Combobox>
              </Field>

              <Field>
                <FieldLabel>{t.domain}</FieldLabel>
                <InputGroup className="w-full">
                  <InputGroupAddon className="font-mono text-xs">
                    https://
                  </InputGroupAddon>
                  <Input
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    placeholder="example.astrafoundry.si"
                  />
                </InputGroup>
                <FieldDescription className="font-mono text-xs">
                  https://{domain || "…"}
                </FieldDescription>
              </Field>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-border pt-4">
              <span className="text-sm font-medium text-foreground">{t.channels}</span>
              <CheckboxGroup
                value={channels}
                onValueChange={(next) => setChannels(next.map(String))}
                className="flex-row flex-wrap gap-4"
              >
                <Label className="cursor-pointer font-normal">
                  <Checkbox value="email" />
                  {t.channelEmail}
                </Label>
                <Label className="cursor-pointer font-normal">
                  <Checkbox value="desktop" />
                  {t.channelDesktop}
                </Label>
                <Label className="cursor-pointer font-normal">
                  <Checkbox value="webhook" />
                  {t.channelWebhook}
                </Label>
              </CheckboxGroup>
            </div>
          </Card>

          <Card className="flex h-full flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <div>
                <CardTitle>{t.formsRightTitle}</CardTitle>
                <CardDescription>{t.formsRightDesc}</CardDescription>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium text-foreground">{t.quality}</span>
                <Segmented
                  label={t.quality}
                  value={quality}
                  onValueChange={setQuality}
                  className="w-full"
                  options={[
                    { value: "sd", label: "SD" },
                    { value: "hd", label: "HD" },
                    { value: "4k", label: "4K" },
                  ]}
                />
              </div>

              <div className="flex items-center justify-between rounded-continuous-xl border border-border bg-background px-4 py-3 text-sm">
                <span className="font-mono text-foreground tabular-nums">
                  {QUALITY_META[quality].dims}
                </span>
                <Badge variant="outline" className="font-mono tabular-nums">
                  {QUALITY_META[quality].size}
                </Badge>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">{t.bitrate}</span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {bitrate}
                    {"\u00A0"}Mbps
                  </span>
                </div>
                <Slider
                  aria-label={t.bitrate}
                  value={bitrate}
                  min={4}
                  max={60}
                  step={2}
                  onValueChange={(value) => {
                    const next = Array.isArray(value) ? value[0] : value;
                    if (typeof next === "number") setBitrate(next);
                  }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {quality.toUpperCase()} · {bitrate}
                {"\u00A0"}Mbps
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  toast.add({
                    title: t.exportStarted
                      .replace("{quality}", quality.toUpperCase())
                      .replace("{dims}", QUALITY_META[quality].dims),
                    type: "success",
                  })
                }
              >
                {t.exportBtn.replace("{quality}", quality.toUpperCase())}
              </Button>
            </div>
          </Card>
        </div>
      </TabPanel>

      {/* Tab 3: Overlays (2 balanced equal-height cards + live dark export Panel) */}
      <TabPanel value="overlays" className="pt-0">
        <div className="grid items-stretch gap-4 md:grid-cols-2">
          <Card className="flex h-full flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <div>
                <CardTitle>{t.overlaysLeftTitle}</CardTitle>
                <CardDescription>{t.overlaysLeftDesc}</CardDescription>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Menu>
                  <MenuTrigger
                    render={<Button variant="secondary" size="sm" />}
                  >
                    <MoreHorizontal aria-hidden className="size-4" />
                    {t.actionsMenu}
                  </MenuTrigger>
                  <MenuPopup align="start">
                    <MenuItem
                      shortcut="R"
                      onClick={() =>
                        toast.add({ title: t.rename, type: "info" })
                      }
                    >
                      {t.rename}
                    </MenuItem>
                    <MenuItem
                      shortcut="D"
                      onClick={() =>
                        toast.add({ title: t.duplicate, type: "info" })
                      }
                    >
                      {t.duplicate}
                    </MenuItem>
                    <MenuSeparator />
                    <MenuCheckboxItem
                      checked={pinned}
                      onCheckedChange={setPinned}
                    >
                      {t.pinRow}
                    </MenuCheckboxItem>
                    <MenuSeparator />
                    <MenuItem
                      onClick={() =>
                        toast.add({ title: t.archive, type: "info" })
                      }
                    >
                      {t.archive}
                    </MenuItem>
                  </MenuPopup>
                </Menu>

                <Popover>
                  <PopoverTrigger
                    render={<Button variant="secondary" size="sm" />}
                  >
                    {t.popoverBtn}
                  </PopoverTrigger>
                  <PopoverPopup align="start" className="w-72">
                    <PopoverTitle>{t.popoverTitle}</PopoverTitle>
                    <PopoverDescription>{t.popoverDesc}</PopoverDescription>
                    <div className="mt-4 flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="pop-pin" className="cursor-pointer font-normal">
                          {t.pinRow}
                        </Label>
                        <Switch
                          id="pop-pin"
                          size="sm"
                          checked={pinned}
                          onCheckedChange={setPinned}
                        />
                      </div>
                      <Slider
                        aria-label={t.zoom}
                        value={zoom}
                        min={50}
                        max={200}
                        step={5}
                        onValueChange={(value) => {
                          const next = Array.isArray(value) ? value[0] : value;
                          if (typeof next === "number") setZoom(next);
                        }}
                      />
                    </div>
                  </PopoverPopup>
                </Popover>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setCmdOpen(true)}
                >
                  <CommandIcon aria-hidden className="size-3.5" />
                  {t.commandBtn}
                </Button>
              </div>
            </div>

            {/* Live dark-scheme Panel with WORKING quality control */}
            <Panel
              scheme="dark"
              aria-label={t.darkExportLabel}
              className="flex flex-col gap-3 p-4"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">
                  {t.darkExportLabel}
                </span>
                <span className="font-mono text-muted-foreground tabular-nums">
                  {QUALITY_META[darkQuality].dims} · {QUALITY_META[darkQuality].size}
                </span>
              </div>
              <Segmented
                label={t.quality}
                value={darkQuality}
                onValueChange={setDarkQuality}
                className="w-full"
                options={[
                  { value: "sd", label: "SD" },
                  { value: "hd", label: "HD" },
                  { value: "4k", label: "4K" },
                ]}
              />
              <Button
                variant="secondary"
                size="sm"
                className="w-full"
                onClick={() =>
                  toast.add({
                    title: t.exportStarted
                      .replace("{quality}", darkQuality.toUpperCase())
                      .replace("{dims}", QUALITY_META[darkQuality].dims),
                    type: "success",
                  })
                }
              >
                <Download aria-hidden className="size-3.5" />
                {t.exportBtn.replace("{quality}", darkQuality.toUpperCase())}
              </Button>
            </Panel>
          </Card>

          <Card className="flex h-full flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <div>
                <CardTitle>{t.overlaysRightTitle}</CardTitle>
                <CardDescription>{t.overlaysRightDesc}</CardDescription>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Dialog>
                  <DialogTrigger
                    render={<Button variant="secondary" size="sm" />}
                  >
                    {t.editDialogBtn}
                  </DialogTrigger>
                  <DialogPopup closeLabel={ui.close} size="sm">
                    <DialogTitle>{t.editDialogTitle}</DialogTitle>
                    <DialogDescription>{t.editDialogDesc}</DialogDescription>
                    <Field className="mt-4">
                      <FieldLabel>{t.projectName}</FieldLabel>
                      <Input
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                      />
                    </Field>
                    <DialogFooter>
                      <DialogClose
                        render={<Button variant="secondary" size="sm" />}
                      >
                        {ui.close}
                      </DialogClose>
                      <DialogClose
                        render={
                          <Button
                            size="sm"
                            onClick={() =>
                              toast.add({
                                title: t.save,
                                description: projectName,
                                type: "success",
                              })
                            }
                          />
                        }
                      >
                        {t.save}
                      </DialogClose>
                    </DialogFooter>
                  </DialogPopup>
                </Dialog>

                <AlertDialog>
                  <AlertDialogTrigger
                    render={<Button variant="secondary" size="sm" />}
                  >
                    <Trash aria-hidden className="size-3.5 text-danger" />
                    {t.deleteBtn}
                  </AlertDialogTrigger>
                  <AlertDialogPopup>
                    <AlertDialogTitle>{t.deleteTitle}</AlertDialogTitle>
                    <AlertDialogDescription>{t.deleteDesc}</AlertDialogDescription>
                    <DialogFooter>
                      <AlertDialogClose
                        render={<Button variant="secondary" size="sm" />}
                      >
                        {t.keep}
                      </AlertDialogClose>
                      <AlertDialogClose
                        render={
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() =>
                              toast.add({
                                title: t.deletedToast,
                                type: "danger",
                              })
                            }
                          />
                        }
                      >
                        <Trash aria-hidden className="size-3.5 text-danger" />
                        {t.confirmDelete}
                      </AlertDialogClose>
                    </DialogFooter>
                  </AlertDialogPopup>
                </AlertDialog>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-border pt-4">
              <span className="text-xs font-medium text-muted-foreground">
                {t.toastGroup}
              </span>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    toast.add({
                      title: t.toastSuccess,
                      description: t.noticeBody,
                      type: "success",
                    })
                  }
                >
                  <Bell aria-hidden className="size-3.5 text-success" />
                  {t.toastSuccess}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    toast.add({
                      title: t.toastInfo,
                      description: `${projectName} · ${t[ratio]}`,
                      type: "info",
                    })
                  }
                >
                  <Bell aria-hidden className="size-3.5 text-info" />
                  {t.toastInfo}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    toast.add({
                      title: t.toastDanger,
                      description: t.emailError,
                      type: "danger",
                    })
                  }
                >
                  <Bell aria-hidden className="size-3.5 text-danger" />
                  {t.toastDanger}
                </Button>
              </div>
            </div>
          </Card>
        </div>

        <Command
          open={cmdOpen}
          onOpenChange={setCmdOpen}
          items={[
            { label: t.cmdCreateTitle, items: [...t.cmdCreateItems] },
            { label: t.cmdNavTitle, items: [...t.cmdNavItems] },
          ]}
          label={t.commandLabel}
          placeholder={t.commandPlaceholder}
          empty={t.commandEmpty}
          footer={
            <>
              <span className="flex items-center gap-1">
                <Kbd>Enter</Kbd> {t.enterHint}
              </span>
              <span className="flex items-center gap-1">
                <Kbd>Esc</Kbd> {t.escHint}
              </span>
            </>
          }
        >
          <CommandList>
            {(group: { label: string; items: string[] }) => (
              <CommandGroup key={group.label} items={group.items}>
                <CommandGroupLabel>{group.label}</CommandGroupLabel>
                <CommandCollection>
                  {(item: string) => (
                    <CommandItem
                      key={item}
                      value={item}
                      onClick={() => {
                        setCmdOpen(false);
                        toast.add({ title: item, type: "info" });
                      }}
                    >
                      {item}
                    </CommandItem>
                  )}
                </CommandCollection>
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </TabPanel>

      {/* Tab 4: Data Table */}
      <TabPanel value="data" className="pt-0">
        <Card className="flex flex-col gap-4 p-4 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <InputGroup size="sm" className="sm:max-w-xs">
              <InputGroupAddon>
                <Search aria-hidden />
              </InputGroupAddon>
              <Input
                aria-label={t.dataFilterPlaceholder}
                placeholder={t.dataFilterPlaceholder}
                value={tableQuery}
                onChange={(e) => setTableQuery(e.target.value)}
              />
            </InputGroup>
            <Segmented
              label={t.statusFilterLabel}
              value={statusFilter}
              onValueChange={setStatusFilter}
              options={[
                { value: "all", label: t.statusAll },
                { value: "shipped", label: t.statusShipped },
                { value: "review", label: t.statusReview },
              ]}
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t.colComponent}</TableHead>
                <TableHead>{t.colOwner}</TableHead>
                <TableHead>{t.colStatus}</TableHead>
                <TableHead>{t.colCoverage}</TableHead>
                <TableHead align="end">{t.colUpdated}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRows.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="py-8 text-center text-muted-foreground"
                  >
                    {ui.noResults}
                  </TableCell>
                </TableRow>
              ) : (
                filteredRows.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="font-mono font-medium">
                      {row.name}
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center gap-2">
                        <Avatar
                          name={lang === "zh" ? row.owner.slice(0, 1) : row.owner}
                          title={row.owner}
                          size="sm"
                          className="bg-secondary text-[10px] leading-none text-secondary-foreground"
                        />
                        <span>{row.owner}</span>
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge
                        tone={row.status === "shipped" ? "success" : "info"}
                      >
                        {row.status === "shipped"
                          ? t.statusShipped
                          : t.statusReview}
                      </Badge>
                    </TableCell>
                    <TableCell className="min-w-36">
                      <div className="flex items-center gap-2.5">
                        <Progress
                          value={row.progress}
                          aria-label={`${row.name} ${row.progress}%`}
                          className="w-24"
                        />
                        <span className="font-mono text-xs text-muted-foreground tabular-nums">
                          {row.progress}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell align="end" className="text-muted-foreground">
                      {row.updated}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
      </TabPanel>
    </Tabs>
  );
}
