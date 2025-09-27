import { Snackbar, Alert } from "@mui/material";

import { useAppSelector, useAppDispatch } from "../../hooks/reduxHooks";
import { hideSnackbar } from "../../features/common/snackbarSlice";

export default function GlobalSnackbar() {
  const { message, type, open } = useAppSelector((s) => s.snackBar);
  const dispatch = useAppDispatch();

  const handleClose = () => dispatch(hideSnackbar());

  return (
    <Snackbar
      open={open}
      autoHideDuration={5000}
      onClose={handleClose}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      role="alert"
    >
      <Alert severity={type} onClose={handleClose}>
        {message}
      </Alert>
    </Snackbar>
  );
}
