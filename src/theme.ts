import { createTheme, alpha } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    accent: Palette["primary"];
  }
  interface PaletteOptions {
    accent?: PaletteOptions["primary"];
  }
}

const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "hsl(210, 100%, 15%)",
      light: "hsl(210, 100%, 25%)",
      dark: "hsl(210, 100%, 10%)",
      contrastText: "#ffffff",
    },

    secondary: {
      main: "hsl(45, 100%, 45%)",
      light: "hsl(45, 100%, 55%)",
      dark: "hsl(45, 100%, 35%)",
      contrastText: "hsl(210, 100%, 15%)",
    },

    background: {
      default: "#f8fafc",
      paper: "#ffffff",
    },

    text: {
      primary: "hsl(210, 100%, 15%)",
      secondary: "hsl(210, 20%, 40%)",
    },

    accent: {
      main: "hsl(45, 100%, 45%)",
    },
  },

  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',

    h1: { fontWeight: 900 },
    h2: { fontWeight: 900 },
    h3: { fontWeight: 800 },
    h4: { fontWeight: 800 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },

    button: {
      textTransform: "none",
      fontWeight: 700,
      letterSpacing: "0.05em",
    },
  },

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#f8fafc",
        },
      },
    },

    /* ================= BUTTON ================= */

    MuiButton: {
      defaultProps: {
        variant: "contained",
        disableElevation: true,
      },

      styleOverrides: {
        root: {
          borderRadius: 16,
          padding: "10px 24px",
          transition: "all 0.25s ease",
        },

        contained: ({ theme }) => ({
          backgroundColor: theme.palette.secondary.main,
          color: theme.palette.primary.main,

          "&:hover": {
            backgroundColor: theme.palette.secondary.main,
            boxShadow: `0 6px 20px ${alpha(theme.palette.secondary.main, 0.1)}`,
          },

          "&:active": {
            transform: "translateY(0px)",
          },
        }),

        outlined: ({ theme }) => ({
          border: `2px solid ${theme.palette.secondary.main}`,
          color: theme.palette.primary.main,

          "&:hover": {
            backgroundColor: alpha(theme.palette.secondary.main, 0.05),
            borderColor: theme.palette.secondary.dark,
          },
        }),

        text: ({ theme }) => ({
          color: theme.palette.primary.main,

          "&:hover": {
            backgroundColor: alpha(theme.palette.primary.main, 0.05),
          },
        }),
      },
    },

    /* ================= CHIP ================= */

    MuiChip: {
      defaultProps: {
        variant: "filled",
      },

      styleOverrides: {
        root: {
          borderRadius: 10,
          fontWeight: 600,
        },

        filled: ({ theme }) => ({
          backgroundColor: theme.palette.secondary.main,
          color: theme.palette.primary.main,
        }),

        outlined: ({ theme }) => ({
          border: `1.5px solid ${theme.palette.secondary.main}`,
          color: theme.palette.secondary.main,
        }),
      },
    },

    /* ================= BADGE ================= */

    MuiBadge: {
      styleOverrides: {
        badge: ({ theme }) => ({
          backgroundColor: theme.palette.secondary.main,
          color: theme.palette.primary.main,
          fontWeight: 600,
          border: `2px solid ${theme.palette.primary.main}`,
        }),
      },
    },

    /* ================= PAPER & CARD ================= */

    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
        },
      },
    },

    MuiContainer: {
      defaultProps: {
        maxWidth: "xl",
      },
    },

    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
    },
  },
});

export default theme;
