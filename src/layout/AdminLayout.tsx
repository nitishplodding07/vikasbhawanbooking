import React, { useState } from "react";
import {
  Outlet,
  useNavigate,
  NavLink as RouterNavLink,
  Link as RouterLink,
} from "react-router-dom";
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  Divider,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useTheme,
  useMediaQuery,
  Avatar,
  Menu,
  MenuItem,
  Stack,
} from "@mui/material";
import { Icon } from "@iconify/react";
import TopBarLoader from "@/layout/TopBarLoader";
import { useAuth } from "@/contexts/AuthContext";
import { adminMenuSections } from "@/layout/adminMenuConfig";

const drawerWidth = 280;

const AdminLayout: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    handleClose();
    logout();
    navigate("/auth/login");
  };

  const handleNavClick = () => {
    if (isMobile) setMobileDrawerOpen(false);
  };

  /* =========================
     Sidebar Content (Reusable)
  ========================== */
  const sidebarContent = (
    <>
      {/* Header Fixed */}
      <Box
        sx={{
          p: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          minHeight: 64,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Stack
            direction="row"
            sx={{ bgcolor: "secondary.main", p: 1, borderRadius: 2 }}
          >
            <Icon
              icon="lucide:building-2"
              width="25"
              style={{ color: theme.palette.primary.main }}
            />
          </Stack>
          <Typography variant="h6" sx={{ fontWeight: 900, fontSize: "1.1rem" }}>
            ADMIN PANEL
          </Typography>
        </Box>

        {/* Cancel Button only on mobile */}
        {isMobile && (
          <IconButton
            onClick={() => setMobileDrawerOpen(false)}
            sx={{ color: "white" }}
          >
            <Icon icon="lucide:x" width="22" />
          </IconButton>
        )}
      </Box>

      <Divider sx={{ bgcolor: "#fff" }} />

      {/* Scrollable Menu Only */}
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          px: 2,
          py: 2,
        }}
      >
        <List>
          {adminMenuSections.map((section) => (
            <Box key={section.label} sx={{ mb: 3 }}>
              <Typography
                variant="caption"
                sx={{
                  px: 2,
                  py: 1,
                  display: "block",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: "#fff",
                  textTransform: "uppercase",
                }}
              >
                {section.label}
              </Typography>

              {section.items.map((item) => (
                <ListItem
                  key={`${section.label}-${item.text}`}
                  disablePadding
                  sx={{ mb: 0.5 }}
                >
                  <ListItemButton
                    component={RouterNavLink}
                    to={item.path}
                    onClick={handleNavClick}
                    sx={{
                      borderRadius: 2,
                      color: "rgba(255,255,255,0.7)",
                      transition: "0.2s",
                      "& .MuiListItemIcon-root": {
                        color: "inherit",
                        minWidth: 40,
                      },
                      "&:hover": {
                        bgcolor: "rgba(255,255,255,0.1)",
                        color: "white",
                      },
                      "&.active": {
                        bgcolor: "secondary.main",
                        color: "primary.main",
                        "& .MuiTypography-root": { fontWeight: 700 },
                      },
                    }}
                  >
                    <ListItemIcon>
                      <Icon icon={item.icon} width="20" />
                    </ListItemIcon>
                    <ListItemText primary={item.text} />
                  </ListItemButton>
                </ListItem>
              ))}
            </Box>
          ))}
        </List>
      </Box>
    </>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <TopBarLoader />

      {/* ================= Top Bar ================= */}
      <AppBar
        position="fixed"
        sx={{
          width: { xs: "100%", sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          bgcolor: "white",
          color: "text.primary",
          boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          borderRadius: 0,
        }}
      >
        <Toolbar
          sx={{
            minHeight: { xs: 56, sm: 64 },
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            {isMobile && (
              <IconButton onClick={() => setMobileDrawerOpen(true)}>
                <Icon icon="lucide:menu" width="24" />
              </IconButton>
            )}

            <Box
              component={RouterLink}
              to="/dashboard"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                textDecoration: "none",
                color: "inherit",
              }}
            >
              <Typography fontWeight={700} fontSize={20}>
                Vikas Bhawan Admin
              </Typography>
            </Box>
          </Box>

          <IconButton onClick={handleMenu}>
            <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
              <Icon icon="lucide:user" width="20" />
            </Avatar>
          </IconButton>
        </Toolbar>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          PaperProps={{
            sx: {
              width: 220,
              borderRadius: 1,
            },
          }}
        >
          <Box sx={{ px: 2, py: 1 }}>
            <Typography fontWeight={700}>{user?.name ?? "User"}</Typography>
            <Typography variant="caption">
              {user?.user_type ?? "Admin"}
            </Typography>
          </Box>
          <Divider />
          <MenuItem onClick={() => navigate("/profile")}>Profile</MenuItem>
          <MenuItem onClick={handleLogout} sx={{ color: "error.main" }}>
            Logout
          </MenuItem>
        </Menu>
      </AppBar>

      {/* ================= Desktop Drawer ================= */}
      <Box
        component="nav"
        sx={{
          width: { sm: drawerWidth },
          flexShrink: { sm: 0 },
          display: { xs: "none", sm: "block" },
        }}
      >
        <Drawer
          variant="permanent"
          sx={{
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              height: "100vh",
              bgcolor: theme.palette.primary.main,
              color: "white",
              display: "flex",
              flexDirection: "column",
              borderRadius: 0,
            },
          }}
          open
        >
          {sidebarContent}
        </Drawer>
      </Box>

      {/* ================= Mobile Drawer ================= */}
      <Drawer
        variant="temporary"
        open={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        sx={{
          display: { xs: "block", sm: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            bgcolor: theme.palette.primary.main,
            color: "white",
            display: "flex",
            flexDirection: "column",
            borderRadius: 0,
          },
        }}
      >
        {sidebarContent}
      </Drawer>

      {/* ================= Main Content ================= */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { xs: "100%", sm: `calc(100% - ${drawerWidth}px)` },
          mt: { xs: "56px", sm: "64px" },
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default AdminLayout;
