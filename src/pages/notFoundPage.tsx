import React from "react";
import { Box, Typography, Button, Container } from "@mui/material";
import { useNavigate } from "react-router-dom";

const PageNotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Container sx={{ py: 15, textAlign: "center" }}>
      <Typography
        variant="h1"
        sx={{ fontWeight: 900, color: "primary.main", mb: 2 }}
      >
        404
      </Typography>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Page Not Found
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        The page you are looking for might have been removed, had its name
        changed, or is temporarily unavailable.
      </Typography>
      <Button
        variant="contained"
        size="large"
        onClick={() => navigate("/")}
        sx={{ fontWeight: 900 }}
      >
        Go to Homepage
      </Button>
    </Container>
  );
};

export default PageNotFound;
