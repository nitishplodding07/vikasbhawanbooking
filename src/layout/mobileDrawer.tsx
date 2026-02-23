import { Icon } from "@iconify/react";
import {
  Box,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import {
  NavLink as RouterNavLink,
  useNavigate,
  Link as RouterLink,
} from "react-router-dom";
import { publicNavLinks } from "./adminMenuConfig";
import theme from "@/theme";

function MobileDrawer({
  mobileOpen,
  handleDrawerToggle,
  user,
  dashboardPath,
  handleLogout,
}: {
  mobileOpen: boolean;
  handleDrawerToggle: () => void;
  user: any;
  dashboardPath: string;
  handleLogout: () => void;
}) {
  return (
    <Box>
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        PaperProps={{
          sx: {
            width: 280,
            bgcolor: "primary.main",
            color: "white",
            borderLeft: `4px solid ${theme.palette.secondary.main}`,
            p: 2,
            borderRadius: 0,
            zIndex: theme.zIndex.appBar - 1,
          },
        }}
      >
        <Box sx={{ mt: 2 }}>
          <List disablePadding>
            <ListItem disablePadding>
              <ListItemButton
                component={RouterNavLink}
                to="/"
                onClick={handleDrawerToggle}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  "&.active": {
                    bgcolor: "rgba(255,255,255,0.12)",
                    borderLeft: `4px solid ${theme.palette.secondary.main}`,
                    pl: "12px",
                    "& .MuiTypography-root": { fontWeight: 800 },
                    "& .MuiListItemIcon-root": { color: "secondary.main" },
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}>
                  <Icon icon="lucide:home" width={20} />
                </ListItemIcon>
                <ListItemText
                  primary="Home"
                  primaryTypographyProps={{ fontWeight: 700 }}
                />
              </ListItemButton>
            </ListItem>
            {publicNavLinks.map((link) => {
              return (
                <ListItem key={link.path} disablePadding>
                  <ListItemButton
                    component={RouterNavLink}
                    to={link.path}
                    onClick={handleDrawerToggle}
                    sx={{
                      borderRadius: 2,
                      mb: 0.5,
                      "&.active": {
                        bgcolor: "rgba(255,255,255,0.12)",
                        borderLeft: `4px solid ${theme.palette.secondary.main}`,
                        pl: "12px",
                        "& .MuiTypography-root": { fontWeight: 800 },
                        "& .MuiListItemIcon-root": { color: "secondary.main" },
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}>
                      <Icon icon="lucide:link" width={20} />
                    </ListItemIcon>
                    <ListItemText
                      primary={link.label}
                      primaryTypographyProps={{ fontWeight: 700 }}
                    />
                  </ListItemButton>
                </ListItem>
              );
            })}
            <Divider sx={{ my: 2, bgcolor: "rgba(255,255,255,0.15)" }} />
            {user ? (
              <>
                <ListItem disablePadding>
                  <ListItemButton
                    component={RouterNavLink}
                    to={dashboardPath}
                    onClick={handleDrawerToggle}
                    sx={{
                      borderRadius: 2,
                      mb: 0.5,
                      "&.active": {
                        bgcolor: "rgba(255,255,255,0.12)",
                        borderLeft: `4px solid ${theme.palette.secondary.main}`,
                        pl: "12px",
                        "& .MuiTypography-root": { fontWeight: 800 },
                        "& .MuiListItemIcon-root": { color: "secondary.main" },
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}>
                      <Icon icon="lucide:layout-dashboard" width={20} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Dashboard"
                      primaryTypographyProps={{ fontWeight: 700 }}
                    />
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton
                    component={RouterNavLink}
                    to="/profile"
                    onClick={handleDrawerToggle}
                    sx={{
                      borderRadius: 2,
                      mb: 0.5,
                      "&.active": {
                        bgcolor: "rgba(255,255,255,0.12)",
                        borderLeft: `4px solid ${theme.palette.secondary.main}`,
                        pl: "12px",
                        "& .MuiTypography-root": { fontWeight: 800 },
                        "& .MuiListItemIcon-root": { color: "secondary.main" },
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}>
                      <Icon icon="lucide:user" width={20} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Profile"
                      primaryTypographyProps={{ fontWeight: 700 }}
                    />
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton onClick={handleLogout}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      <Icon
                        icon="lucide:log-out"
                        width={20}
                        style={{ color: theme.palette.error.light }}
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary="Logout"
                      primaryTypographyProps={{
                        fontWeight: 700,
                        color: theme.palette.error.light,
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              </>
            ) : (
              <>
                <ListItem disablePadding>
                  <ListItemButton
                    component={RouterNavLink}
                    to="/auth/login"
                    onClick={handleDrawerToggle}
                    sx={{
                      borderRadius: 2,
                      mb: 0.5,
                      "&.active": {
                        bgcolor: "rgba(255,255,255,0.12)",
                        borderLeft: `4px solid ${theme.palette.secondary.main}`,
                        pl: "12px",
                        "& .MuiTypography-root": { fontWeight: 800 },
                        "& .MuiListItemIcon-root": { color: "secondary.main" },
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}>
                      <Icon icon="lucide:log-in" width={20} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Login"
                      primaryTypographyProps={{ fontWeight: 700 }}
                    />
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton
                    component={RouterNavLink}
                    to="/auth/register"
                    onClick={handleDrawerToggle}
                    sx={{
                      borderRadius: 2,
                      mb: 0.5,
                      color: "secondary.main",
                      "&.active": {
                        bgcolor: "rgba(255,255,255,0.12)",
                        borderLeft: `4px solid white`,
                        pl: "12px",
                        "& .MuiTypography-root": { fontWeight: 800 },
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}>
                      <Icon icon="lucide:user-plus" width={20} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Register"
                      primaryTypographyProps={{
                        fontWeight: 700,
                        color: "inherit",
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              </>
            )}
          </List>
        </Box>
      </Drawer>
    </Box>
  );
}

export default MobileDrawer;
