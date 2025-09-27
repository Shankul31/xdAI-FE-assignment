import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface SnackbarState {
  message: string | null;
  type: "success" | "error" | "info" | "warning";
  open: boolean;
}

const initialState: SnackbarState = {
  message: null,
  type: "info",
  open: false,
};

const snackbarSlice = createSlice({
  name: "snackbar",
  initialState,
  reducers: {
    showSnackbar: (
      state,
      action: PayloadAction<{ message: string; type?: SnackbarState["type"] }>
    ) => {
      state.message = action.payload.message;
      state.type = action.payload.type || "info";
      state.open = true;
    },
    hideSnackbar: (state) => {
      state.open = false;
      state.message = null;
    },
  },
});

export const { showSnackbar, hideSnackbar } = snackbarSlice.actions;
export default snackbarSlice.reducer;
