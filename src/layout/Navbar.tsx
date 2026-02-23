import React, { useState } from "react";
import {
  NavLink as RouterNavLink,
  useNavigate,
  Link as RouterLink,
} from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Box,
  Container,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Divider,
  Stack,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Icon } from "@iconify/react";
import { useAuth } from "@/contexts/AuthContext";
import { publicNavLinks } from "@/layout/adminMenuConfig";
import MobileDrawer from "./mobileDrawer";

export default function Navbar() {
  const { user: authUser, isLoggedIn, logout } = useAuth();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));

  const user =
    isLoggedIn && authUser
      ? { name: authUser.name ?? "User", role: authUser.user_type ?? "Member" }
      : null;

  const handleLogout = () => {
    setAnchorEl(null);
    setMobileOpen(false);
    logout();
    navigate("/");
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => setAnchorEl(null);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const dashboardPath =
    user?.role?.toLowerCase() === "admin"
      ? "/dashboard"
      : "/dashboard/requester";

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "primary.main",
        borderBottom: `4px solid ${theme.palette.secondary.main}`,
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        zIndex: theme.zIndex.appBar,
        borderRadius: 0,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          sx={{
            height: { xs: 64, md: 72 },
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              textDecoration: "none",
              "&:hover .logo-bg": { transform: "scale(1.05)" },
            }}
          >
            <Box
              className="logo-bg"
              sx={{
                bgcolor: "secondary.main",
                p: 1,
                borderRadius: 2,
                display: "flex",
                transition: "transform 0.2s",
                boxShadow: 2,
              }}
            >
              <Icon
                icon="lucide:building-2"
                width={28}
                height={28}
                style={{ color: theme.palette.primary.main }}
              />
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Typography
                variant="h6"
                sx={{
                  color: "white",
                  fontWeight: 900,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.2,
                  textTransform: "uppercase",
                  fontSize: { xs: "0.95rem", md: "1.15rem" },
                }}
              >
                Vikas Bhawan Portal
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: "rgba(255,255,255,0.75)",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  fontSize: "9px",
                  mt: 0.25,
                }}
              >
                Dept. of Rural Development, Punjab
              </Typography>
            </Box>
          </Box>

          {/* Desktop nav */}
          {!isMobile && (
            <Stack direction="row" spacing={1} alignItems="center">
              {publicNavLinks.map((link) => {
                return (
                  <Button
                    variant="text"
                    key={link.path}
                    component={RouterNavLink}
                    to={link.path}
                    sx={{
                      color: "rgba(255,255,255,0.85)",
                      fontWeight: 600,
                      fontSize: "14px",
                      textTransform: "capitalize",
                      py: 1,
                      px: 2,
                      borderRadius: 1,
                      position: "relative",
                      transition: "all 0.2s",
                      "&::after": {
                        content: '""',
                        position: "absolute",
                        bottom: 4,
                        left: "50%",
                        width: 0,
                        height: "2px",
                        bgcolor: "secondary.main",
                        transition: "all 0.2s",
                        transform: "translateX(-50%)",
                      },
                      "&:hover": {
                        color: "white",
                        "&::after": { width: "40%" },
                      },
                      "&.active": {
                        color: "white",
                        fontWeight: 700,
                        "&::after": { width: "60%" },
                        borderRadius: 0,
                      },
                    }}
                  >
                    {link.label}
                  </Button>
                );
              })}

              {user ? (
                <>
                  <Button
                    onClick={handleMenuOpen}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.25,
                      px: 1.5,
                      py: 1,
                      borderRadius: 2,
                      border: "1px solid rgba(255,255,255,0.2)",
                      color: "white",
                      "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
                    }}
                  >
                    <Box
                      sx={{
                        bgcolor: "secondary.main",
                        borderRadius: 2,
                        p: 0.6,
                        display: "flex",
                      }}
                    >
                      <Icon
                        icon="lucide:user"
                        style={{ color: theme.palette.primary.main }}
                        width={16}
                      />
                    </Box>
                    <Box sx={{ textAlign: "left", lineHeight: 1.2 }}>
                      <Typography
                        sx={{
                          fontSize: "11px",
                          fontWeight: 800,
                          display: "block",
                        }}
                      >
                        {user.name}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "9px",
                          opacity: 0.8,
                          textTransform: "uppercase",
                        }}
                      >
                        {user.role}
                      </Typography>
                    </Box>
                  </Button>

                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                    transformOrigin={{ horizontal: "right", vertical: "top" }}
                    anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                    PaperProps={{
                      sx: {
                        mt: 1.5,
                        width: 220,
                        borderRadius: 1,
                        boxShadow: "0 12px 32px rgba(0,0,0,0.15)",
                        p: 1,
                      },
                    }}
                  >
                    <MenuItem
                      component={RouterLink}
                      to={dashboardPath}
                      onClick={handleMenuClose}
                      sx={{ borderRadius: 2, gap: 1.5, py: 1.5 }}
                    >
                      <Icon
                        icon="lucide:layout-dashboard"
                        width={18}
                        style={{ color: theme.palette.primary.main }}
                      />
                      <Typography sx={{ fontWeight: 600, fontSize: "13px" }}>
                        Dashboard
                      </Typography>
                    </MenuItem>

                    <Divider sx={{ my: 1 }} />
                    <MenuItem
                      onClick={handleLogout}
                      sx={{
                        borderRadius: 2,
                        gap: 1.5,
                        py: 1.5,
                        color: "error.main",
                        "&:hover": { bgcolor: "action.hover" },
                      }}
                    >
                      <Icon icon="lucide:log-out" width={18} />
                      <Typography sx={{ fontWeight: 700, fontSize: "13px" }}>
                        Logout
                      </Typography>
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Button component={RouterNavLink} to="/auth/login">
                    Login
                  </Button>
                </Stack>
              )}
            </Stack>
          )}

          {isMobile && (
            <IconButton
              color="inherit"
              onClick={handleDrawerToggle}
              aria-label="Open menu"
              sx={{ p: 1 }}
            >
              <Icon icon="lucide:menu" width={26} height={26} />
            </IconButton>
          )}
        </Toolbar>
      </Container>

      {/* Mobile drawer */}
      <MobileDrawer
        mobileOpen={mobileOpen}
        handleDrawerToggle={handleDrawerToggle}
        user={user}
        dashboardPath={dashboardPath}
        handleLogout={handleLogout}
      />
    </AppBar>
  );
}
