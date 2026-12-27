import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  AttachmentList,
  FileUpload,
  ImageGallery,
  PhotoStack,
  UploadQueue,
  VoiceMessage,
  Waveform,
  type UploadItem,
} from "../src/ui/media.js";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("file selection", () => {
  it("allows selecting a file again and validates size and MIME wildcards on drop", async () => {
    const user = userEvent.setup();
    const picked = vi.fn(),
      rejected = vi.fn();
    render(
      <FileUpload
        label="Attach"
        description="Two files"
        accept=".pdf, image/*"
        multiple
        maxFiles={2}
        maxSize={4}
        onFiles={picked}
        onReject={rejected}
      />,
    );
    const input = screen.getByLabelText("Attach");
    const note = new File(["pdf"], "Notes.PDF");
    const photo = new File(["a"], "Field.jpg", { type: "image/jpeg" });
    const large = new File(["12345"], "large.pdf");
    const text = new File(["a"], "Plain.txt");
    await user.tab();
    expect(document.activeElement).toBe(input);
    await user.upload(input, note);
    await user.upload(input, note);
    expect(picked).toHaveBeenCalledTimes(2);
    const dataTransfer = { types: ["Files"], files: [text, large, note, photo, note] };
    fireEvent.dragOver(input, { dataTransfer });
    expect(input.parentElement?.hasAttribute("data-dragging")).toBe(true);
    fireEvent.drop(input, { dataTransfer });
    expect(input.parentElement?.hasAttribute("data-dragging")).toBe(false);
    expect(picked).toHaveBeenLastCalledWith([note, photo]);
    expect(rejected).toHaveBeenCalledWith([
      { file: text, reason: "type" },
      { file: large, reason: "size" },
      { file: note, reason: "count" },
    ]);
  });

  it("respects disabled drops and names errors", () => {
    const picked = vi.fn();
    render(<FileUpload label="Choose" disabled error="Too large" onFiles={picked} />);
    const input = screen.getByLabelText("Choose");
    fireEvent.drop(input, { dataTransfer: { files: [new File(["a"], "a")] } });
    expect(picked).not.toHaveBeenCalled();
    expect(input.getAttribute("aria-errormessage")).toBe(screen.getByRole("alert").id);
  });

  it("keeps links and removal independent", async () => {
    const item = { id: "a", name: "One", href: "/one" };
    const remove = vi.fn();
    render(
      <AttachmentList
        label="Attachments"
        items={[item]}
        onRemove={remove}
        removeLabel={(file) => "Remove " + file.name}
      />,
    );
    expect(screen.getByRole("link", { name: "One" }).getAttribute("href")).toBe("/one");
    await userEvent.click(screen.getByRole("button", { name: "Remove One" }));
    expect(remove).toHaveBeenCalledWith(item);
  });

  it("offers only available transitions and keeps pause/resume focus", async () => {
    const change = vi.fn();
    const actions = Object.fromEntries(
      ["pause", "resume", "cancel", "retry", "remove"].map((name) => [
        name,
        {
          label: (file: UploadItem) => name + " " + file.name,
          onClick: change,
        },
      ]),
    );
    const renderQueue = (status: UploadItem["status"], progress?: number) => (
      <UploadQueue
        label="Queue"
        items={[{ id: "a", name: "One", progress, status }]}
        statusLabels={{
          queued: "Queued",
          uploading: "Sending",
          paused: "Paused",
          error: "Error",
          complete: "Done",
        }}
        actions={actions}
      />
    );
    const { rerender } = render(renderQueue("queued"));
    const names = () =>
      screen.getAllByRole("button").map((el) => el.getAttribute("aria-label"));
    expect(names()).toEqual(["cancel One"]);
    rerender(renderQueue("uploading"));
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "pause One" }));
    expect(change).toHaveBeenCalledWith(expect.objectContaining({ status: "uploading" }));
    rerender(renderQueue("paused", 110));
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "resume One" }),
    );
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100");
    rerender(renderQueue("error"));
    expect(names()).toEqual(["retry One", "remove One"]);
    rerender(renderQueue("complete"));
    expect(names()).toEqual(["remove One"]);
    expect(screen.queryByRole("progressbar")).toBeNull();
  });
});

