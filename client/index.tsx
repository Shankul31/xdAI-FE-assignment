import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { ErrorBoundary } from "react-error-boundary";

import App from "./App.tsx";
import { store } from "./redux/store.ts";
import ErrorFallback from "./components/ErrorFallback/ErrorFallback.tsx";
import { BrowserRouter } from "react-router-dom";
import GlobalSnackbar from "./components/GlobalSnackbar/GlobalSnackbar.tsx";

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => {
        window.location.reload();
      }}
    >
      <BrowserRouter>
        <App />
      </BrowserRouter>
      <GlobalSnackbar />
    </ErrorBoundary>
  </Provider>
);
