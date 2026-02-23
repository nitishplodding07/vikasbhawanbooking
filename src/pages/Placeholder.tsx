import React from "react";
import { Box, Typography, Container } from "@mui/material";

const Placeholder: React.FC<{ title: string }> = ({ title }) => (
  <Container sx={{ py: 10, textAlign: "center" }}>
    <Typography variant="h3" sx={{ fontWeight: 900 }}>
      {title}
    </Typography>
    <Typography color="text.secondary">
      This page is under construction.
    </Typography>
  </Container>
);

export default Placeholder;
