"use client";

import { VoiceMessage } from "@astrafoundry/design/ui";

// The local speech sample was synthesized with Flite. Peaks are precomputed.
const peaks = [
  0.04, 0.03, 0.03, 0.9, 0.97, 0.88, 0.89, 0.96, 0.13, 0.16, 0.65, 0.8, 0.13, 0.89, 1,
  0.78, 0.93, 0.91, 0.95, 0.96, 0.44, 0.77, 0.97, 0.91, 0.74, 0.78, 0.97, 0.97, 0.13,
  0.65, 0.9, 0.89, 0.76, 0.85, 0.85, 0.76, 0.4, 0.04, 0.18, 0.5, 0.79, 0.83, 0.8, 0.84,
  0.69, 0.86, 0.84, 0.84, 0.84, 0.84, 0.84, 0.84, 0.81, 0.78, 0.8, 0.26, 0.38, 0.87, 0.81,
  0.87, 0.5, 0.11, 0.04, 0.03,
];

export default function Note() {
  return (
    <VoiceMessage
      className="w-full max-w-sm"
      src="/media/field-notes.mp3"
      label="语音留言"
      playLabel="播放留言"
      pauseLabel="暂停留言"
      seekLabel="调整播放位置"
      errorLabel="暂时无法播放，点击播放重试。"
      peaks={peaks}
      transcript={
        <details>
          <summary className="cursor-pointer">查看文字稿</summary>
          <p lang="en">
            I left the field notes in the blue folder. See you by the river at five.
          </p>
          <p>野外笔记放在蓝色文件夹里了。五点河边见。</p>
        </details>
      }
    />
  );
}
