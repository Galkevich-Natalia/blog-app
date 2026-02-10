import { styled } from "@mui/material";

export const AppRoot = styled("div")({
  display: "flex",
  flexDirection: "column",
  height: "100vh",
});

export const Page = styled("div")({
  flex: 1,
  padding: "0 20px",
  backgroundColor: "#72aa8e2b",
  display: "flex",
  flexDirection: "column",
  overflowY: "auto",
  height: "calc(100vh - 64px - 52px)",
});
