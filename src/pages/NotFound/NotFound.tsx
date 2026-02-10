import { Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { NotFoundWrap } from "./NotFound.styles";

export default function NotFound() {
  return (
    <NotFoundWrap>
      <Typography variant="h1">404</Typography>
      <Typography variant="h4" sx={{ my: "20px" }}>
        Page not found
      </Typography>
      <Button component={Link} to="/" variant="contained">
        Home
      </Button>
    </NotFoundWrap>
  );
}
