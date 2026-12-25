import { act, cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Brand,
  Button,
  Command,
  CommandItem,
  CommandList,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  GlossaryTerm,
  Input,
  Kbd,
  LocaleList,
  LocaleSwitch,
  Menu,
  MenuItem,
  MenuPopup,
  MenuTrigger,
  Pagination,
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
  Sidebar,
  SidebarItem,
  SiteFooterShell,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableRow,
  ToastProvider,
  Tooltip,
  useToast,
} from "../src/ui/index.js";
import { DatePicker } from "../src/ui/calendar.js";

afterEach(cleanup);

describe("ui typography contracts", () => {
  it("Brand uses leading-[1.15] on the display wordmark to avoid clipping descenders", () => {
    render(<Brand label="AstraFoundry" />);
    const wordmark = screen.getByText("AstraFoundry");
    expect(wordmark.className).toContain("font-display");
    expect(wordmark.className).toContain("leading-[1.15]");
    expect(wordmark.className).not.toContain("leading-none");
  });

  it("AlertTitle balances headings, Badge aligns figures, and TableCaption uses text-pretty", () => {
    render(
      <>
        <Alert tone="info">
          <AlertTitle>Scheduled maintenance window</AlertTitle>
          <AlertDescription>Deploys pause for ten minutes tonight.</AlertDescription>
        </Alert>
        <Badge>128</Badge>
        <Table>
          <TableCaption>Monthly usage across active seats.</TableCaption>
          <TableBody>
            <TableRow>
              <TableCell>42</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </>,
    );
    expect(screen.getByText("Scheduled maintenance window").className).toContain(
      "text-balance",
    );
    expect(
      screen.getByText("Deploys pause for ten minutes tonight.").className,
    ).toContain("text-pretty");
    expect(screen.getByText("128").className).toContain("tabular-nums");
    expect(screen.getByText("Monthly usage across active seats.").className).toContain(
      "text-pretty",
    );
  });

  it("Toast titles balance and descriptions use text-pretty", async () => {
    function TriggerToast() {
      const toast = useToast();
      return (
        <Button
          onClick={() =>
            toast.add({
              title: "Release published to production",
              description: "Edge caches will refresh across every region shortly.",
            })
          }
        >
          Notify
        </Button>
      );
    }

    const user = userEvent.setup();
    render(
      <ToastProvider closeLabel="Dismiss">
        <TriggerToast />
      </ToastProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Notify" }));
    const title = await screen.findByText("Release published to production");
    expect(title.className).toContain("text-balance");
    expect(
      screen.getByText("Edge caches will refresh across every region shortly.").className,
    ).toContain("text-pretty");
  });

  it("PopoverTitle and Tooltip balance lines while PopoverDescription uses text-pretty", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Popover>
          <PopoverTrigger render={<Button variant="secondary" />}>Info</PopoverTrigger>
          <PopoverPopup>
            <PopoverTitle>Workspace access controls</PopoverTitle>
            <PopoverDescription>
              Members inherit project roles from their team.
            </PopoverDescription>
          </PopoverPopup>
        </Popover>
        <Tooltip content="Copy direct link to clipboard" delay={0}>
          <Button variant="secondary">Copy</Button>
        </Tooltip>
      </>,
    );

    await user.click(screen.getByRole("button", { name: "Info" }));
    const title = await screen.findByText("Workspace access controls");
    expect(title.className).toContain("text-balance");
    expect(
      screen.getByText("Members inherit project roles from their team.").className,
    ).toContain("text-pretty");

    await user.keyboard("{Escape}");
    await user.hover(screen.getByRole("button", { name: "Copy" }));
    const tip = await screen.findByText("Copy direct link to clipboard");
    expect(tip.className).toContain("text-balance");
  });

  it("Field descriptions and errors use text-pretty and FieldsetLegend uses text-balance", () => {
    render(
      <Fieldset>
        <FieldsetLegend>Billing contact details</FieldsetLegend>
        <Field invalid>
          <FieldLabel>Email</FieldLabel>
          <Input />
          <FieldDescription>Invoices are sent to this address.</FieldDescription>
          <FieldError match>Enter a valid work email address.</FieldError>
        </Field>
      </Fieldset>,
    );
    expect(screen.getByText("Billing contact details").className).toContain(
      "text-balance",
    );
    expect(screen.getByText("Invoices are sent to this address.").className).toContain(
      "text-pretty",
    );
    expect(screen.getByText("Enter a valid work email address.").className).toContain(
      "text-pretty",
    );
  });

  it("Accordion balances triggers and prettifies panel prose; Pagination and Sidebar align figures", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Accordion>
          <AccordionItem value="q1">
            <AccordionTrigger>How does optical line-height work?</AccordionTrigger>
            <AccordionPanel>
              Larger display sizes tighten line-height while body copy stays open.
            </AccordionPanel>
          </AccordionItem>
        </Accordion>
        <Pagination
          page={2}
          pageCount={5}
          href={(p) => `#${p}`}
          labels={{
            nav: "Pages",
            previous: "Previous",
            next: "Next",
            page: (p) => `Page ${p}`,
          }}
        />
        <Sidebar aria-label="Main">
          <SidebarItem href="/inbox" badge="12">
            Typography settings
          </SidebarItem>
        </Sidebar>
      </>,
    );

    const trigger = screen.getByRole("button", {
      name: "How does optical line-height work?",
    });
    expect(trigger.className).toContain("text-balance");
    await user.click(trigger);
    const body = await screen.findByText(
      "Larger display sizes tighten line-height while body copy stays open.",
    );
    expect(body.className).toContain("text-pretty");

    expect(screen.getByRole("link", { name: "Page 2" }).className).toContain(
      "tabular-nums",
    );
    const sidebarLabel = screen.getByText("Typography settings");
    expect(sidebarLabel.className).toContain("truncate");
    expect(sidebarLabel.className).not.toContain("leading-none");
    expect(screen.getByText("12").className).toContain("tabular-nums");
  });

  it("GlossaryTerm title balances and SiteFooterShell tagline uses text-pretty", async () => {
    const user = userEvent.setup();
    render(
      <>
        <GlossaryTerm
          term="Optical sizing"
          definition="Adjusts stroke contrast and spacing for the rendered point size."
          delay={0}
          closeDelay={0}
        >
          optical sizing
        </GlossaryTerm>
        <SiteFooterShell
          brand={<Brand label="Sunbeam" />}
          tagline="A calm visual grammar for AstraFoundry interfaces."
          columns={[{ title: "Docs", links: [{ label: "Type", href: "/type" }] }]}
        />
      </>,
    );

    await user.click(screen.getByRole("button", { name: "optical sizing" }));
    const heading = await screen.findByText("Optical sizing");
    expect(heading.className).toContain("text-balance");
    expect(
      screen.getByText("A calm visual grammar for AstraFoundry interfaces.").className,
    ).toContain("text-pretty");
  });

  it("Kbd, MenuItem shortcuts, and DatePicker use tabular-nums", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Kbd>⌘1</Kbd>
        <Menu>
          <MenuTrigger render={<Button variant="secondary" />}>File</MenuTrigger>
          <MenuPopup>
            <MenuItem shortcut="⌘2">Duplicate</MenuItem>
          </MenuPopup>
        </Menu>
        <DatePicker
          label="Start date"
          placeholder="Select date"
          defaultValue={new Date(2026, 10, 18)}
          format={(d) => d.toISOString().slice(0, 10)}
        />
      </>,
    );

    const kbd = screen.getByText("⌘1");
    expect(kbd.className).toContain("tabular-nums");
    expect(kbd.className).toContain("whitespace-nowrap");
    expect(kbd.className).toContain("text-[11px]");

    expect(screen.getByText("2026-11-18").className).toContain("tabular-nums");

    await user.click(screen.getByRole("button", { name: "File" }));
    const menuShortcut = await screen.findByText("⌘2");
    expect(menuShortcut.className).toContain("tabular-nums");
    expect(menuShortcut.className).toContain("tracking-wide");
  });

  it("CommandItem shortcuts use tabular-nums and tracking-wide", async () => {
    render(
      <Command open items={["Jump"]} label="Commands">
        <CommandList>
          {(item: string) => (
            <CommandItem key={item} value={item} shortcut="⌘3">
              {item}
            </CommandItem>
          )}
        </CommandList>
      </Command>,
    );

    const cmdShortcut = await screen.findByText("⌘3");
    expect(cmdShortcut.className).toContain("tabular-nums");
    expect(cmdShortcut.className).toContain("tracking-wide");
  });

  it("LocaleSwitch and LocaleList apply an explicit system font stack on locale options", async () => {
    const user = userEvent.setup();
    const links = [
      { locale: "en", tag: "en", name: "English", href: "/en", current: true },
      { locale: "zh", tag: "zh-CN", name: "简体中文", href: "/zh", current: false },
    ];
    render(
      <>
        <LocaleList label="Languages inline" links={links} />
        <LocaleSwitch label="Language menu" links={links} />
      </>,
    );

    const inlineZh = screen.getByRole("link", { name: "简体中文" });
    expect(inlineZh.className).toContain("font-[system-ui,-apple-system,sans-serif]");

    await act(async () => {
      await user.click(screen.getByRole("button", { name: "Language menu" }));
    });
    const zhLinks = await screen.findAllByRole("link", { name: "简体中文" });
    expect(zhLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of zhLinks) {
      expect(link.className).toContain("font-[system-ui,-apple-system,sans-serif]");
    }
  });
});
