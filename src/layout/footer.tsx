import { Box, Container, Typography } from "@mui/material";
import { Icon } from "@iconify/react";

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#0f172a", // similar to bg-gray-950
        color: "gray",
        py: 8,
        borderTop: "4px solid",
        borderColor: "primary.main", // similar to border-accent
      }}
    >
      <Container maxWidth="lg">
        <Box textAlign="center">
          <Box display="flex" justifyContent="center" mb={3}>
            <Icon icon="bi:building-fill" fontSize={20} style={{
                color:"#fff"
            }} />
          </Box>

          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: 2,
              color: "#e5e7eb",
            }}
          >
            Department of Rural Development & Panchayats
          </Typography>

          <Typography
            variant="caption"
            sx={{
              display: "block",
              mt: 1,
              color: "#e5e7eb",
            }}
          >
            Government of Punjab, SAS Nagar. Authorized Personnel Access Only.
          </Typography>

          <Typography
            variant="caption"
            sx={{
              fontSize: "10px",
              mt: 4,
              textTransform: "uppercase",
              display: "block",
              color: "#e5e7eb",
            }}
          >
            © {new Date().getFullYear()} Official State Booking Portal.
            Sections 1-15 strictly applied.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;