import { useFormContext, Controller } from "react-hook-form";
import { MenuItem, Box } from "@mui/material";
import { useTranslation } from "react-i18next";

import { countries } from "../../../data/locations";
import TextInput from "../../common/TextInput";

const LocationSelectors = () => {
  const { control, watch } = useFormContext();
  const { t } = useTranslation();

  const selectedCountry = watch("country");
  const selectedState = watch("state");

  const countryObj = countries.find((c) => c.name === selectedCountry);
  const states = countryObj?.states || [];
  const cities = states.find((s) => s.name === selectedState)?.cities || [];

  return (
    <Box
      display="flex"
      gap={2}
      width={"100%"}
      flexDirection={{ xs: "column", sm: "row" }}
    >
      {/* Country */}
      <Controller
        name="country"
        control={control}
        rules={{ required: t("location.countryRequired") }}
        render={({ field, fieldState }) => (
          <TextInput
            select
            label={t("location.country")}
            {...field}
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
            size="small"
          >
            {countries.map((c) => (
              <MenuItem key={c.code} value={c.name}>
                {c.name}
              </MenuItem>
            ))}
          </TextInput>
        )}
      />

      {/* State */}
      <Controller
        name="state"
        control={control}
        rules={{ required: t("location.stateRequired") }}
        render={({ field, fieldState }) => (
          <TextInput
            select
            label={t("location.state")}
            {...field}
            disabled={!selectedCountry}
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
            size="small"
          >
            {states.map((s) => (
              <MenuItem key={s.code} value={s.name}>
                {s.name}
              </MenuItem>
            ))}
          </TextInput>
        )}
      />

      {/* City */}
      <Controller
        name="city"
        control={control}
        rules={{ required: t("location.cityRequired") }}
        render={({ field, fieldState }) => (
          <TextInput
            select
            label={t("location.city")}
            {...field}
            disabled={!selectedState}
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
            size="small"
          >
            {cities.map((city) => (
              <MenuItem key={city} value={city}>
                {city}
              </MenuItem>
            ))}
          </TextInput>
        )}
      />
    </Box>
  );
};

export default LocationSelectors;
