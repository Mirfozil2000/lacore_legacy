/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.ts",
    "./src/**/*.tsx",
  ],
  theme: {
    backgroundSize: {
      fullWidth: "100% auto",
      fullHeight: "auto 100%",
    },
    screens: {
      mLaptop: "1980px",
      sLaptop: "1280px",
      bTablet: "1024px",
      mbTablet: "900px",
      mTablet: "850px",
      sTablet: "768px",
      sixGridBlockSpace: "700px",
      sbPhoneCatalog: "620px",
      bbbPhone: "550px",
      cartAmountCol: "514px",
      bbPhone: "490px",
      bPhone: "480px",
      mbPhone: "460px",
      mPhone: "420px",
      sPhone: "360px",
      ssPhone: "320px",
    },
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      boxShadow: {
        base: "0px 2px 6px 0px #27150D14",
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        ////////////
        tertiary: {
          DEFAULT: "hsl(var(--tertiary))",
        },
        white: {
          DEFAULT: "hsl(var(--white))",
        },
        grey: {
          DEFAULT: "hsl(var(--grey))",
        },
        green: {
          DEFAULT: "hsl(var(--green))",
        },
        red: {
          DEFAULT: "hsl(var(--red))",
        },
        ////////////
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      spacing: {
        carouselCardInnerWidth: "calc(100% - 100px)",
        bankCard: "calc( 100% - 112px )",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
