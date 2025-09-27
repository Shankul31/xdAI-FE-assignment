import { Box, Paper, Typography, type SelectChangeEvent } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

import colors from "../theme/colors";
import fontWeights from "../theme/fontWeights";
import { Dropdown, TextInput, LocationSelector } from "../components";
import { personalInfoValidators } from "../components/forms/validators/personalInfo";
import { useAppSelector } from "../hooks/reduxHooks";
import { genderOptions } from "../constants/constants";

const PersonalInfo = () => {
  const { t } = useTranslation();
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext();
  const personalInfo = useAppSelector((state) => state.form.personalInfo);

  return (
    <Paper
      elevation={3}
      sx={{
        p: { xs: 2, sm: 3 },
        display: "flex",
        flexDirection: { xs: "column" },
        gap: { xs: 3, md: 4 },
      }}
    >
      <Typography
        variant="h2"
        color="primary"
        fontWeight={fontWeights.bold}
        id="personal-info-title"
        tabIndex={-1}
      >
        {t("personalInfo.sectionTitle")}
      </Typography>

      {/* Basic Information */}
      <Box display="flex" gap={4}>
        <Box flex={1}>
          <Typography
            variant="h2"
            color={colors.primary.main}
            fontWeight={fontWeights.medium}
            id="basic-info-title"
          >
            {t("personalInfo.basicInfo")}
          </Typography>
          <Box display={"flex"} flexDirection={"column"}>
            <TextInput
              required
              tabIndex={-1}
              label={t("personalInfo.fullName")}
              defaultValue={personalInfo.name}
              {...register("name", personalInfoValidators.name)}
              error={!!errors.name}
              helperText={errors.name?.message as string}
              size="small"
            />
            <TextInput
              required
              tabIndex={-1}
              label={t("personalInfo.nationalId")}
              defaultValue={personalInfo.nationalId}
              {...register("nationalId", personalInfoValidators.nationalId)}
              error={!!errors.nationalId}
              helperText={errors.nationalId?.message as string}
              size="small"
            />
            <TextInput
              required
              tabIndex={-1}
              size="small"
              label={t("personalInfo.dob")}
              type="date"
              defaultValue={personalInfo.dob}
              slotProps={{ inputLabel: { shrink: true } }}
              {...register("dob", personalInfoValidators.dob)}
              error={!!errors.dob}
              helperText={errors.dob?.message as string}
              sx={{ mb: 3 }}
            />
            <Controller
              name="gender"
              control={control}
              rules={{ required: t("personalInfo.genderRequired") }}
              render={({ field }) => (
                <Dropdown
                  required
                  size="small"
                  aria-label="Select Gender"
                  label={t("personalInfo.gender")}
                  value={field.value || ""}
                  options={genderOptions}
                  onChange={(e: SelectChangeEvent) =>
                    field.onChange(e.target.value)
                  }
                  error={!!errors.gender}
                  helperText={errors.gender?.message as string}
                />
              )}
            />
          </Box>
        </Box>

        {/* Additional Details */}
        <Box flex={1}>
          <Typography
            variant="h2"
            color={colors.primary.main}
            fontWeight={fontWeights.medium}
            id="additional-details-title"
          >
            {t("personalInfo.additionalDetails")}
          </Typography>
          <Box
            display={"flex"}
            gap={2}
            flexDirection={{ xs: "column", sm: "row" }}
          >
            <TextInput
              label={t("personalInfo.phone")}
              defaultValue={personalInfo.phone}
              {...register("phone", personalInfoValidators.phone)}
              error={!!errors.phone}
              helperText={errors.phone?.message as string}
              size="small"
            />
            <TextInput
              label={t("personalInfo.email")}
              defaultValue={personalInfo.email}
              {...register("email", personalInfoValidators.email)}
              error={!!errors.email}
              helperText={errors.email?.message as string}
              size="small"
            />
          </Box>

          <TextInput
            label={t("personalInfo.address")}
            {...register("address", personalInfoValidators.address)}
            error={!!errors.address}
            helperText={errors.address?.message as string}
            size="small"
            multiline
            minRows={4}
          />

          <LocationSelector />
        </Box>
      </Box>
    </Paper>
  );
};

export default PersonalInfo;
