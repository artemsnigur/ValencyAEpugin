/**
 * Built-in palettes: one accent each, on a near-black ground of the same hue.
 *
 * Every accent carries white button text at 4.5:1 or more and stands out from
 * --surface at 3:1 or more.
 *
 * The ramp steps are literals rather than computed from the ground, so a new
 * colour is a change to the numbers in this file and the matching defaults in
 * variables.scss, and nothing else moves. No caller derives one token from
 * another.
 *
 * These are presets, not slots. They sit in a fixed row above the six user
 * slots so that saving over a slot can never cost you a built-in palette.
 */
export type Palette = {
  id: string;
  name: string;
  /** Page ground. The panel's outermost surface. */
  ground: string;
  /** Panel surface, one step up from the ground. */
  surface: string;
  /** Controls and rows that sit on a panel. */
  raised: string;
  /** Hairlines and control borders. */
  rule: string;
  /** Primary text. */
  ink: string;
  /** Secondary text: values, supporting copy. */
  ink2: string;
  /** Muted text: labels, units, disabled. The floor before contrast fails. */
  ink3: string;
  /** State only - active, selected, focused. Never decoration. */
  accent: string;
  /** Accent at panel weight, for fills behind accent-coloured text. */
  accentDim: string;
};

export const PALETTES: Palette[] = [
  {
    id: "indigo",
    name: "Indigo",
    ground: "#111216",
    surface: "#1a1c22",
    raised: "#24262e",
    rule: "#363a45",
    ink: "#e8e9ed",
    ink2: "#acafb9",
    ink3: "#767a86",
    accent: "#506bd8",
    accentDim: "#262d47",
  },
  {
    id: "vermilion",
    name: "Vermilion",
    ground: "#141211",
    surface: "#1f1b1a",
    raised: "#2a2523",
    rule: "#3e3734",
    ink: "#ece9e7",
    ink2: "#b5aeab",
    ink3: "#807774",
    accent: "#cb4a2c",
    accentDim: "#43261e",
  },
  {
    id: "pine",
    name: "Pine",
    ground: "#101312",
    surface: "#191e1c",
    raised: "#232927",
    rule: "#343d3a",
    ink: "#e7eae9",
    ink2: "#aab2af",
    ink3: "#747d7a",
    accent: "#2d8460",
    accentDim: "#1f372d",
  },
];

export const DEFAULT_PALETTE_ID = "indigo";

export const paletteById = (id: string): Palette => {
  for (let i = 0; i < PALETTES.length; i++) {
    if (PALETTES[i].id === id) return PALETTES[i];
  }
  return PALETTES[0];
};
