import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Step,
  StepButton,
  StepLabel,
  Stepper,
  useMediaQuery,
  useTheme,
  Backdrop,
  CircularProgress,
} from "@mui/material";
import { FormProvider, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { Colors } from "../../theme";
import {
  BACK_BTN_LABEL,
  NEXT_BTN_LABEL,
  steps,
  SUBMIT_BTN_LABEL,
} from "../../constants/constants";
import FamilyFinancials from "../../pages/FamilyFinancials";
import SituationDescriptions from "../../pages/SituationDescriptions";
import { ColoredConnector } from "../../utils/styleUtils";
import {
  resetForm,
  resetSubmitState,
  submitHandler,
  updateFamilyFinancial,
  updatePersonalInfo,
  updateSituation,
} from "../../features/formSlice/formSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import { submitForm } from "../../service/formService";
import PersonalInfo from "../../pages/PersonalInfo";
import { showSnackbar } from "../../features/common/snackbarSlice";

const FormWizard = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const methods = useForm({ mode: "onBlur" });
  const { trigger, getValues } = methods;
  const { loading, success, error } = useAppSelector((s) => s.form.submit);

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [activeStep, setActiveStep] = useState(0);
  const isFinalStep = activeStep === steps.length - 1;

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return <PersonalInfo />;
      case 1:
        return <FamilyFinancials />;
      case 2:
        return <SituationDescriptions />;
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleStepsClick = (index: number) => {
    setActiveStep(index);
  };

  const onSubmit = async (data: any) => {
    dispatch(submitHandler(data));
  };

  useEffect(() => {
    if (success) {
      dispatch(resetSubmitState());
      methods.reset();
      setActiveStep(0);
      dispatch(resetSubmitState());
      dispatch(resetForm());
    }
    if (error) {
      dispatch(resetSubmitState());
    }
  }, [success, error, dispatch]);

  const handleNext = async () => {
    let isValid = true;
    // Validate personal info
    if (activeStep === 0) {
      isValid = await trigger(["name", "nationalId", "dob", "gender"]);
      if (!isValid) return;
      dispatch(updatePersonalInfo(getValues()));
    }

    // Validate family financial info
    if (activeStep === 1) {
      isValid = await trigger([
        "maritalStatus",
        "dependents",
        "employmentStatus",
        "monthlyIncome",
        "housingStatus",
      ]);
      if (!isValid) return;
      dispatch(updateFamilyFinancial(getValues()));
    }

    // Validate situatuon descriptions
    if (activeStep === 2) {
      isValid = await trigger([
        "currentSituation",
        "employmentCircumstances",
        "reasonForApplying",
      ]);
      if (!isValid) return;
      dispatch(updateSituation(getValues()));
    }

    if (isFinalStep) {
      methods.handleSubmit(onSubmit)();
    } else {
      setActiveStep((prev) => prev + 1);
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <Box mt={10} padding={3} sx={{ width: "100%", p: { xs: 1, sm: 2 } }}>
          <Stepper
            activeStep={activeStep}
            orientation={isMobile ? "vertical" : "horizontal"}
            alternativeLabel={!isMobile}
            connector={<ColoredConnector />}
            sx={{
              "& .MuiStepIcon-root.Mui-active": {
                color: Colors.primary.main,
              },
              "& .MuiStepIcon-root.Mui-completed": {
                color: Colors.primary.main,
              },
              "& .MuiStepLabel-label.Mui-completed": {
                color: Colors.primary.main,
              },
            }}
          >
            {steps.map((label, index) => (
              <Step key={(label, index)}>
                <StepButton
                  color="inherit"
                  onClick={() => handleStepsClick(index)}
                >
                  <StepLabel>{t(`stepper.step${index + 1}`)}</StepLabel>
                </StepButton>
              </Step>
            ))}
          </Stepper>
          <Box sx={{ mt: 4 }}>
            {renderStepContent()}
            <Box mt={2}>
              <Button
                onClick={handleBack}
                sx={{
                  display: activeStep === 0 ? "none" : "inline-flex",
                  mr: 2,
                }}
              >
                {BACK_BTN_LABEL}
              </Button>
              <Button
                variant="contained"
                // disabled={!isStepValid}
                onClick={handleNext}
                sx={{ backgroundColor: Colors.primary.main }}
              >
                {isFinalStep ? SUBMIT_BTN_LABEL : NEXT_BTN_LABEL}
              </Button>
            </Box>
          </Box>
        </Box>

        {/* Backdrop for loading */}
        <Backdrop
          open={loading}
          sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
        >
          <CircularProgress color="inherit" />
        </Backdrop>
      </form>
    </FormProvider>
  );
};

export default FormWizard;
