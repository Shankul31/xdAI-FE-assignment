import { combineReducers } from "@reduxjs/toolkit";

import errorReducer from "../features/common/errorSlice";
import snackBarReducer from "../features/common/snackbarSlice";
import formReducer from "../features/formSlice/formSlice";

const rootReducer = combineReducers({
  error: errorReducer,
  snackBar: snackBarReducer,
  form: formReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