describe("audio", () => {
  const voice = {
    src: "/one.mp3",
    label: "Note",
    playLabel: "Play",
    pauseLabel: "Pause",
    seekLabel: "Seek",
    errorLabel: "Could not play",
    peaks: [0.2, 0.6, 0.5],
  };
  it("plots bounded samples, preserves silence and disables seeking without metadata", () => {
    const { rerender } = render(
      <Waveform label="Levels" currentTime={2} duration={3} peaks={[NaN, 2, -0.2]} />,
    );
    const plot = screen.getByRole("img", { name: "Levels" });
    expect(plot.outerHTML).not.toContain("NaN");
    expect(plot.querySelectorAll("rect[opacity='1']")).toHaveLength(2);
    rerender(<Waveform label="Seek" duration={0} peaks={[]} onSeek={() => {}} />);
    expect(screen.getByRole("slider").hasAttribute("disabled")).toBe(true);
  });
  it("follows the native playback clock, seeks, announces the end and resets on source change", async () => {
    const ended = vi.fn();
    const { container, rerender } = render(<VoiceMessage {...voice} onEnded={ended} />);
    const audio = container.querySelector("audio")!;
    Object.defineProperty(audio, "duration", { value: 12 });
    Object.defineProperty(audio, "paused", { value: true, writable: true });
    const play = vi.spyOn(audio, "play").mockResolvedValue();
    const pause = vi.spyOn(audio, "pause").mockImplementation(() => {});
    fireEvent.durationChange(audio);
    await userEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(play).toHaveBeenCalled();
    Object.assign(audio, { paused: false });
    fireEvent.playing(audio);
    fireEvent.timeUpdate(audio, { target: { currentTime: 3 } });
    const slider = screen.getByRole("slider");
    expect(slider.getAttribute("aria-valuetext")).toBe("0:03 / 0:12");
    fireEvent.change(slider, { target: { value: "8" } });
    expect(audio.currentTime).toBe(8);
    await userEvent.click(screen.getByRole("button", { name: "Pause" }));
    expect(pause).toHaveBeenCalled();
    audio.currentTime = 12;
    fireEvent.ended(audio);
    expect(ended).toHaveBeenCalledOnce();
    expect(slider.getAttribute("aria-valuetext")).toBe("0:12 / 0:12");
    fireEvent.keyDown(slider, { key: "ArrowLeft" });
    expect(audio.currentTime).toBe(11);
    rerender(<VoiceMessage {...voice} src="/two.mp3" />);
    expect(screen.getByRole("slider").hasAttribute("disabled")).toBe(true);
  });
  it("reports play rejections without entering the playing state", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockRejectedValue(new Error("blocked"));
    render(<VoiceMessage {...voice} />);
    await userEvent.click(screen.getByRole("button", { name: "Play" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Could not play");
    expect(screen.getByRole("button", { name: "Play" })).toBeTruthy();
  });
});

describe("gallery", () => {
  const images = ["Meadow", "Pines", "Rose", "Sea"].map((alt) => ({
    src: "/" + alt,
    alt,
  }));
  it("renders one named preview target and at most three images", () => {
    const { container, rerender } = render(<PhotoStack label="Trip" images={images} />);
    expect(
      screen.getByRole("button", { name: "Trip" }).querySelectorAll("img"),
    ).toHaveLength(3);
    rerender(<PhotoStack label="Trip" images={[]} />);
    expect(container.childElementCount).toBe(0);
  });
  it("navigates in a dialog and restores focus when dismissed", async () => {
    const user = userEvent.setup();
    const changed = vi.fn();
    render(
      <ImageGallery
        label="Trip"
        images={images}
        previousLabel="Back"
        nextLabel="Next"
        closeLabel="Done"
        onIndexChange={changed}
      />,
    );
    const trigger = screen.getByRole("button", { name: "Trip" });
    await user.click(trigger);
    await screen.findByRole("dialog", { name: "Trip" });
    screen.getByRole("group", { name: "1 / 4" }).focus();
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("img", { name: "Sea" })).toBeTruthy();
    expect(changed).toHaveBeenCalledWith(3);
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByRole("img", { name: "Meadow" })).toBeTruthy();
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(document.activeElement).toBe(trigger);
  });
});
