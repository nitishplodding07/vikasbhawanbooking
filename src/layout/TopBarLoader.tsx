import React, { useEffect, useState } from "react";
import { LinearProgress, Box, alpha } from "@mui/material";
import { useLocation } from "react-router-dom";

const TopBarLoader: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500); // Simulate loading time for transitions

    return () => clearTimeout(timer);
  }, [location]);

  if (!loading) return null;

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <LinearProgress
        sx={{
          width: "100%",
          height: 4,
          bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.4),
          "& .MuiLinearProgress-bar": {
            bgcolor: "secondary.main",
          },
        }}
      />
      
    </Box>
  );
};

export default TopBarLoader;
