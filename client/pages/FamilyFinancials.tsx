import { Paper, Typography } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { Dropdown, TextInput } from "../components";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { updateFamilyFinancial } from "../features/formSlice/formSlice";
import {
  employmentStatusOptions,
  housingStatusOptions,
  maritalStatusOptions,
} from "../constants/constants";

import { useEffect } from "react";
import { familyFinancialValidators } from "../components/forms/validators/familyFinancial";
import fontWeights from "../theme/fontWeights";
import { useTranslation } from "react-i18next";

const FamilyFinancials = () => {
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const {
    control,
    register,
    formState: { errors },
    watch,
  } = useFormContext();

  const familyFinancial = useAppSelector((state) => state.form.familyFinancial);

  // Auto-sync RHF values to Redux
  useEffect(() => {
    const subscription = watch((values) => {
      dispatch(updateFamilyFinancial(values));
    });
    return () => subscription.unsubscribe();
  }, [watch, dispatch]);

  return (
    <Paper
      elevation={3}
      sx={{ padding: 2, display: "flex", flexDirection: "column", gap: 4 }}
    >
      <Typography variant="h2" color="primary" fontWeight={fontWeights.bold}>
        {t("familyFinancial.sectionTitle")}
      </Typography>

      {/* Marital Status */}
      <Controller
        name="maritalStatus"
        control={control}
        rules={{ required: t("familyFinancial.maritalStatusRequired") }}
        render={({ field }) => (
          <Dropdown
            required
            size="small"
            aria-label="Select Marital Status"
            label={t("familyFinancial.maritalStatus")}
            value={field.value || ""}
            options={maritalStatusOptions}
            onChange={(val: string) => field.onChange(val)}
            error={!!errors.maritalStatus}
            helperText={errors.maritalStatus?.message as string}
          />
        )}
      />

      {/* Dependents */}
      <TextInput
        required
        label={t("familyFinancial.dependents")}
        type="number"
        defaultValue={familyFinancial.dependents}
        {...register("dependents", {
          required: t("familyFinancial.dependentsRequired"),
        })}
        error={!!errors.dependents}
        helperText={errors.dependents?.message as string}
        size="small"
      />

      {/* Employment Status */}
      <Controller
        name="employmentStatus"
        control={control}
        rules={{ required: t("familyFinancial.employmentStatusRequired") }}
        render={({ field }) => (
          <Dropdown
            required
            size="small"
            aria-label="Select Employment Status"
            label={t("familyFinancial.employmentStatus")}
            value={field.value || ""}
            options={employmentStatusOptions}
            onChange={(val: string) => {
              field.onChange(val);
              field.onBlur();
            }}
            error={!!errors.employmentStatus}
            helperText={errors.employmentStatus?.message as string}
          />
        )}
      />

      {/* Monthly Income */}
      <TextInput
        required
        label={t("familyFinancial.monthlyIncome")}
        type="number"
        defaultValue={familyFinancial.monthlyIncome}
        {...register("monthlyIncome", {
          required: t("familyFinancial.monthlyIncomeRequired"),
        })}
        error={!!errors.monthlyIncome}
        helperText={errors.monthlyIncome?.message as string}
        size="small"
      />

      {/* Housing Status */}
      <Controller
        name="housingStatus"
        control={control}
        rules={{ required: t("familyFinancial.housingStatusRequired") }}
        render={({ field }) => (
          <Dropdown
            required
            size="small"
            aria-label="Select Housing Status"
            label={t("familyFinancial.housingStatus")}
            value={field.value || ""}
            options={housingStatusOptions}
            onChange={(val: string) => field.onChange(val)}
            error={!!errors.housingStatus}
            helperText={errors.housingStatus?.message as string}
          />
        )}
      />
    </Paper>
  );
};

export default FamilyFinancials;
