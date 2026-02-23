import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Stack,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useAuth } from "../../contexts/AuthContext";

interface LoginFormValues {
  email: string;
  password: string;
}

/* ================= YUP SCHEMA ================= */
const validationSchema: Yup.Schema<LoginFormValues> = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(4, "Password must be at least 4 characters")
    .required("Password is required"),
});

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik<LoginFormValues>({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await login(values.email, values.password, true, false);
        toast.success("Logged in successfully");
        navigate("/dashboard");
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Login failed";
        toast.error(message);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 80px)",
        display: "flex",
        alignItems: "center",
        bgcolor: "#f0f2f5",
        py: 10,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, md: 6 },
            borderRadius: 5,
            boxShadow: "0 20px 40px -10px rgba(0,0,0,0.1)",
            border: "1px solid rgba(0,0,0,0.05)",
          }}
        >
          <Stack spacing={4}>
            <Box textAlign="center">
              <Box
                sx={{
                  bgcolor: "primary.main",
                  color: "secondary.main",
                  width: 64,
                  height: 64,
                  borderRadius: 3,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 2,
                }}
              >
                <Icon icon="lucide:lock" width="32" />
              </Box>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: 900,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Portal Login
              </Typography>

              <Typography color="text.secondary">
                Enter your credentials to access the dashboard
              </Typography>
            </Box>

            <form onSubmit={formik.handleSubmit} noValidate>
              <Stack spacing={3}>
                {/* ================= EMAIL ================= */}
                <TextField
                  fullWidth
                  id="email"
                  name="email"
                  label="Email Address"
                  type="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.email && Boolean(formik.errors.email)}
                  helperText={formik.touched.email && formik.errors.email}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Icon icon="mdi:email-outline" width="20" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: 1 } }}
                />

                {/* ================= PASSWORD ================= */}
                <TextField
                  fullWidth
                  id="password"
                  name="password"
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.password && Boolean(formik.errors.password)
                  }
                  helperText={formik.touched.password && formik.errors.password}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Icon icon="mdi:lock-outline" width="20" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword((prev) => !prev)}
                          edge="end"
                        >
                          <Icon
                            icon={
                              showPassword
                                ? "mdi:eye-off-outline"
                                : "mdi:eye-outline"
                            }
                            width="20"
                          />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: 1 } }}
                />

                {/* ================= BUTTON ================= */}
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={formik.isSubmitting}
                >
                  {formik.isSubmitting ? "Signing in…" : "Sign In"}
                </Button>
              </Stack>
            </form>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;
