import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type {
  FamilyFinancial,
  FormState,
  PersonalInfo,
  Situation,
} from "../../types/types";
import { submitForm } from "../../service/formService";

const initialState: FormState = {
  personalInfo: {
    name: "",
    nationalId: "",
    dob: "",
    gender: "",
    address: "",
    city: "",
    state: "",
    country: "",
    phone: "",
    email: "",
  },
  familyFinancial: {
    maritalStatus: "",
    dependents: 0,
    employmentStatus: "",
    monthlyIncome: 0,
    housingStatus: "",
  },
  situation: {
    currentSituation: "",
    employmentCircumstances: "",
    reasonForApplying: "",
  },
  submit: {
    loading: false,
    error: null,
    success: false,
  },
};

export const submitHandler = createAsyncThunk(
  "form/submit",
  async (data: any, { rejectWithValue }) => {
    try {
      const response = await submitForm(data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to submit form");
    }
  }
);

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    updatePersonalInfo(state, action: PayloadAction<Partial<PersonalInfo>>) {
      state.personalInfo = { ...state.personalInfo, ...action.payload };
    },
    updateFamilyFinancial(
      state,
      action: PayloadAction<Partial<FamilyFinancial>>
    ) {
      state.familyFinancial = { ...state.familyFinancial, ...action.payload };
    },
    updateSituation(state, action: PayloadAction<Partial<Situation>>) {
      state.situation = { ...state.situation, ...action.payload };
    },
    resetForm: () => initialState,
    resetSubmitState: (state) => {
      state.submit.loading = false;
      state.submit.success = false;
      state.submit.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitHandler.pending, (state) => {
        state.submit.loading = true;
        state.submit.success = false;
        state.submit.error = null;
      })
      .addCase(submitHandler.fulfilled, (state) => {
        state.submit.loading = false;
        state.submit.success = true;
        state.submit.error = null;
      })
      .addCase(submitHandler.rejected, (state, action) => {
        state.submit.loading = false;
        state.submit.success = false;
        state.submit.error = action.payload as string;
      });
  },
});

export const {
  updatePersonalInfo,
  updateFamilyFinancial,
  updateSituation,
  resetForm,
  resetSubmitState,
} = formSlice.actions;

export default formSlice.reducer;
