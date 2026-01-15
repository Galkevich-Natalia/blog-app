import { AppBar, Toolbar, Box, Typography, Button } from "@mui/material";
import { Link, NavLink } from "react-router-dom";

export default function Header({ title }) {
  return (
    <AppBar position="static">
      <Toolbar>
        <Box sx={{ display: "flex", gap: 2, width: "100%" }}>
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1 }}
            textAlign="left"
            display="flex"
            alignItems="center"
          >
            {title}
          </Typography>

          {/* <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
          </nav> */}

          <Box sx={{ "& button": { m: 1 } }}>
            <Button size="small">Small</Button>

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
