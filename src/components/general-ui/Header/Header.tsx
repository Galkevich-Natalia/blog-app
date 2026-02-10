import { AppBar, Toolbar, Box, Typography, Button } from "@mui/material";
import { NavLink } from "react-router-dom";

type HeaderProps = {
  title: string;
};

export default function Header({ title }: HeaderProps) {
  return (
    <AppBar position="static">
      <Toolbar>
        <Box sx={{ display: "flex", gap: 2, width: "100%" }}>
          <Typography
            variant="h6"
            component={NavLink}
            to="/"
            color="inherit"
            sx={{ flexGrow: 1, textDecoration: "none" }}
          >
            {title}
          </Typography>

          <Box sx={{ "& button": { m: 1 } }}>
            <Button component={NavLink} to="/" color="inherit">
              Home
            </Button>

            <Button component={NavLink} to="/about" color="inherit">
              About
            </Button>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
