import styled from "styled-components";
import { Card } from "@mui/material";

export const StyledCard = styled(Card)({
  paddingBottom: "15px",

  "&:hover": {
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
    cursor: "pointer",
  },
});
