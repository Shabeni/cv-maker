import {
  defineConfig,
  presetWind3,
  presetIcons,
  transformerDirectives,
} from "unocss";

import hazeuiPreset from "@haze-ui/preset";

export default defineConfig({
  presets: [
    presetIcons({ scale: 1.2 }),
    presetWind3(),
    hazeuiPreset(),
  ],

  transformers: [transformerDirectives()],

  theme: {
    colors: {
      /* ── Core surfaces ── */
      "surface-0": "var(--surface-0)",
      "surface-1": "var(--surface-1)",
      "surface-2": "var(--surface-2)",
      "surface-3": "var(--surface-3)",
      fg:       "var(--fg)",
      bg:       "var(--panel-bg)",
      "page-bg":"var(--page-bg)",
      "canvas-bg": "var(--canvas-bg)",

      /* ── Accent ── */
      accent: {
        DEFAULT: "var(--accent)",
        fg:      "var(--accent-fg)",
        hover:   "var(--accent-hover)",
        subtle:  "var(--accent-subtle)",
        ring:    "var(--accent-ring)",
      },

      /* ── Legacy aliases (keeps haze-ui components working) ── */
      primary:   { DEFAULT: "var(--primary)",   fg: "var(--primary-fg)" },
      secondary: { DEFAULT: "var(--secondary)", fg: "var(--secondary-fg)" },
      border:    "var(--border)",
      input:     "var(--input)",
      ring:      "var(--ring)",
      muted:     { DEFAULT: "var(--muted)", fg: "var(--muted-fg)" },

      /* ── Status ── */
      success: { DEFAULT: "var(--success)", subtle: "var(--success-subtle)" },
      warning: { DEFAULT: "var(--warning)", subtle: "var(--warning-subtle)" },
      danger:  { DEFAULT: "var(--danger)",  subtle: "var(--danger-subtle)" },
      info:    { DEFAULT: "var(--info)",    subtle: "var(--info-subtle)" },
    },

    fontFamily: {
      serif: "var(--font-serif)",
      sans: "var(--font-sans)",
      mono: "var(--font-mono)",
    },

    borderRadius: {
      card:  "var(--radius-card)",
      btn:   "var(--radius-btn)",
      input: "var(--radius-input)",
    },
  },

  shortcuts: {
    frow: "flex items-center gap3",
  },
});
