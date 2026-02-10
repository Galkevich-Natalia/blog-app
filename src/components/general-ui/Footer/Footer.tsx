import { Box, Container, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box component="footer" sx={{ py: 2, backgroundColor: "#1f6d5a" }}>
      <Container maxWidth="lg">
        <Typography variant="body2" color="#ffffff" align="center">
          © 2026 All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}
