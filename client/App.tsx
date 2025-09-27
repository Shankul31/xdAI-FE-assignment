import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";

import theme from "./theme/globalTheme";
import { FormWizard, GlobalNav } from "./components";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalNav />
      <main>
        <FormWizard />
      </main>
    </ThemeProvider>
  );
}

export default App;
