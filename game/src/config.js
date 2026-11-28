// Moon Window — shadows settling into moonlight: the one place this entry's look, feel and pace are set.
// Change a number here and the whole session — ring, dimming, breathing — follows.
export const TITLE = "Moon Window \u2014 shadows settling into moonlight";
export const HINT = "Turn the panels slowly until the moonlit window is whole.";
export const SHAPE = "panel";
export const LAYOUT = "arc";
export const PIECE_COUNT = 4;
export const CENTER = "moon";
export const PALETTE = {
  bgTop: "#141c2e", bgBottom: "#0a0e1a",
  accent: "#9db8e8", glow: "#cdd9f2",
  piece: "#7d9cc9", slot: "#3d4f73", text: "#dfe8f7",
};
export const BREATHE = { inhale: 5, exhale: 7, cycles: 3 };
/** How far a piece may sit from its slot (radians) and still count as settled. */
export const SETTLE_TOLERANCE = 0.09;
/** The ring's gentle turning speed, radians per second, under the autopilot and keys. */
export const TURN_SPEED = 0.22;
/** Fixed-step seconds the world advances per step; the loop and the shots share it. */
export const STEP = 1 / 60;
export const WIDTH = 1280;
export const HEIGHT = 480;
