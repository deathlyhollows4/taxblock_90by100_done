import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        panel: "rgba(255,255,255,0.024)",
        line: "rgba(255,255,255,0.10)",
        strongLine: "rgba(255,255,255,0.18)",
        primary: "#ffffff",
        secondary: "#d1d5db",
        tertiary: "#9ca3af",
        muted: "#6b7280",
        cyan: "#00c3e3",
        blue: "#537ef4"
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"]
      },
      boxShadow: {
        glow: "0 22px 70px rgba(83,126,244,0.22)",
        card: "0 20px 60px rgba(0,0,0,0.32)"
      },
      backgroundImage: {
        brand: "linear-gradient(to right, #00c3e3, #537ef4)",
        soft: "radial-gradient(circle at 50% 0%, rgba(83,126,244,0.22), transparent 32rem)"
      }
    }
  },
  plugins: []
};

export default config;
