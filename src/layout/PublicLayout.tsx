import React from "react";
import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";
import Navbar from "@/layout/Navbar";
import TopBarLoader from "@/layout/TopBarLoader";
import Footer from "./footer";

const AuthLayout: React.FC = () => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <TopBarLoader />
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Outlet />
      </Box>
      <Footer/>
    </Box>
  );
};

export default AuthLayout;
