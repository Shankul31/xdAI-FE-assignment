import type { FallbackProps } from "react-error-boundary";
import { Button, Paper, Typography, Alert, Box } from "@mui/material";

const ErrorFallback: React.FC<FallbackProps> = ({
  error,
  resetErrorBoundary,
}) => {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f5f5f5"
      padding={2}
    >
      <Paper
        elevation={3}
        sx={{
          padding: 4,
          maxWidth: 500,
          textAlign: "center",
          borderRadius: 2,
        }}
      >
        <Typography variant="h5" color="error" gutterBottom>
          Oops! Something went wrong.
        </Typography>
        <Typography variant="body1" color="textSecondary" gutterBottom>
          An unexpected error occurred. Please try again.
        </Typography>
        <Alert severity="error" sx={{ marginY: 2 }}>
          {error.message}
        </Alert>
        <Button
          variant="contained"
          color="primary"
          onClick={resetErrorBoundary}
          sx={{ marginTop: 2 }}
        >
          Go to Homepage
        </Button>
      </Paper>
    </Box>
  );
};

export default ErrorFallback;
