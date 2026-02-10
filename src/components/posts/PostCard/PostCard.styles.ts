import styled from "styled-components";
import { Card, Box } from "@mui/material";

export const StyledCard = styled(Card)({
  padding: "0 15px 15px 15px",
  height: "100%",

  "&:hover": {
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
    cursor: "pointer",
  },
});

export const StyledBody = styled(Box)({
  width: "225px",
  padding: 0,
  overflow: "hidden",
  position: "relative",
  margin: "0 5px 0 5px",
  textDecoration: "none",
  color: "#000",
  display: "-webkit-box",
  WebkitBoxOrient: "vertical",
  WebkitLineClamp: 3,
});
