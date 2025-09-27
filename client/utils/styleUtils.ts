import styled from "@emotion/styled";
import { StepConnector, stepConnectorClasses } from "@mui/material";
import type { Theme } from "@mui/material";

export const ColoredConnector = styled(StepConnector)(
  ({ theme }: { theme: Theme }) => ({
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: theme.palette.grey[400],
      borderTopWidth: 2,
      borderRadius: 1,
    },
    [`&.${stepConnectorClasses.active} .${stepConnectorClasses.line}`]: {
      borderColor: theme.palette.primary.main, // active step color
    },
    [`&.${stepConnectorClasses.completed} .${stepConnectorClasses.line}`]: {
      borderColor: theme.palette.success.main, // completed step color
    },
  })
);
