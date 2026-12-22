import { family } from "./badges.mjs";
import { score, trace } from "./score.mjs";
import { destination } from "./destinations.mjs";
family("memory-stick", "up x");

// Make room before a reply appears. Both hard stops are on the
// left bubble's clock so even a short tap finishes the conversation.
const circle = "M2.25 8.56A6.26 6.26 0 1 1 8.51 14.82H2.97Q2.25 14.82 2.25 14.1Z";
const soft =
  "M2.17 8.51Q2.17 2.92 8.64 2.92Q15.11 2.92 15.11 8.51Q15.11 14.1 8.64 14.1Q7.14 14.1 6.38 13.78L3.52 15.12Q2.24 15.63 2.59 14.23L3.11 11.87Q2.17 10.69 2.17 8.51Z";
const roundReply =
  "M21.43 6.05A4.39 4.39 0 1 0 17.04 10.44H20.73Q21.43 10.44 21.43 9.74Z";
const softReply =
  "M14.29 4.25Q14.29 1.65 11.22 1.65Q8.15 1.65 8.15 4.25Q8.15 6.85 11.22 6.85L12.13 6.74L13.92 7.33Q14.41 7.5 14.23 6.87L13.95 5.77Q14.29 5.2 14.29 4.25Z";
const smallReply = "M13.89 4.44A3.07 3.07 0 1 0 10.82 7.51H13.4Q13.89 7.51 13.89 7.02Z";
function exchange({ move, ink }, shapes, reply, badge = false) {
  move(
    shapes,
    "10%{transform:translate(.48px,.73px) scale(.88,.86)}21%,31%{transform:translate(-2.7px,4.26px) scale(.61)}45%{transform:translate(-.46px,-.47px) scale(.97)}57%,65%{transform:translate(-2.58px,4.09px) scale(.66)}80%{transform:translate(-.39px,.61px) scale(.88)}89%{transform:translate(.24px,-.32px) scale(1.01)}",
    9.15,
    9.21,
  );
  ink(
    reply,
    "18%,37%,55%,72%{opacity:0;transform:scale(.16)}26%{opacity:1;transform:scale(1.02)}31%{opacity:1;transform:scale(.94)}60%{opacity:1;transform:scale(.89)}65%{opacity:1;transform:none}",
    badge ? 10.82 : 17.04,
    badge ? 4.44 : 6.05,
    badge ? 1.23 : 2.01,
  );
}
export function conversation(base, marks, outline = soft) {
  const circular = outline === circle;
  const text = circular
    ? '<path d="M5.36 8.56h.06M8.48 8.56h.06M11.6 8.56h.06" stroke-width="2.22"/>'
    : '<path d="M6.31 8.51H10.97"/>';
  const a = family(base, marks, {
    drawing: `<g transform="translate(.5 .5) scale(.625)" stroke-width="2"><path d="${outline}"/>${text}</g>`,
  });
  exchange(a, [1, 2], circular ? smallReply : softReply, true);
}
conversation("message-circle", "alert check heart lock off plus x", circle);
conversation(
  "message",
  "ai bolt code cog dollar down exclamation flame heart key minus pause pin plus question",
);
for (const mark of "bolt code cog dollar down exclamation flame key minus pause pin search share spark star up user".split(
  " ",
)) {
  const a = score("message-circle-" + mark, 2680);
  exchange(a, 1, roundReply);
  if (mark === "user") {
    a.move(
      2,
      "14%,53%{transform:translate(-.97px,-.2px) scale(.79)}32%,69%{transform:translate(.74px,-.26px) scale(.89)}",
    );
    a.move(3, "21%,61%{transform:scaleX(.54)}39%,77%{transform:scaleX(1.07)}");
  } else destination(a.move, mark, 2);
}
{
  const { move } = score("message-circle-question", 2270);
  move(
    3,
    "17%{transform:rotate(-7deg) scale(.87)}38%{transform:rotate(4deg) scale(.92)}54%{transform:rotate(-3deg) scale(.98)}75%{transform:none}",
    12,
    12,
  );
  trace(move, 1, 24, 39);
  move(
    2,
    "17%,53%{transform:translateY(-1.6px) scale(.27)}69%{transform:scale(1.22)}78%{transform:scale(.81)}",
  );
}
