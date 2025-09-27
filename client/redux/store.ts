import { configureStore } from "@reduxjs/toolkit";

import rootReducer from "./rootReducer";
import axiosInstance from "../utils/axiosInstance";
import { showSnackbar } from "../features/common/snackbarSlice";

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
  devTools: import.meta.env?.MODE !== "production",
});

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    if (response.config.method !== "get") {
      const message = response.data?.message || "Request successful";
      store.dispatch(
        showSnackbar({
          message: message,
          type: "success",
        })
      );
    }
    return response;
  },
  (error) => {
    let message = "Something went wrong";
    if (error.code === "ECONNABORTED") {
      message = "Request timed out. Please try again.";
    } else if (error.response) {
      message =
        error.response.data?.error?.message ||
        error.response.data?.message ||
        error.response.data?.error ||
        `Error ${error.response.status}: ${error.response.statusText}`;
    } else if (error.request) {
      message = "No response from server. Please check your network.";
    } else {
      message = error.message || "Unexpected error occurred";
    }

    store.dispatch(showSnackbar({ message, type: "error" }));
    return Promise.reject(error);
  }
);

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
