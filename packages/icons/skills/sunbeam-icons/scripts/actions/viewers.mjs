import { family } from "./badges.mjs";
import { portrait } from "./profiles.mjs";
family("user-round", "heart info sparkle star sync");
family("user", "sparkle sync");
portrait(true, "lock minus pen plus search x");
portrait(false, "search shield star x");

// Each person turns towards the other before the response. The upper
// edge of each shoulder follows its own head with a slight delay.
for (const round of [false, true]) {
  const { move } = family(
    round ? "users-round" : "users",
    round
      ? "check cog heart lock minus plus search star sync x"
      : "alert check clock cog heart info lock minus plus right search star sync x",
    {
      drawing:
        '<circle cx="5.27" cy="5.57" r="1.94"/><circle cx="11.69" cy="3.68" r="1.54"/>' +
        (round
          ? '<path d="M1.98 13.27Q1.98 9.71 5.37 9.71Q6.49 9.71 7.35 10.37"/>'
          : '<path d="M7.12 13.62H3.32Q1.97 13.62 1.97 12.27Q1.97 9.74 4.5 9.74H7.59"/>') +
        '<path d="M10.21 7.42Q12.08 6.47 13.93 7.29"/>',
    },
  );
  move(
    1,
    "13%{transform:translate(-.54px,.38px) scale(.91)}31%{transform:translate(1.12px,-.74px) scale(.94)}49%{transform:translate(.56px,.28px) scaleY(.89)}71%{transform:translate(-.61px,-.24px)}",
  );
  move(
    2,
    "23%{transform:translate(.46px,.31px) scale(.83)}46%{transform:translate(-.62px,-.41px)}62%{transform:translate(.52px,.33px) scale(.89)}78%{transform:translate(-.36px,-.21px)}",
  );
  move(
    3,
    "19%{transform:scaleX(.83)}38%{transform:scaleY(.81)}57%{transform:scaleX(.89)}",
    1.97,
    13.27,
  );
  move(
    4,
    "27%{transform:scaleX(.62)}53%{transform:none}69%{transform:scaleX(.81)}",
    12,
    7.24,
  );
}
{
  const { move } = family("utensils", "check", {
    drawing:
      '<path d="M2.34 2.12V5.34A2.12 2.12 0 0 0 6.58 5.34V2.12M4.46 2.12V13.87"/><path d="M13.42 7.11H10.13V6.31Q10.13 2.88 13.42 2.12Z"/>',
  });
  move(
    1,
    "16%{transform:rotate(-9deg) scale(.93)}34%{transform:rotate(6deg) scale(.89)}53%{transform:rotate(-7deg) scale(.94)}74%{transform:rotate(4deg)}",
    4.46,
    7.46,
  );
  move(
    2,
    "22%{transform:rotate(9deg) scale(.84)}41%{transform:translateX(-.47px) rotate(-11deg) scale(.79)}61%{transform:rotate(7deg) scale(.91)}78%{transform:rotate(-4deg)}",
    13.42,
    7.11,
  );
}
