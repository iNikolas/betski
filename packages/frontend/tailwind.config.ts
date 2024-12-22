import type { Config } from "tailwindcss";
import daisyui from "daisyui";
import themes from "daisyui/src/theming/themes";
import typography from "@tailwindcss/typography";
import { colors, customBreakpoints, palette } from "./theme";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "secondary-semitransparent-gradient":
          "linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 44.5%, rgba(255, 255, 255, 0.05) 100%)",
        "base-gradient-fade":
          "linear-gradient(91.16deg, rgba(255, 255, 255, 0.05) 0.07%, rgba(255, 255, 255, 0) 44.51%, rgba(255, 255, 255, 0.05) 99.93%)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        ...colors,
      },
      screens: {
        ...Object.entries(customBreakpoints).reduce(
          (acc, [key, value]) => ({ ...acc, [key]: `${value}px` }),
          {}
        ),
      },
      maxWidth: {
        content: "1176px",
      },
    },
  },
  daisyui: {
    themes: [
      {
        light: {
          ...themes.light,
          ...palette,

          "--rounded-btn": "0.375rem",
          "--base-150": colors["base-150"],
        },
      },
    ],
  },
  plugins: [daisyui, typography],
} satisfies Config;
