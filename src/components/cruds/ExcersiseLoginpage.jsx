import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Divider,
  Checkbox,
  FormControlLabel,
  Link,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";

export const ExcersiseLoginpage = () => {
  const [openSignup, setOpenSignup] = useState(false);

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Card sx={{ width: 400, p: 2, boxShadow: 4, borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h5" fontWeight="bold">
            Sign in to My Toolpad Core Next.js App
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Welcome, please sign in to continue
          </Typography>

          {/* GitHub Login */}
          <Button
            variant="outlined"
            fullWidth
            startIcon={<GitHubIcon />}
            sx={{ mt: 3 }}
          >
            Sign In With GitHub
          </Button>

          {/* Email */}
          <Typography variant="body2" fontWeight="500" sx={{ mt: 2 }}>
            Email
          </Typography>
          <TextField
            fullWidth
            placeholder="your@email.com"
            size="small"
            sx={{ mt: 1, mb: 2 }}
          />

          {/* Password */}
          <Typography variant="body2" fontWeight="500">
            Password
          </Typography>
          <TextField
            fullWidth
            placeholder="**"
            type="password"
            size="small"
            sx={{ mt: 1 }}
          />

          {/* Remember + Forgot */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mt: 1,
            }}
          >
            <FormControlLabel
              control={<Checkbox size="small" />}
              label="Remember me"
            />

            <Link href="#" underline="hover">
              Forgot password?
            </Link>
          </Box>

          {/* Sign in Button */}
          <Button variant="contained" fullWidth sx={{ mt: 2, py: 1 }}>
            Sign In
          </Button>

          {/* Sign up Link */}
          <Box sx={{ textAlign: "center", mt: 2 }}>
            <Link component="button" onClick={() => setOpenSignup(true)}>
              Sign up
            </Link>
          </Box>
        </CardContent>
      </Card>

      {/* Signup Dialog */}
      <Dialog open={openSignup} onClose={() => setOpenSignup(false)}>
        <DialogTitle>Sign Up</DialogTitle>

        <DialogContent sx={{ width: 350 }}>
          <TextField fullWidth label="Name" size="small" sx={{ mt: 1 }} />
          <TextField fullWidth label="Email" size="small" sx={{ mt: 2 }} />
          <TextField
            fullWidth
            label="Password"
            type="password"
            size="small"
            sx={{ mt: 2 }}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenSignup(false)}>Cancel</Button>
          <Button variant="contained">Create Account</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ExcersiseLoginpage
