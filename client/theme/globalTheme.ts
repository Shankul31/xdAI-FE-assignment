import { createTheme } from "@mui/material/styles";
import typography from "./typography";
import i18n from "../utils/i18n";

const theme = createTheme({
  direction: i18n.dir(),
  typography,
  palette: {
    primary: {
      main: "#0052CC",
      contrastText: "#fff",
    },
    secondary: {
      main: "#6c757d",
      contrastText: "#fff",
    },
    text: {
      primary: "rgba(0, 0, 0, 0.87)",
      secondary: "rgba(0, 0, 0, 0.6)",
      disabled: "rgba(0, 0, 0, 0.38)",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          fontFamily: "Poppins, Arial, Helvetica, sans-serif",
          margin: 0,
          padding: 0,
          boxSizing: "border-box",
        },
        "*": {
          fontFamily: "Poppins, Arial, Helvetica, sans-serif",
          boxSizing: "inherit",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          textTransform: "uppercase",
        },
      },
      defaultProps: {
        disableRipple: true,
      },
    },
  },
});

export default theme;
