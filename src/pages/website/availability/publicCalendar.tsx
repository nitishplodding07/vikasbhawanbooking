import { useState, useMemo } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardHeader,
  Button,
  Chip,
  Grid,
  Alert,
  Divider,
} from "@mui/material";

import { Icon } from "@iconify/react";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

import dayjs, { Dayjs } from "dayjs";
import { addDays, isBefore, format } from "date-fns";
import { Link } from "react-router-dom";

type SlotStatus = "available" | "pending" | "booked";

interface SlotInfo {
  id: string;
  name: string;
  time: string;
  status: SlotStatus;
}

export default function AvailabilityPage() {
  const [date, setDate] = useState<Dayjs | null>(dayjs());

  const minBookingDate = addDays(new Date(), 30);

  /* ================= DEMO SLOT LOGIC ================= */
  // You can replace this later with API/backend data

  const getSlotStatus = (
    slotId: string,
    targetDate: Dayjs | null,
  ): SlotStatus => {
    if (!targetDate) return "available";

    const day = targetDate.date();

    // Demo Logic:
    if (day % 5 === 0) return "booked";
    if (day % 3 === 0) return "pending";

    return "available";
  };

  /* ================= SLOT LIST ================= */

  const currentSlots: SlotInfo[] = useMemo(
    () => [
      {
        id: "slot1",
        name: "Slot 1: Morning / Noon",
        time: "09:00 AM – 02:00 PM",
        status: getSlotStatus("slot1", date),
      },
      {
        id: "slot2",
        name: "Slot 2: Evening",
        time: "05:00 PM – 10:00 PM",
        status: getSlotStatus("slot2", date),
      },
    ],
    [date],
  );

  const getStatusChip = (status: SlotStatus) => {
    switch (status) {
      case "available":
        return <Chip label="Available" color="success" size="small" />;
      case "pending":
        return <Chip label="Pending Approval" color="warning" size="small" />;
      case "booked":
        return <Chip label="Fully Allotted" color="error" size="small" />;
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 6 }}>
      {/* Locked Notice */}
      <Alert
        severity="error"
        icon={<Icon icon="mdi:alert-outline" width={20} />}
        sx={{ mb: 4 }}
      >
        Section 1.1: Dates before {format(minBookingDate, "PP")} are locked.
      </Alert>

      <Grid container spacing={6}>
        {/* ================= CALENDAR ================= */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card elevation={4}>
            <CardHeader
              avatar={<Icon icon="mdi:calendar-month-outline" width={26} />}
              title="Master Availability Calendar"
              subheader="Vikas Bhawan Complex | Sector-62, SAS Nagar"
            />
            <CardContent>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateCalendar
                  value={date}
                  onChange={(newValue) => setDate(newValue)}
                  shouldDisableDate={(d) =>
                    isBefore(d.toDate(), minBookingDate)
                  }
                />
              </LocalizationProvider>
            </CardContent>
          </Card>
        </Grid>

        {/* ================= SLOT SECTION ================= */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card elevation={4}>
            <CardHeader
              avatar={<Icon icon="mdi:information-outline" width={26} />}
              title="Shift Availability"
              subheader={date ? date.format("MMMM DD, YYYY") : "Select a date"}
            />
            <CardContent>
              {currentSlots.map((slot) => (
                <Box
                  key={slot.id}
                  sx={{
                    p: 3,
                    mb: 3,
                    border: "1px solid #e0e0e0",
                    borderRadius: 3,
                  }}
                >
                  <Box display="flex" alignItems="center" gap={1}>
                    <Icon icon="mdi:clock-outline" width={20} />
                    <Typography variant="h6">{slot.name}</Typography>
                  </Box>

                  <Typography variant="body2" color="text.secondary">
                    {slot.time}
                  </Typography>

                  <Box mt={1}>{getStatusChip(slot.status)}</Box>

                  <Box mt={2}>
                    {slot.status === "booked" ? (
                      <Button
                        variant="contained"
                        color="inherit"
                        disabled
                        startIcon={<Icon icon="mdi:lock-outline" width={18} />}
                      >
                        Fully Allotted
                      </Button>
                    ) : (
                      <Button
                        variant="contained"
                        component={Link}
                        to={`/booking/new?date=${date?.format(
                          "YYYY-MM-DD",
                        )}&slot=${slot.id}`}
                        startIcon={
                          <Icon icon="mdi:calendar-check-outline" width={18} />
                        }
                      >
                        {slot.status === "pending"
                          ? "Submit Proposal"
                          : "Proceed to Booking"}
                      </Button>
                    )}
                  </Box>
                </Box>
              ))}

              <Divider sx={{ my: 3 }} />

              {/* Statutory Note */}
              <Box display="flex" gap={1} alignItems="center">
                <Icon icon="mdi:alert-circle-outline" width={20} />
                <Typography variant="caption" fontWeight="bold">
                  Statutory Mandate (Sec 3.1)
                </Typography>
              </Box>

              <Typography variant="body2" mt={1}>
                Allotment is strictly shift-based. Overlapping shifts will
                result in full-day rent billing.
              </Typography>
            </CardContent>
          </Card>

          {/* Extra Cards */}
          <Grid container spacing={2} mt={2}>
            <Grid size={{ xs: 6 }}>
              <Card sx={{ p: 3 }}>
                <Icon icon="mdi:account-group-outline" width={32} />
                <Typography variant="h5">750</Typography>
                <Typography variant="caption">Max Seating Capacity</Typography>
              </Card>
            </Grid>

            <Grid size={{ xs: 6 }}>
              <Card sx={{ p: 3 }}>
                <Icon
                  icon="mdi:check-circle-outline"
                  width={32}
                  color="#2e7d32"
                />
                <Typography variant="h6">Verified</Typography>
                <Typography variant="caption">Identity Mode</Typography>
              </Card>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Container>
  );
}
