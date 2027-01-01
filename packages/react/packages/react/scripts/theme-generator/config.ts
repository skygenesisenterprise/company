/**
 * company Theme Configuration
 *
 * Single source of truth for all semantic color tokens and typography.
 * This config is used to generate:
 * - theme-company.css (base theme)
 * - theme-fedramp.css (fedramp overrides)
 * - Any future theme files
 *
 * Visual language: Microsoft Fluent 2 + Microsoft Teams.
 * References:
 * - https://fluent2.microsoft.design/design-tokens
 * - https://fluent2.microsoft.design/color-tokens2
 * - https://fluent2.microsoft.design/typography
 * - https://github.com/microsoft/fluentui/tree/master/packages/tokens/src
 *   (global/colors.ts, global/brandColors.ts, global/fonts.ts,
 *    alias/lightColor.ts, alias/teamsDarkColor.ts)
 *
 * Token naming:
 * - Key = current token name used in codebase
 * - newName = future name (empty string = no migration planned)
 */

import type { ThemeConfig } from "./types.js";

export const THEME_CONFIG: ThemeConfig = {
  /**
   * Text color tokens
   * Used with: text-{token}
   * CSS variable: --text-color-{token}
   */
  text: {
    "company-default": {
      newName: "",
      description: "Fluent colorNeutralForeground1",
      theme: {
        company: {
          light: "var(--color-company-grey-14, #242424)",
          dark: "var(--color-company-white, #ffffff)",
        },
      },
    },
    "company-inverse": {
      newName: "",
      theme: {
        company: {
          light: "var(--color-company-white, #ffffff)",
          dark: "var(--color-company-grey-14, #242424)",
        },
      },
    },
    "company-strong": {
      newName: "",
      theme: {
        company: {
          light: "var(--color-company-grey-10, #1a1a1a)",
          dark: "var(--color-company-white, #ffffff)",
        },
      },
    },
    "company-subtle": {
      newName: "",
      description: "Fluent colorNeutralForeground3",
      theme: {
        company: {
          light: "var(--color-company-grey-38, #616161)",
          dark: "var(--color-company-grey-68, #adadad)",
        },
      },
    },
    "company-inactive": {
      newName: "",
      description: "Fluent colorNeutralForegroundDisabled",
      theme: {
        company: {
          light: "var(--color-company-grey-74, #bdbdbd)",
          dark: "var(--color-company-grey-36, #5c5c5c)",
        },
      },
    },
    "company-placeholder": {
      newName: "",
      description: "Fluent colorNeutralForeground4",
      theme: {
        company: {
          light: "var(--color-company-grey-44, #707070)",
          dark: "var(--color-company-grey-60, #999999)",
        },
      },
    },
    "company-brand": {
      newName: "",
      description: "Teams brand foreground (Fluent colorBrandForeground1)",
      theme: {
        company: {
          light: "var(--color-company-brand-80, #5b5fc7)",
          dark: "var(--color-company-brand-100, #7f85f5)",
        },
      },
    },
    "company-link": {
      newName: "",
      description: "Fluent colorBrandForegroundLink (Teams brand)",
      theme: {
        company: {
          light: "var(--color-company-brand-70, #4f52b2)",
          dark: "var(--color-company-brand-100, #7f85f5)",
        },
      },
    },
    "company-info": {
      newName: "",
      description: "Fluent blue informational foreground",
      theme: {
        company: {
          light: "#005a9e",
          dark: "#479ef5",
        },
      },
    },
    "company-success": {
      newName: "",
      description: "Fluent colorStatusSuccessForeground1",
      theme: {
        company: {
          light: "var(--color-company-emerald-700, #0e700e)",
          dark: "var(--color-company-emerald-400, #54b054)",
        },
      },
    },
    "company-danger": {
      newName: "",
      description: "Fluent colorStatusDangerForeground1",
      theme: {
        company: {
          light: "var(--color-company-red-700, #bc2f32)",
          dark: "var(--color-company-red-400, #e37d80)",
        },
      },
    },
    "company-warning": {
      newName: "",
      description: "Fluent warning foreground",
      theme: {
        company: {
          light: "#bc4b09",
          dark: "var(--color-company-orange-300, #faa06b)",
        },
      },
    },

    /*
     * Badge text color tokens
     * Subtle variants need colored text; inverted needs flipping text
     */
    "company-badge-orange-subtle": {
      newName: "",
      description: "Text color for subtle orange badge",
      theme: {
        company: {
          light: "var(--color-company-orange-800, #8a3707)",
          dark: "var(--color-company-orange-200, #fdcfb4)",
        },
      },
    },
    "company-badge-teal-subtle": {
      newName: "",
      description: "Text color for subtle teal badge",
      theme: {
        company: {
          light: "var(--color-company-teal-800, #02494c)",
          dark: "var(--color-company-teal-200, #9bd9db)",
        },
      },
    },
    "company-badge-neutral-subtle": {
      newName: "",
      description: "Text color for subtle neutral badge",
      theme: {
        company: {
          light: "var(--color-company-grey-26, #424242)",
          dark: "var(--color-company-grey-84, #d6d6d6)",
        },
      },
    },
    "company-badge-inverted": {
      newName: "",
      description:
        "Text color for inverted badge (white in light, black in dark)",
      theme: {
        company: {
          light: "var(--color-company-white, #ffffff)",
          dark: "var(--color-company-black, #000000)",
        },
      },
    },
  },

  /**
   * Color tokens
   * Used with: bg-{token}, border-{token}, ring-{token}, etc.
   * CSS variable: --color-{token}
   */
  color: {
    "company-canvas": {
      newName: "",
      description: "Fluent colorNeutralBackground2",
      theme: {
        company: {
          light: "var(--color-company-grey-98, #fafafa)",
          dark: "var(--color-company-grey-14, #242424)",
        },
        fedramp: {
          light: "#5b697c",
          dark: "#5b697c",
        },
      },
    },
    "company-elevated": {
      newName: "",
      description: "Fluent elevated/card surface",
      theme: {
        company: {
          light: "var(--color-company-white, #ffffff)",
          dark: "var(--color-company-grey-20, #333333)",
        },
      },
    },
    "company-recessed": {
      newName: "",
      description: "Fluent colorNeutralBackground3",
      theme: {
        company: {
          light: "var(--color-company-grey-96, #f5f5f5)",
          dark: "var(--color-company-grey-12, #1f1f1f)",
        },
      },
    },
    "company-base": {
      newName: "",
      description: "Fluent colorNeutralBackground1",
      theme: {
        company: {
          light: "var(--color-company-white, #ffffff)",
          dark: "var(--color-company-grey-16, #292929)",
        },
        fedramp: {
          light: "#5b697c",
          dark: "#5b697c",
        },
      },
    },
    "company-tint": {
      newName: "",
      description: "Fluent subtle background hover",
      theme: {
        company: {
          light: "var(--color-company-grey-96, #f5f5f5)",
          dark: "var(--color-company-grey-22, #383838)",
        },
      },
    },
    "company-contrast": {
      newName: "",
      description: "Fluent colorNeutralBackgroundInverted",
      theme: {
        company: {
          light: "var(--color-company-grey-16, #292929)",
          dark: "var(--color-company-white, #ffffff)",
        },
      },
    },
    "company-overlay": {
      newName: "",
      theme: {
        company: {
          light: "var(--color-company-white, #ffffff)",
          dark: "var(--color-company-grey-16, #292929)",
        },
      },
    },
    "company-control": {
      newName: "",
      description: "Input and control surface",
      theme: {
        company: {
          light: "var(--color-company-white, #ffffff)",
          dark: "var(--color-company-grey-16, #292929)",
        },
      },
    },
    "company-interact": {
      newName: "",
      description: "Fluent pressed/selected neutral surface",
      theme: {
        company: {
          light: "var(--color-company-grey-88, #e0e0e0)",
          dark: "var(--color-company-grey-24, #3d3d3d)",
        },
      },
    },
    "company-fill": {
      newName: "",
      description: "Fluent neutral fill",
      theme: {
        company: {
          light: "var(--color-company-grey-90, #e6e6e6)",
          dark: "var(--color-company-grey-20, #333333)",
        },
      },
    },
    "company-fill-hover": {
      newName: "",
      description: "Fluent neutral fill hover",
      theme: {
        company: {
          light: "var(--color-company-grey-96, #f5f5f5)",
          dark: "var(--color-company-grey-22, #383838)",
        },
      },
    },
    "company-brand": {
      newName: "",
      description: "Fluent colorBrandBackground (Teams brand[80]/[70])",
      theme: {
        company: {
          light: "var(--color-company-brand-80, #5b5fc7)",
          dark: "var(--color-company-brand-70, #4f52b2)",
        },
      },
    },
    "company-brand-hover": {
      newName: "",
      description: "Fluent colorBrandBackgroundHover (Teams brand[70]/[80])",
      theme: {
        company: {
          light: "var(--color-company-brand-70, #4f52b2)",
          dark: "var(--color-company-brand-80, #5b5fc7)",
        },
      },
    },
    "company-brand-subtle": {
      newName: "",
      description: "Fluent colorBrandBackground2 (Teams brand[160]/[20])",
      theme: {
        company: {
          light: "var(--color-company-brand-160, #e8ebfa)",
          dark: "var(--color-company-brand-20, #2f2f4a)",
        },
      },
    },
    "company-line": {
      newName: "",
      description: "Fluent colorNeutralStroke2",
      theme: {
        company: {
          light: "var(--color-company-grey-88, #e0e0e0)",
          dark: "var(--color-company-grey-32, #525252)",
        },
      },
    },
    "company-hairline": {
      newName: "",
      description: "Fluent colorNeutralStroke3",
      theme: {
        company: {
          light: "var(--color-company-grey-94, #f0f0f0)",
          dark: "var(--color-company-grey-24, #3d3d3d)",
        },
        fedramp: {
          light: "#c8d4e5",
          dark: "#c8d4e5",
        },
      },
    },
    "company-focus": {
      newName: "",
      description: "Fluent colorStrokeFocus2",
      theme: {
        company: {
          light: "var(--color-company-black, #000000)",
          dark: "var(--color-company-white, #ffffff)",
        },
      },
    },
    "company-shadow-edge": {
      newName: "",
      description: "Fluent shadow key color",
      theme: {
        company: {
          light: "rgba(0, 0, 0, 0.14)",
          dark: "rgba(0, 0, 0, 0.28)",
        },
      },
    },
    "company-shadow-drop": {
      newName: "",
      description: "Fluent shadow ambient color",
      theme: {
        company: {
          light: "rgba(0, 0, 0, 0.12)",
          dark: "rgba(0, 0, 0, 0.24)",
        },
      },
    },
    "company-arrow-edge": {
      newName: "",
      description:
        "Arrow border edge fill for popover/tooltip arrows (visible in light mode). Matches the popup outline.",
      theme: {
        company: {
          light: "rgba(0, 0, 0, 0.1)",
          dark: "transparent",
        },
      },
    },
    "company-arrow-stroke": {
      newName: "",
      description:
        "Arrow border stroke fill for popover/tooltip arrows (visible in dark mode). Matches the popup outline.",
      theme: {
        company: {
          light: "transparent",
          dark: "var(--color-company-grey-32, #525252)",
        },
      },
    },
    "company-info-tint": {
      newName: "",
      theme: {
        company: {
          light: "#0078d414",
          dark: "#479ef526",
        },
      },
    },
    "company-info": {
      newName: "",
      description: "Fluent blue primary",
      theme: {
        company: {
          light: "#0078d4",
          dark: "#479ef5",
        },
      },
    },
    "company-warning-tint": {
      newName: "",
      description: "Fluent warning background (light #fff4ce, dark #433519)",
      theme: {
        company: {
          light: "var(--color-company-yellow-100, #fff4ce)",
          dark: "#433519",
        },
      },
    },
    "company-warning": {
      newName: "",
      description: "Fluent orange primary",
      theme: {
        company: {
          light: "var(--color-company-orange-500, #f7630c)",
          dark: "var(--color-company-orange-300, #faa06b)",
        },
      },
    },
    "company-danger-tint": {
      newName: "",
      theme: {
        company: {
          light: "#d134381a",
          dark: "#e37d801f",
        },
      },
    },
    "company-danger": {
      newName: "",
      description: "Fluent colorStatusDangerBackground3",
      theme: {
        company: {
          light: "var(--color-company-red-500, #d13438)",
          dark: "var(--color-company-red-500, #d13438)",
        },
      },
    },
    "company-success-tint": {
      newName: "",
      theme: {
        company: {
          light: "#107c101a",
          dark: "#54b0541f",
        },
      },
    },
    "company-success": {
      newName: "",
      description: "Fluent colorStatusSuccessBackground3",
      theme: {
        company: {
          light: "var(--color-company-emerald-600, #107c10)",
          dark: "var(--color-company-emerald-600, #107c10)",
        },
      },
    },

    /*
     * Banner background tokens
     * Pre-baked opacity per mode so banners don't need dark: overrides.
     */
    "company-banner-info": {
      newName: "",
      description: "Info banner background (Fluent blue tint60)",
      theme: {
        company: {
          light: "#f3f9fd",
          dark: "#082338",
        },
      },
    },
    "company-banner-warning": {
      newName: "",
      description: "Warning banner background (Fluent warning)",
      theme: {
        company: {
          light: "var(--color-company-yellow-100, #fff4ce)",
          dark: "#433519",
        },
      },
    },

    /*
     * Badge color tokens
     * Solid variants: vivid background, white text
     * Subtle variants: tinted background, darker text (flips in dark mode)
     */
    "company-badge-red": {
      newName: "",
      description: "Red badge background (Fluent status red)",
      theme: {
        company: {
          light: "var(--color-company-red-500, #d13438)",
          dark: "var(--color-company-red-500, #d13438)",
        },
      },
    },
    "company-badge-green": {
      newName: "",
      description: "Green badge background (Fluent status green)",
      theme: {
        company: {
          light: "var(--color-company-emerald-600, #107c10)",
          dark: "var(--color-company-emerald-600, #107c10)",
        },
      },
    },
    "company-badge-orange": {
      newName: "",
      description: "Orange badge background (Fluent pumpkin primary)",
      theme: {
        company: {
          light: "var(--color-company-orange-650, #ca5010)",
          dark: "var(--color-company-orange-650, #ca5010)",
        },
      },
    },
    "company-badge-purple": {
      newName: "",
      description: "Purple badge background (Fluent purple primary)",
      theme: {
        company: {
          light: "var(--color-company-purple-600, #5c2e91)",
          dark: "var(--color-company-purple-600, #5c2e91)",
        },
      },
    },
    "company-badge-teal": {
      newName: "",
      description: "Teal badge background (Fluent teal primary)",
      theme: {
        company: {
          light: "var(--color-company-teal-650, #038387)",
          dark: "var(--color-company-teal-650, #038387)",
        },
      },
    },
    "company-badge-blue": {
      newName: "",
      description: "Blue badge background (Fluent blue primary)",
      theme: {
        company: {
          light: "#0078d4",
          dark: "#0078d4",
        },
      },
    },
    "company-badge-neutral": {
      newName: "",
      description: "Neutral badge background (Fluent grey40)",
      theme: {
        company: {
          light: "var(--color-company-grey-40, #666666)",
          dark: "var(--color-company-grey-40, #666666)",
        },
      },
    },
    "company-badge-inverted": {
      newName: "",
      description:
        "Inverted badge background (Fluent grey14 in light, white in dark)",
      theme: {
        company: {
          light: "var(--color-company-grey-14, #242424)",
          dark: "var(--color-company-white, #ffffff)",
        },
      },
    },
  },

  /**
   * Typography tokens
   * Used with: text-{size} utilities
   * CSS variables: --text-{size}, --text-{size}--line-height
   *
   * Aligned with the Fluent 2 type ramp:
   * Caption 1 12/16, Body 1 14/20, Subtitle 2 16/22, Subtitle 1 20/28,
   * Title 3 24/32, Title 2 28/36, Title 1 32/40.
   *
   * Note: Typography is NOT theme-dependent (no light/dark mode).
   * Values are the same across color modes but may differ per theme.
   */
  typography: {
    xs: {
      newName: "",
      theme: {
        company: "12px",
      },
    },
    "xs--line-height": {
      newName: "",
      theme: {
        company: "16px",
      },
    },
    sm: {
      newName: "",
      theme: {
        company: "14px",
      },
    },
    "sm--line-height": {
      newName: "",
      theme: {
        company: "20px",
      },
    },
    base: {
      newName: "",
      theme: {
        company: "14px",
      },
    },
    "base--line-height": {
      newName: "",
      theme: {
        company: "20px",
      },
    },
    lg: {
      newName: "",
      theme: {
        company: "16px",
      },
    },
    "lg--line-height": {
      newName: "",
      theme: {
        company: "22px",
      },
    },
    xl: {
      newName: "",
      theme: {
        company: "20px",
      },
    },
    "xl--line-height": {
      newName: "",
      theme: {
        company: "28px",
      },
    },
    "2xl": {
      newName: "",
      theme: {
        company: "24px",
      },
    },
    "2xl--line-height": {
      newName: "",
      theme: {
        company: "32px",
      },
    },
    "3xl": {
      newName: "",
      theme: {
        company: "28px",
      },
    },
    "3xl--line-height": {
      newName: "",
      theme: {
        company: "36px",
      },
    },
    "4xl": {
      newName: "",
      theme: {
        company: "32px",
      },
    },
    "4xl--line-height": {
      newName: "",
      theme: {
        company: "40px",
      },
    },
  },
};

/** List of all available themes */
export const AVAILABLE_THEMES = ["company", "fedramp"] as const;
export type AvailableTheme = (typeof AVAILABLE_THEMES)[number];
