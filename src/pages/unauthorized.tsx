import React from "react";
import { Box, Typography, Button, Container } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Unauthorized: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Container sx={{ py: 15, textAlign: "center" }}>
      <Typography
        variant="h1"
        sx={{ fontWeight: 900, color: "error.main", mb: 2 }}
      >
        403
      </Typography>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Unauthorized Access
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        You do not have permission to view this page. Please contact your
        administrator or try logging in with a different account.
      </Typography>
      <Button
        variant="contained"
        size="large"
        onClick={() => navigate("/")}
        sx={{ fontWeight: 900 }}
      >
        Back to Safety
      </Button>
    </Container>
  );
};

export default Unauthorized;
