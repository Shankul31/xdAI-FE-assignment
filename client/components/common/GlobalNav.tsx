import * as React from "react";
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Select,
  MenuItem,
} from "@mui/material";
import { AccountBalance, Language } from "@mui/icons-material";
import { styled } from "@mui/system";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import i18n from "../../utils/i18n";
import { APP_TITLE } from "../../constants/constants";

const LogoTitleBox = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  gap: theme.spacing(1.5),
}));

const StyledAppBar = styled(AppBar)(() => ({
  "& *:not(a *)": {
    cursor: "default",
  },
}));

const StyledLink = styled(Link)(() => ({
  textDecoration: "none",
  color: "inherit",
  cursor: "pointer",
  "& *": {
    cursor: "pointer",
  },
}));

const GlobalNav: React.FC = () => {
  const { t } = useTranslation();
  const [lang, setLang] = React.useState(i18n.language || "en");

  const handleLangChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    const selectedLang = event.target.value as string;
    setLang(selectedLang);
    i18n.changeLanguage(selectedLang);
    document.dir = i18n.dir(selectedLang); // ✅ flip layout direction
  };

  return (
    <StyledAppBar
      position="fixed"
      sx={{
        backgroundColor: "rgb(15,23,42,1)",
        boxShadow: "0px 8px 20px rgba(0, 0, 0, 0.2)",
      }}
    >
      <Toolbar>
        <Box sx={{ flexGrow: 1 }}>
          <StyledLink to={"/"}>
            <LogoTitleBox>
              <AccountBalance sx={{ color: "#fff", fontSize: 28 }} />
              <Typography
                variant="h6"
                tabIndex={-1}
                id="app-title"
                component="div"
                sx={{ color: "#fff" }}
              >
                {t(APP_TITLE)}
              </Typography>
            </LogoTitleBox>
          </StyledLink>
        </Box>

        {/* Language Selector */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Language sx={{ color: "white", fontSize: 20 }} />
          <Select
            value={lang}
            onChange={handleLangChange}
            variant="outlined"
            size="small"
            sx={{
              color: "white",
              borderColor: "white",
              ".MuiSvgIcon-root": { color: "white" },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "white",
              },
            }}
          >
            <MenuItem value="en">English</MenuItem>
            <MenuItem value="ar">العربية</MenuItem>
          </Select>
        </Box>
      </Toolbar>
    </StyledAppBar>
  );
};

export default GlobalNav;
