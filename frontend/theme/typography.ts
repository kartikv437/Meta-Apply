import { Theme } from "@mui/material/styles";

const typography = (theme: Theme) => ({

  fontFamily: "var(--font-body)",

  /* DISPLAY */

  display00: {
  fontFamily: "var(--font-heading)",
  fontSize: "92px",
  fontWeight: 700,
  lineHeight: 1.2,

  [theme.breakpoints.down("lg")]: {
    fontSize: "72px",
    lineHeight: 1.2,
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "52px",
    lineHeight: 1.2,
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "36px",
    lineHeight: 1.2,
  },
},

  display01: {
    fontFamily: "var(--font-heading)",
    fontSize: "80px",
    fontWeight: 700,
    lineHeight: 1.2,

    [theme.breakpoints.down("md")]: {
      fontSize: "64px",
    },

    [theme.breakpoints.down("sm")]: {
      fontSize: "44px",
    },
  },

  display02: {
  fontFamily: "var(--font-heading)",
  fontWeight: 700,

  [theme.breakpoints.up("xs")]: {
    fontSize: "40px",
    lineHeight: "1.2",
  },

  [theme.breakpoints.up("sm")]: {
    fontSize: "40px",
    lineHeight: "1.2",
  },

  [theme.breakpoints.up("md")]: {
    fontSize: "42px",
    lineHeight: "1.2",
  },

  [theme.breakpoints.up("lg")]: {
    fontSize: "64px",
    lineHeight: "1.2",
  },

  [theme.breakpoints.up("xl")]: {
    fontSize: "72px",
    lineHeight: "1.2",
  },
},

  /* HEADINGS */

  heading03: {
    fontFamily: "var(--font-heading)",
    fontSize: "68px",
    fontWeight: 600,

    [theme.breakpoints.down("md")]: {
      fontSize: "52px",
      lineHeight: "62px",
    },

    [theme.breakpoints.down("sm")]: {
      fontSize: "40px",
      lineHeight: "48px",
    },
  },

  heading04: {
  fontFamily: "var(--font-heading)",
  fontWeight: 600,

  [theme.breakpoints.up("xs")]: {
    fontSize: "36px",
    lineHeight: "44px",
  },

  [theme.breakpoints.up("sm")]: {
    fontSize: "42px",
    lineHeight: "50px",
  },

  [theme.breakpoints.up("md")]: {
    fontSize: "48px",
    lineHeight: "58px",
  },

  [theme.breakpoints.up("lg")]: {
    fontSize: "54px",
    lineHeight: "64px",
  },

  [theme.breakpoints.up("xl")]: {
    fontSize: "60px",
    lineHeight: "72px",
  },
},

 heading05: {
  fontFamily: "var(--font-heading)",
  fontWeight: 600,

  [theme.breakpoints.up("xs")]: {
    fontSize: "32px",
    lineHeight: "40px",
  },

  [theme.breakpoints.up("sm")]: {
    fontSize: "38px",
    lineHeight: "46px",
  },

  [theme.breakpoints.up("md")]: {
    fontSize: "42px",
    lineHeight: "52px",
  },

  [theme.breakpoints.up("lg")]: {
    fontSize: "48px",
    lineHeight: "58px",
  },

  [theme.breakpoints.up("xl")]: {
    fontSize: "52px",
    lineHeight: "62px",
  },
},

  heading06: {
    fontFamily: "var(--font-heading)",
    fontSize: "48px",
    fontWeight: 600,

    [theme.breakpoints.down("md")]: {
      fontSize: "40px",
      lineHeight: "50px",
    },

    [theme.breakpoints.down("sm")]: {
      fontSize: "30px",
      lineHeight: "38px",
    },
  },

  heading07: {
    fontFamily: "var(--font-heading)",
    fontSize: "10px",
    fontWeight: 600,

    [theme.breakpoints.up("xs")]: {
      fontSize: "28px",
      lineHeight: "36px",
    },

    [theme.breakpoints.up("sm")]: {
      fontSize: "32px",
      lineHeight: "40px",
    },

    [theme.breakpoints.up("md")]: {
      fontSize: "34px",
      lineHeight: "42px",
    },
    [theme.breakpoints.up("lg")]: {
      fontSize: "36px",
      lineHeight: "44px",
    },

    [theme.breakpoints.up("xl")]: {
      fontSize: "40px",
      lineHeight: "48px",
    },
  },

  heading08: {
  fontFamily: "var(--font-heading)",
  fontWeight: 600,

  [theme.breakpoints.up("xs")]: {
    fontSize: "24px",
    lineHeight: "32px",
  },

  [theme.breakpoints.up("sm")]: {
    fontSize: "28px",
    lineHeight: "36px",
  },

  [theme.breakpoints.up("md")]: {
    fontSize: "30px",
    lineHeight: "38px",
  },

  [theme.breakpoints.up("lg")]: {
    fontSize: "34px",
    lineHeight: "42px",
  },

  [theme.breakpoints.up("xl")]: {
    fontSize: "36px",
    lineHeight: "44px",
  },
},

  heading09: {
  fontFamily: "var(--font-heading)",
  fontWeight: 600,

  [theme.breakpoints.up("xs")]: {
    fontSize: "24px",
    lineHeight: "32px",
  },

  [theme.breakpoints.up("sm")]: {
    fontSize: "26px",
    lineHeight: "34px",
  },

  [theme.breakpoints.up("md")]: {
    fontSize: "28px",
    lineHeight: "36px",
  },

  [theme.breakpoints.up("lg")]: {
    fontSize: "30px",
    lineHeight: "38px",
  },

  [theme.breakpoints.up("xl")]: {
    fontSize: "32px",
    lineHeight: "40px",
  },
},

heading10: {
  fontFamily: "var(--font-heading)",
  fontWeight: 600,

  [theme.breakpoints.up("xs")]: {
    fontSize: "24px",
    lineHeight: "32px",
  },

  [theme.breakpoints.up("sm")]: {
    fontSize: "26px",
    lineHeight: "34px",
  },

  [theme.breakpoints.up("md")]: {
    fontSize: "28px",
    lineHeight: "36px",
  },

  [theme.breakpoints.up("lg")]: {
    fontSize: "28px",
    lineHeight: "38px",
  },

  [theme.breakpoints.up("xl")]: {
    fontSize: "28px",
    lineHeight: "normal",
  },
},

 heading11: {
  fontFamily: "var(--font-heading)",
  fontWeight: 600,

  [theme.breakpoints.up("xs")]: {
    fontSize: "20px",
    lineHeight: "28px",
  },

  [theme.breakpoints.up("sm")]: {
    fontSize: "22px",
    lineHeight: "30px",
  },

  [theme.breakpoints.up("md")]: {
    fontSize: "22px",
    lineHeight: "30px",
  },

  [theme.breakpoints.up("lg")]: {
    fontSize: "24px",
    lineHeight: "32px",
  },

  [theme.breakpoints.up("xl")]: {
    fontSize: "24px",
    lineHeight: "32px",
  },
},

 heading12: {
  fontFamily: "var(--font-heading)",
  fontWeight: 600,

  [theme.breakpoints.up("xs")]: {
    fontSize: "18px",
    lineHeight: "26px",
  },

  [theme.breakpoints.up("sm")]: {
    fontSize: "19px",
    lineHeight: "28px",
  },

  [theme.breakpoints.up("md")]: {
    fontSize: "19px",
    lineHeight: "28px",
  },

  [theme.breakpoints.up("lg")]: {
    fontSize: "20px",
    lineHeight: "30px",
  },

  [theme.breakpoints.up("xl")]: {
    fontSize: "20px",
    lineHeight: "30px",
  },
},
  heading13: {
    fontFamily: "var(--font-heading)",
    fontSize: "18px",
    fontWeight: 600,

    [theme.breakpoints.down("sm")]: {
      fontSize: "16px",
      lineHeight: "24px",
    },
  },

  heading14: {
    fontFamily: "var(--font-heading)",
    fontSize: "16px",
    fontWeight: 600,
    lineHeight: "24px",
  },

  heading15: {
    fontFamily: "var(--font-heading)",
    fontSize: "14px",
    fontWeight: 600,
  },

  /* BODY */

  body01: {
    fontFamily: "var(--font-body)",
    fontSize: "28px",
    fontWeight: 400,

    [theme.breakpoints.down("sm")]: {
      fontSize: "22px",
      lineHeight: "34px",
    },
  },

  body02: {
  fontFamily: "var(--font-body)",
  fontWeight: 400,

  [theme.breakpoints.up("xs")]: {
    fontSize: "18px",
    lineHeight: "32px",
  },

  [theme.breakpoints.up("sm")]: {
    fontSize: "20px",
    lineHeight: "34px",
  },

  [theme.breakpoints.up("md")]: {
    fontSize: "22px",
    lineHeight: "36px",
  },

  [theme.breakpoints.up("lg")]: {
    fontSize: "24px",
    lineHeight: "36px",
  },

  [theme.breakpoints.up("xl")]: {
    fontSize: "24px",
    lineHeight: "36px",
  },
},

 body03: {
  fontFamily: "var(--font-body)",
  fontWeight: 400,
  fontSize: "20px",
  lineHeight: "32px",

  [theme.breakpoints.down("lg")]: {
    fontSize: "19px",
    lineHeight: "30px",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "18px",
    lineHeight: "28px",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "16px",
    lineHeight: "26px",
  },

  [theme.breakpoints.down(480)]: {
    fontSize: "15px",
    lineHeight: "24px",
  },
},
  body04: {
    fontFamily: "var(--font-body)",
    fontSize: "18px",
    fontWeight: 400,

    [theme.breakpoints.down("sm")]: {
      fontSize: "16px",
      lineHeight: "28px",
    },
  },

  body05: {
    fontFamily: "var(--font-body)",
    fontSize: "16px",
    fontWeight: 400,

    [theme.breakpoints.down("sm")]: {
      lineHeight: "26px",
    },
  },

  body06: {
    fontFamily: "var(--font-body)",
    fontSize: "14px",
    fontWeight: 400,

    [theme.breakpoints.down("sm")]: {
      lineHeight: "24px",
    },
  },

  body07: {
    fontFamily: "var(--font-body)",
    fontSize: "12px",
    fontWeight: 400,
  },

  body08: {
    fontFamily: "var(--font-body)",
    fontSize: "10px",
    fontWeight: 400,
  }

});

export default typography;