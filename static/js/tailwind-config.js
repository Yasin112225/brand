/* ------------------------------------------------------------------ */
/*  NOIR ATELIER — Tailwind Configuration                             */
/*  Loaded right after the Tailwind CDN script on every page.         */
/*  Change brand colors / fonts here — every page updates at once.    */
/* ------------------------------------------------------------------ */

tailwind.config = {
  theme: {
    extend: {
      colors: {
        /* Dark luxury palette */
        noir: "#050505", /* primary background        */
        surface: "#101010", /* raised surfaces           */
        snow: "#F2F2F0", /* primary text              */
        smoke: "#8A8A8A", /* secondary text            */
        line: "#1E1E1E", /* borders / dividers        */
      },
      fontFamily: {
        sans: ['"Vazirmatn"', "system-ui", "sans-serif"],
        display: ['"Bodoni Moda"', '"Vazirmatn"', "serif"],
      },
      letterSpacing: {
        superwide: "0.35em",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      transitionDuration: {
        700: "700ms",
        1200: "1200ms",
      },
    },
  },
};
