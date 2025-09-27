import { Box } from "@mui/material";
import { Colors } from "../../theme";

const AppLayout = ({ children }: { children: React.ReactNode }) => (
  <Box
    sx={{
      backgroundColor: Colors.background.default,
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      overflow: "auto",
      p: 3,
    }}
  >
    {children}
  </Box>
);

export default AppLayout;
