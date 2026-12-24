// ---------------------------------------------------------------------------
// The picture of the header: the mailbox, its door and its flag
// ---------------------------------------------------------------------------
import { dotSvg, fadedIn, glowSvg, houseSvg, mixHex, pathSvg, rectSvg, screwSvg, shadowSvg, treeSvg, tuftSvg } from "./scene-kit.js";

const box = { blue: ["#1e62c9", "#2c67bd"], red: "#e53935", steel: "#8d98a6", bolt: "#dfe5eb" };

// The mailbox on its post, seen from its side, its door at the left. `mail`: the door down on the letters, the flag up;

// `loop` (s): the flag rises once in each.
const mailboxShape = (k, mail, loop) => {
  const b = k(...box.blue);
  const dark = mixHex(b, "#000000", 0.28);
  const light = mixHex(b, "#ffffff", 0.22);
  const post =
    rectSvg(332, 54, 11, 27, k("#8a5a34", "#6b4528")) + pathSvg("M335 56v24M339.5 58v22", "none", k("#6b4323", "#4f331e"), 0.9) +
      pathSvg("M322 56l10 9M353 56l-10 9", "none", k("#8a5a34", "#6b4528"), 3) +
    [326, 331, 346, 351].map((x) => tuftSvg(x, 81, k("#4d9438", "#4f9a6c"), 1)).join("") + dotSvg(323, 77, 2, "#ff6f91") + dotSvg(354, 76, 2, "#ffd166");
  const body = pathSvg("M290 56V28q0 -21 21 -21h62q21 0 21 21V56Z", b) + pathSvg("M311 7h62q12 0 17.5 9H328q-4 -9 -17 -9Z", light) +
    pathSvg("M340 36h22M340 41h16", "none", light, 1.6);
  const screws = (list) => list.map(([x, y]) => screwSvg(x, y, 1.1)).join("");
  // The flag turns around its foot: up with mail, lying along the box without.
  const turn = mail && loop ? `<animateTransform attributeName="transform" type="rotate" values="90 373 34;90 373 34;0 373 34;0 373 34" keyTimes="0;.2;.45;1" dur="${loop}s" repeatCount="indefinite"/>` : "";
  const flag = `<g${mail ? "" : ' transform="rotate(90 373 34)"'}>${rectSvg(371, 6, 4, 28, box.steel, 1)}${rectSvg(374, 2, 24, 15, box.red, 2)}${turn}</g>${dotSvg(373, 34, 3.4, box.bolt)}`;
  if (!mail)
    return post + body + pathSvg("M290 56V28q0 -21 21 -21t21 21V56Z", mixHex(b, "#000000", 0.12), dark, 1.6) + rectSvg(306, 26, 10, 4, box.bolt, 2) +
      pathSvg("M299 40h24", "none", dark, 2.2) + screws([[338, 13], [388, 13], [338, 51], [388, 51], [294, 51], [328, 51]]) +
      flag;
  const letters =
    `<g transform="rotate(-9 300 40)">${rectSvg(272, 27, 46, 27, "#ffffff", 1.5, 'stroke="#b9c5d1" stroke-width="1"')}${pathSvg("M272 28l23 15l23 -15", "none", "#b9c5d1", 1.5)}${rectSvg(307, 29.5, 8, 8, box.red, 1)}</g>` +
    `<g transform="rotate(5 300 46)">${rectSvg(276, 34, 44, 22, "#fff3cf", 1.5, 'stroke="#d8c48e" stroke-width="1"')}${pathSvg("M276 35l22 12l22 -12", "none", "#d8c48e", 1.5)}</g>`;
  return post + body + pathSvg("M290 56V28q0 -21 21 -21t21 21V56Z", "#12305f") + letters + pathSvg("M290 56H332L326 62H280Z", dark) +
    screws([[338, 13], [388, 13], [338, 51], [388, 51]]) + flag;
};

// The header: the mailbox in front of the houses of the street, lit while mail waits.
export const mailboxScene = (k, { mail, loop }) =>
  pathSvg("M196 80q70 -22 140 -12t120 -6V80Z", k("#cfe6cf", "#1f3a33")) + fadedIn(houseSvg(k, 222, 28) + treeSvg(270, 80, 0.8, k), 200, 246) +
    houseSvg(k, 406, 30, "#e3d8ec", "#7a86a8") +
  (mail ? glowSvg(330, 34, 110, k("#fff2b8", "#ffe08a"), k(0.95, 0.28), 70) : "") + shadowSvg(338, 18, k) + mailboxShape(k, mail, loop);
