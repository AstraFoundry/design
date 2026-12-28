# Sunbeam Motion Lab

This example translates [Damini Maurya’s 32-second interaction study](https://x.com/UxDamini_/status/2136863080235868256) into an interactive React scene. The example uses a 960 × 720 design surface. The study supplies the interaction sequence. Both pages compile the same [Sunbeam design tokens and materials](../../packages/web/DESIGN.md) as the Web library. The scene uses a warm dotted canvas and floating panels, with recessed tracks and a raised face for the selected value. The yellow action follows the current chapter. Ink carries selection and the green dot indicates a live reading.

Use the theme button to inspect the scene in light or dark mode. The workbench opens with raised panels. Switch to Flat there to check the same controls on page chrome. Both builds embed the fonts used by the documentation.

## Run from the repository root

```sh
pnpm install --frozen-lockfile
pnpm --filter motion-lab build
pnpm --filter motion-lab workbench
```

- Open `examples/motion-lab/dist/index.html` for the 21-widget scene. Start playback explicitly, step by frame, change the speed or choose a chapter. Interacting with a widget pauses the track. Seeking clears local overrides and restores the scheduled state. Timecode shows minutes, seconds and frame number.
- Open `examples/motion-lab/dist/workbench.html` to try the library components in 21 examples with source code, English and Chinese copy, and flat and raised surfaces. These examples also cover the workspace controls outside the original scene. The builder embeds the local demo sources, voice sample and available backdrop files.
- Run `pnpm check` for the library, Go package, coverage and example checks. Run `pnpm docs:build` for the static documentation site.

### What belongs where

| Scope | Interfaces |
| --- | --- |
| Enhanced controls | Meter and Progress rings, vertical Slider, Avatar status, AvatarGroup disclosure |
| Values and time | AnimatedNumber, Sparkline, MiniBarChart, DotMatrixChart, Countdown, DateStrip, Dial |
| Attachments and media | FileUpload, AttachmentList, UploadQueue, Waveform, VoiceMessage, PhotoStack, ImageGallery |
| Workspaces | DataTable, ResizablePanels, TreeView, TagInput, Timeline, Stat, Stepper, Carousel, DateRangePicker |

Import DateRangePicker from `@astrafoundry/design/ui/calendar` with react-day-picker installed. The other entries above use `@astrafoundry/design/ui`. The native package adds ProgressRing, MeterRing, VerticalSlider and AvatarWithStatus.

The four camera moves, travel map, team room, mug, flight tracker, health trace and two playful buttons are local compositions. The source clip is silent. The voice control in the scene simulates time, while the separate VoiceMessage example plays a bundled Flite voice recording. The upload queue, location, health readings, hardware controls and joining a call use local state. Applications provide their own services and handle uploaded files.

### Reproduce the frame comparison

Use a local copy of the original clip, 960 frames at 30 fps. Install FFmpeg with libx264, Python 3.10 or later and Chromium, then run the following in this folder.

```sh
python -m pip install playwright opencv-python-headless numpy
# Install the Playwright browser if Chromium is not on PATH.
python -m playwright install chromium
python compare.py /path/to/reference.mp4
```

The script drives the built consumer with an integer frame clock, disables incidental CSS transitions for capture, measures each screenshot against its reference, and writes the results to `dist/review/`. It uses the full 960 × 720 canvas for each comparison. The PNG captures, two CSV files, review player and side-by-side video stay outside git. Use `--out` to select another directory. Only use `--reuse` with a matching capture and browser layout.

| Output | Interpretation |
| --- | --- |
| review.html | Standalone player with source, render, paired and RGB difference modes, timeline and worst frame per module |
| compare.mp4 | Source on the left and React on the right. The 30 fps streams share frame numbers, starting at 0. |
| frames.csv | Per-frame luma SSIM (11 × 11 Gaussian, sigma 1.5), mean absolute 8-bit luma error, percent of pixels differing by at least 32 levels, frame-to-frame motion and the mean absolute error of the two motion maps |
| regions.csv | The same SSIM map and luma error averaged over each fully visible component box. The coordinates are CSS pixels in the comparison surface. Overlays can cover other elements. |

The scores are computed before H.264 encoding. The player shows decoded frames. The background contributes to the global score, and text rendering differs across operating systems. The scene deliberately changes panel geometry, typography, color and materials. Region scores compare the same pixel coordinates, so a moved control can overlap different content in the reference. Use the reports to locate transitions for inspection. Neither the global nor the regional score measures design quality or functional equivalence.

### Assets

Portraits come from the repository's avatar package. Photo identifiers in [assets/sources.txt](assets/sources.txt) refer to `https://images.unsplash.com/photo-{id}` under the [Unsplash License](https://unsplash.com/license). The original clip, photographs from the clip and the author's skill files are not distributed in the repository. The local review export includes the supplied reference for comparison.
