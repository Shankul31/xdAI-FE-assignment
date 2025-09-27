import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Assistant } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { useFormContext } from "react-hook-form";

import { TextInput } from "../components";
import { fetchSuggestion } from "../service/aiService";
import fontWeights from "../theme/fontWeights";
import i18n from "../utils/i18n";

const fields = [
  { name: "currentSituation", labelKey: "situation.current" },
  { name: "employmentCircumstances", labelKey: "situation.employment" },
  { name: "reasonForApplying", labelKey: "situation.reason" },
];

const SituationDescriptions = () => {
  const { t } = useTranslation();
  const {
    register,
    setValue,
    getValues,
    formState: { errors },
  } = useFormContext();

  const [loadingField, setLoadingField] = useState<string | null>(null);
  const [suggestion, setSuggestion] = useState("");
  const [open, setOpen] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleHelpMeWrite = async (field: string, label: string) => {
    setActiveField(field);
    setLoadingField(field);
    setError(null);

    try {
      const userInput = getValues(field);
      const customPrompt = getValues(`${field}Prompt`);

      let finalPrompt;
      if (customPrompt) {
        finalPrompt = customPrompt;
      } else if (userInput) {
        finalPrompt = `The user wrote: "${userInput}". Please rewrite or expand it into a clear and respectful description in ${
          i18n.language === "ar" ? "Arabic" : "English"
        }.`;
      } else {
        finalPrompt = `Help me write a short, clear description for: ${label}`;
      }

      const result = await fetchSuggestion(finalPrompt, i18n.language);
      setSuggestion(result);
      setOpen(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoadingField(null);
    }
  };

  const handleAccept = () => {
    if (activeField && suggestion) {
      setValue(activeField, suggestion, { shouldValidate: true });
    }
    setOpen(false);
    setSuggestion("");
  };

  return (
    <Paper
      elevation={3}
      sx={{ padding: 2, display: "flex", flexDirection: "column", gap: 4 }}
    >
      <Typography variant="h2" color="primary" fontWeight={fontWeights.bold}>
        {t("situation.sectionTitle")}
      </Typography>

      {fields.map(({ name, labelKey }) => {
        const label = t(labelKey);
        return (
          <Box key={name} display="flex" flexDirection="column" gap={1}>
            <TextInput
              label={label}
              multiline
              minRows={4}
              {...register(name, { required: t(`${labelKey}Required`) })}
              error={!!errors[name]}
              helperText={errors[name]?.message as string}
              slotProps={{ inputLabel: { shrink: true } }}
              placeholder={label}
            />
            <Button
              variant="contained"
              size="small"
              disabled={loadingField === name}
              onClick={() => handleHelpMeWrite(name, label)}
              startIcon={<Assistant />}
              loading={loadingField === name}
            >
              {loadingField === name
                ? t("situation.loading")
                : t("situation.helpMeWrite")}
            </Button>
          </Box>
        );
      })}

      {/* Suggestion Modal */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
        aria-labelledby="ai-suggestion-title"
      >
        <DialogTitle>{t("situation.suggestion")}</DialogTitle>
        <DialogContent>
          <TextInput
            label=""
            fullWidth
            multiline
            minRows={6}
            value={suggestion}
            onChange={(e) => setSuggestion(e.target.value)}
          />
          {error && (
            <Typography color="error" sx={{ mt: 2 }}>
              {error}
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>
            {t("situation.discard")}
          </Button>
          <Button variant="contained" onClick={handleAccept}>
            {t("situation.accept")}
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default SituationDescriptions;
