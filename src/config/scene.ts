/**
 * Scene + laptop-screen calibration.
 *
 * Everything here is expressed in PIXELS OF THE ORIGINAL CAFÉ PHOTO (1672 × 941),
 * not in viewport pixels. The scene is scaled as one unit, so these numbers stay
 * correct at every window size.
 *
 * To re-align the screen: open the site with `?calibrate` in the URL. An outline of the
 * four corners is drawn over the photo; nudge the values below until it hugs the
 * laptop's display area exactly.
 */

export type Point = { x: number; y: number };

export const SCENE = {
  image: "/images/cafe.webp",
  width: 1672,
  height: 941,
} as const;

/** The four corners of the HP Victus display's active area, in photo pixels. */
export const SCREEN_CORNERS: { tl: Point; tr: Point; br: Point; bl: Point } = {
  tl: { x: 543, y: 408 },
  tr: { x: 1277, y: 408 },
  br: { x: 1330, y: 794 },
  bl: { x: 523, y: 794 },
};

/**
 * Size of the "virtual display" the portfolio is laid out in (CSS px).
 * The portfolio is designed at this size and then projected onto the four corners above.
 * 16:9 matches the real panel.
 */
export const SCREEN_SIZE = { width: 960, height: 540 } as const;

/**
 * The opaque screen is grown by this many virtual px on every side so the photo's
 * original on-screen content can never peek out at the edges. It only reaches into the
 * (black) bezel, never the keyboard or hinge.
 */
export const SCREEN_BLEED = 2;

/** "Focus Screen" mode: fraction of the viewport the laptop display should fill. */
export const FOCUS = { fillWidth: 0.9, fillHeight: 0.84 } as const;

/**
 * Look-around camera. The photo is shown slightly zoomed-in (`overscan`), and the pointer
 * pans the "camera" across the spare image around it: move the mouse down and you look down
 * toward the keyboard, up toward the ceiling, left/right toward the sides.
 * `focusStrength` is how much of that panning is kept while zoomed into the screen.
 */
export const LOOK = {
  overscan: 1.14,
  focusStrength: 0.18,
  /** Fraction of the spare image the camera may pan across (<1 keeps a safety margin). */
  panReach: 0.85,
  /** Degrees of perspective tilt at the extremes of the look range. */
  tiltDeg: 1.4,
  /** Resting head pose: 0 = centred on the photo, 1 = looking fully down. Shows the keyboard on load. */
  restDown: 0.9,
  /** Extra downward perspective tilt (degrees) at the resting pose. */
  restTiltDeg: 2.2,
  /** Vertical pan reach (can be higher than panReach: the rest pose keeps the top edge covered). */
  panReachY: 1.0,
} as const;

/** The iced Americano: clickable area, ring marker and info card, in photo pixels. */
export const COFFEE = {
  area: { x: 248, y: 605, w: 217, h: 275 },
  marker: { x: 357, y: 748 },
  card: { x: 258, y: 372, w: 248 },
} as const;

/** The laptop spec card: hit area on the lid, ring marker on the bezel, card above the lid. */
export const LAPTOP_PANEL = {
  area: { x: 1190, y: 378, w: 130, h: 30 },
  marker: { x: 1276, y: 396 },
  card: { x: 1030, w: 270, bottom: 352 },
} as const;

/** Ultra-wide screens crop the top of the photo, so the laptop card sits beside the lid instead. */
export const LAPTOP_PANEL_WIDE = {
  area: { x: 1330, y: 405, w: 40, h: 50 },
  marker: { x: 1348, y: 430 },
  card: { x: 1368, w: 204, y: 412 },
} as const;
