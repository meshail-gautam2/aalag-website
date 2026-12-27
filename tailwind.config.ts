import type { Config } from 'tailwindcss';

/**
 * Tokens for the AALAG site. Every colour traces to the logo (navy ink, teal brain) or to a
 * programme's own hue; nothing here is decorative.
 *
 * `brand.*` names are kept so existing class names keep working; their values changed in the
 * redesign. Teal for TEXT is `brand.tealInk` — the logo teal itself is only 2:1 on white and is
 * used as a fill (buttons, fields), never as text on a light ground.
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          /** Ink and the navy fields. From the logo's dark disc. */
          dark: '#13212D',
          /** Secondary text on light grounds: 8.6:1 on white. */
          muted: '#475561',
          /** The logo teal. Fills only: the primary action and the one live state. */
          accent: '#5CC8D4',
          /** Teal that can carry text on white: 5.3:1. */
          tealInk: '#16707C',
          /** Kept for legacy class names; same as tealInk. */
          accentDark: '#16707C',
          /** The tone step between surfaces. */
          light: '#EEF2F4',
          /** A second, quieter step. */
          mist: '#F6F8F9',
        },
      },
      fontFamily: {
        sans: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1320px',
      },
      borderRadius: {
        /** Round means pressable. Fields, media and panels stay square. */
        pill: '9999px',
      },
    },
  },
  plugins: [],
};

export default config;
