import { Box, Container, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{ py: 3, backgroundColor: "#1976d2", marginTop: "50px" }}
    >
      <Container maxWidth="lg">
        <Typography variant="body2" color="#ffffff" align="center">
          © 2026 Все права защищены.
        </Typography>
      </Container>
    </Box>
  );
}
