import { definePreset } from "unocss";

interface PresetMoonOptions {}
export default definePreset((_options?: PresetMoonOptions) => {
  return {
    name: "@links/ui-preset",
    theme: {
      colors: {
        "canvas": {
          DEFAULT: "var(--canvas)",
        },
        "surface": {
          DEFAULT: "var(--surface)",
        },
        "ink": {
          DEFAULT: "var(--ink)",
        },
        "muted": {
          DEFAULT: "var(--muted)",
        },
        "line": {
          DEFAULT: "var(--line)",
        },
        "line-strong": {
          DEFAULT: "var(--line-strong)",
        },
        "accent": {
          DEFAULT: "var(--accent)",
        },
        "on-accent": {
          DEFAULT: "var(--on-accent)",
        },
        "accent-soft": {
          DEFAULT: "var(--accent-soft)",
        },
        "field": {
          DEFAULT: "var(--field-bg)",
        },
        "success": {
          DEFAULT: "var(--success)",
        },
        "danger": {
          DEFAULT: "var(--danger)",
        },
        "overlay": {
          DEFAULT: "var(--overlay)",
        },
      },
      borderRadius: {
        console: "var(--radius-console)",
      },
      zIndex: {
        1: "1",
        5: "5",
        10000: "10000",
      },
      boxShadow: {
        hard: "var(--shadow-hard)",
      },
      fontFamily: {
        "mono":
          'var(--jetbrains-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
        "dm-sans":
          "var(--dm-sans), -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen-Sans, Ubuntu, Cantarell, Helvetica Neue, sans-serif",
      },
      fontSize: {
        "moon-9": [
          "0.5625rem",
          {
            "line-height": "1rem",
          },
        ],
        "moon-9-caption": [
          "0.5625rem",
          {
            "line-height": "1rem",
            "letter-spacing": "0.0625rem",
          },
        ],
        "moon-10": [
          "0.625rem",
          {
            "line-height": "1rem",
          },
        ],
        "moon-10-caption": [
          "0.625rem",
          {
            "line-height": "1rem",
            "letter-spacing": "0.0313rem",
          },
        ],
        "moon-12": [
          "0.75rem",
          {
            "line-height": "1rem",
          },
        ],
        "moon-14": [
          "0.875rem",
          {
            "line-height": "1.5rem",
          },
        ],
        "moon-16": [
          "1rem",
          {
            "line-height": "1.5rem",
          },
        ],
        "moon-18": [
          "1.125rem",
          {
            "line-height": "1.5rem",
          },
        ],
        "moon-20": [
          "1.25rem",
          {
            "line-height": "2rem",
          },
        ],
        "moon-24": [
          "1.5rem",
          {
            "line-height": "2rem",
          },
        ],
        "moon-32": [
          "2rem",
          {
            "line-height": "2.5rem",
            "letter-spacing": "-0.03125rem",
          },
        ],
        "moon-40": [
          "2.5rem",
          {
            "line-height": "3rem",
            "letter-spacing": "-0.03125rem",
          },
        ],
        "moon-48": [
          "3rem",
          {
            "line-height": "3.5rem",
            "letter-spacing": "-0.0625rem",
          },
        ],
        "moon-56": [
          "3.5rem",
          {
            "line-height": "4rem",
            "letter-spacing": "-0.09375rem",
          },
        ],
        "moon-64": [
          "4rem",
          {
            "line-height": "4.5rem",
            "letter-spacing": "-0.125rem",
          },
        ],
        "moon-72": [
          "4.5rem",
          {
            "line-height": "4.75rem",
            "letter-spacing": "-0.15625rem",
          },
        ],
      },
      fontWeight: {
        regular: "400",
        semibold: "600",
      },
      animation: {
        keyframes: {
          "error":
            "{ 10%, 90% { transform: translate3d(-1px, 0, 0) } 20%, 80% { transform: translate3d(2px, 0, 0) } 30%, 50%, 70% { transform: translate3d(-4px, 0, 0) } 40%, 60% { transform: translate3d(4px, 0, 0) } }",
          "explode":
            "{ 0% { transform: translate(-50%, -50%) scale(0); opacity: 1 } 50% { transform: translate(-50%, -50%) scale(1); opacity: 0.4 } 80%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0 } }",
          "rotation": "{ 0% { transform: rotate(0deg) } 100% { transform: rotate(360deg) } }",
          "pulse2":
            "{ 10%, 90% { transform: translate3d(-1px, 0, 0) } 0% { transform: scale(1) } 70% { transform: scale(1); box-shadow: 0 0 0 30px transparent } 100% { transform: scale(1); box-shadow: 0 0 0 0 transparent } }",
          // Collapsible
          "collapsible-down": "{ from { height: 0 } to { height: var(--reka-collapsible-content-height) } }",
          "collapsible-up": "{ to { height: 0 } from { height: var(--reka-collapsible-content-height) } }",
          // Accordion
          "accordion-down": "{ from { height: 0 } to { height: var(--reka-accordion-content-height) } }",
          "accordion-up": "{ to { height: 0 } from { height: var(--reka-accordion-content-height) } }",
          // Toast
          "toast-hide": "{ 0% { opacity: 1 } 100% { opacity: 0 } }",
          "toast-slide-in-right":
            "{ 0% { transform: translateX(calc(100% + 1rem)) } 100% { transform: translateX(0) } }",
          "toast-slide-in-left":
            "{ 0% { transform: translateX(calc(-100% + 1rem)) } 100% { transform: translateX(0) } }",
          "toast-slide-in-down":
            "{ 0% { transform: translateY(calc(100% + 1rem)) } 100% { transform: translateY(0) } }",
          "toast-slide-in-up": "{ 0% { transform: translateY(calc(-100% + 1rem)) } 100% { transform: translateY(0) } }",
          "toast-swipe-out":
            "{ 0% { transform: translateX(var(--reka-toast-swipe-end-x)) } 100% { transform: translateX(100%) } }",
        },
        durations: {
          "pulse2": "1.5s",
          "error": ".82s",
          // Collapsible
          "collapsible-down": "150ms",
          "collapsible-up": "150ms",
          // Accordion
          "accordion-down": "150ms",
          "accordion-up": "150ms",
          // Toast
          "toast-hide": "150ms",
          "toast-slide-in-right": "150ms",
          "toast-slide-in-left": "150ms",
          "toast-slide-in-down": "150ms",
          "toast-slide-in-up": "150ms",
          "toast-swipe-out": "100ms",
        },
        counts: {
          pulse2: "infinite",
          error: "1",
        },
        fillMode: {
          error: "both",
        },
        timingFns: {
          "pulse2": "ease-out",
          "error": "cubic-bezier(.36,.07,.19,.97)",
          // Collapsible
          "collapsible-down": "ease-in-out",
          "collapsible-up": "ease-in-out",
          // Accordion
          "accordion-down": "ease-out",
          "accordion-up": "ease-out",
          // Toast
          "toast-hide": "ease-in forwards",
          "toast-slide-in-right": "cubic-bezier(0.16, 1, 0.3, 1)",
          "toast-slide-in-left": "cubic-bezier(0.16, 1, 0.3, 1)",
          "toast-slide-in-down": "cubic-bezier(0.16, 1, 0.3, 1)",
          "toast-slide-in-up": "cubic-bezier(0.16, 1, 0.3, 1)",
          "toast-swipe-out": "ease-out forwards",
        },
      },
    },
  };
});
