import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  TextField,
  Stack,
  Grid,
} from "@mui/material";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import StatusDialog from "@/components/home/statusDialog";

const HERO_IMAGE = "/src/assets/images/hero.jpeg";

const venueFeatures = [
  {
    icon: "mdi:account-group",
    title: "750 Capacity",
    desc: "25 seats reserved for authorities (Sec 8.2).",
  },
  {
    icon: "mdi:clock-outline",
    title: "Defined Slots",
    desc: "9 AM–2 PM | 5 PM–10 PM.",
  },
  {
    icon: "mdi:shield-check-outline",
    title: "Statutory Permits",
    desc: "Police, Fire & Copyright licences required.",
  },
  {
    icon: "mdi:cancel",
    title: "Strict Prohibitions",
    desc: "No catering, smoking, alcohol.",
  },
];

export default function HomePage() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Box>
      {/* ================= HERO ================= */}
      <Box
        sx={{
          position: "relative",
          minHeight: { xs: 500, md: 650 },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: `url(${HERO_IMAGE})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            bgcolor: "rgba(0,0,0,0.65)",
          },
        }}
      >
        <Container
          sx={{ position: "relative", zIndex: 2, textAlign: "center" }}
        >
          <Typography variant="h3" fontWeight="bold" color="white" gutterBottom>
            Vikas Bhawan Complex <br />
            <Box component="span" color="secondary.main">
              Official Booking Portal
            </Box>
          </Typography>

          <Typography variant="h6" color="grey.300" mb={4}>
            750-Seater Auditorium | Sector-62, SAS Nagar <br />
            Dept. of Rural Development & Panchayats, Government of Punjab
          </Typography>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="center"
          >
            <Button
              color="secondary"
              size="large"
              component={Link}
              to="/availability"
              endIcon={<Icon icon="mdi:arrow-right" />}
            >
              Check Availability
            </Button>

            <Button
              variant="outlined"
              component={Link}
              to="/#"
              startIcon={<Icon icon="mdi:magnify" />}
              sx={{
                color: "white",
                borderColor: "secondary.main",
              }}
            >
              Track Application
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* ================= QUICK TRACK ================= */}
      <Box bgcolor="primary.main" py={6}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 3 }}>
              <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                justifyContent={{ xs: "center", md: "flex-start" }}
              >
                <Icon icon="mdi:magnify" fontSize={23} color="white" />
                <Typography color="white" fontWeight="bold">
                  Enter Ref ID to check status
                </Typography>
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 8 }}>
              <Stack direction="row" spacing={2}>
                <TextField
                  fullWidth
                  placeholder="e.g. BR-4092"
                  sx={{ bgcolor: "white", borderRadius: 1 }}
                />
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={()=>setIsOpen(true)}
                >
                  Verify
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ================= NOTICE ================= */}
      <Box bgcolor="error.light" py={2}>
        <Container sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Icon icon="mdi:alert" width="22" />
          <Typography variant="body2" fontWeight="bold">
            SECTION 1.1: Verbal bookings prohibited. Book at least 30 days
            prior.
          </Typography>
        </Container>
      </Box>

      {/* ================= VENUE ================= */}
      <Box py={10}>
        <Container>
          <Typography
            variant="h4"
            fontWeight="bold"
            textAlign="center"
            gutterBottom
          >
            Official Venue Standards
          </Typography>

          <Grid container spacing={4} mt={4}>
            {venueFeatures.map((item, index) => (
              <Grid key={index} size={{ xs: 12, sm: 6, md: 3 }}>
                <Card
                  elevation={2}
                  sx={{
                    height: "100%",
                    textAlign: "center",
                    p: 2,
                    transition: "0.3s",
                    "&:hover": { boxShadow: 6 },
                  }}
                >
                  <CardContent>
                    <Icon icon={item.icon} width="40" />
                    <Typography variant="h6" fontWeight="bold" mt={2}>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" mt={1}>
                      {item.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ================= STATUS SECTION ================= */}
      <Box py={10} textAlign="center">
        <Container>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Check Application Status
          </Typography>

          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/#"
            endIcon={<Icon icon="mdi:arrow-right" />}
          >
            Open Status Tracker
          </Button>
        </Container>
      </Box>

      {/* ================= FOOTER ================= */}
      <Box bgcolor="primary.main" color="white" py={8} textAlign="center">
        <Container>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Vikas Bhawan Complex, Sector-62
          </Typography>

          <Typography mb={4}>SAS Nagar (Mohali), Punjab - 160062</Typography>

          <Button
            variant="contained"
            color="secondary"
            component={Link}
            to="/#"
          >
            Official Tariff Card
          </Button>
        </Container>
      </Box>
      <StatusDialog open={isOpen} setOpen={setIsOpen} />
    </Box>
  );
}
