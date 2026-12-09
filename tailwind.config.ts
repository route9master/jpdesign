import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    screens: { sm: "560px", md: "768px", lg: "960px", xl: "1280px" },
    extend: {
      colors: {
        primary: { DEFAULT: "#2F4858", hover: "#243845" },
        accent: "#C9B48A",
        ink: "#161E24",
        surface: "#F2F4F5",
        body: "#374151",
        sub: "#5B6472",
        line: "#E3E7EA",
      },
      fontFamily: {
        sans: ['"Pretendard Variable"', "Pretendard", "-apple-system", '"Apple SD Gothic Neo"', '"Noto Sans KR"', "sans-serif"],
      },
      maxWidth: { container: "1360px" },
      borderRadius: { DEFAULT: "2px", sm: "2px", md: "4px" },
    },
  },
  plugins: [],
};
export default config;
