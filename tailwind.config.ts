import type { Config } from "tailwindcss";

const config: Config = {
  // Diz ao Tailwind onde procurar classes para gerar o CSS.
  // Sem isso ele não sabe quais classes incluir no build final.
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      // Registra as fontes do projeto como classes Tailwind.
      // Assim você pode usar font-display e font-body direto no JSX.
      fontFamily: {
        display: ["Bebas Neue", "sans-serif"],
        body: ["Space Grotesk", "sans-serif"],
      },

      // Registra as cores da marca como classes Tailwind.
      // Ex: bg-apex-purple, text-apex-pink, border-apex-cyan
      colors: {
        apex: {
          black: "#06060a",
          dark: "#0f0f18",
          purple: "#7c3aed",
          "purple-light": "#a855f7",
          pink: "#ec4899",
          cyan: "#06b6d4",
          white: "#f8f8ff",
          gray: "#94a3b8",
        },
      },

      // Animações registradas como classes Tailwind.
      // Ex: animate-float, animate-glow, animate-spin-slow
      animation: {
        float: "float 4s ease-in-out infinite",
        glow: "glow 3s ease-in-out infinite",
        "spin-slow": "spinSlow 12s linear infinite",
        "fade-up": "fadeUp 0.8s ease forwards",
      },

      // Keyframes das animações — referenciadas acima.
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(-15deg)" },
          "50%": { transform: "translateY(-24px) rotate(-15deg)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(124,58,237,0.4)" },
          "50%": {
            boxShadow:
              "0 0 40px rgba(124,58,237,0.8), 0 0 80px rgba(168,85,247,0.3)",
          },
        },
        spinSlow: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(50px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },

      // Breakpoints customizados se precisar
      screens: {
        xs: "480px",
      },
    },
  },

  plugins: [],
};

export default config;
