import React from "react";
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  Grid,
  Card,
  CardContent,
  IconButton,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ArticleIcon from "@mui/icons-material/Article";
import LoginIcon from "@mui/icons-material/Login";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";

const drawerWidth = 240;

export default function Excersise1Dashboard() {
  return (
    <Box sx={{ display: "flex", bgcolor: "#f5f7fb", minHeight: "100vh" }}>
      {/* ================= SIDEBAR DRAWER ================= */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            p: 2,
            bgcolor: "white",
            borderRight: "1px solid #eee",
          },
        }}
      >
        {/* User Profile */}
        <Box
          sx={{
            textAlign: "center",
            mb: 3,
            p: 2,
            borderRadius: 2,
            bgcolor: "#f7f7f7",
          }}
        >
          <Avatar
            src="https://img.freepik.com/premium-vector/young-man-avatar-character-due-avatar-man-vector-icon-cartoon-illustration_1186924-4438.jpg"
            sx={{ width: 60, height: 60, mx: "auto", mb: 1 }}
          />
          <Typography fontWeight={600}>Prisha Gowda</Typography>
        </Box>

        {/* Sidebar Menu */}
        <List>
          {[
            { text: "Dashboard", icon: <DashboardIcon /> },
            { text: "User", icon: <PeopleIcon /> },
            { text: "Product", icon: <ShoppingCartIcon /> },
            { text: "Blog", icon: <ArticleIcon /> },
            { text: "Login", icon: <LoginIcon /> },
          ].map((item, idx) => (
            <ListItem
              button
              key={idx}
              sx={{
                mb: 1,
                borderRadius: 2,
                bgcolor: item.text === "Dashboard" ? "#eef3ff" : "transparent",
                color: item.text === "Dashboard" ? "#2962ff" : "#444",
              }}
            >
              <ListItemIcon sx={{ color: "inherit" }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* ================= MAIN CONTENT ================= */}
      <Box sx={{ flexGrow: 1 }}>
        {/* ----------- APP BAR (TOP NAVIGATION) ------------ */}
        <AppBar
          position="static"
          elevation={0}
          sx={{
            bgcolor: "white",
            color: "black",
            borderBottom: "1px solid #eee",
          }}
        >
          <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
            <IconButton>
              <SearchIcon />
            </IconButton>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <img
                src="https://flagsapi.com/GB/flat/24.png"
                alt="UK"
                width={24}
              />
              <NotificationsIcon />
              <Avatar src="https://img.freepik.com/premium-vector/young-man-avatar-character-due-avatar-man-vector-icon-cartoon-illustration_1186924-4438.jpg" />
            </Box>
          </Toolbar>
        </AppBar>

        {/* ----------- MAIN BODY AREA ------------- */}
        <Box sx={{ p: 3 }}>
          <Typography variant="h4" sx={{ mb: 3 }}>
            Hi, Welcome back
          </Typography>

          {/* ----------- TOP GRID CARDS ------------- */}
          <Grid container spacing={2}>
            <Grid item xs={12} md={3}>
              <Card sx={{ bgcolor: "#d7ecff" }}>
                <CardContent>
                  <Typography variant="h4">714k</Typography>
                  <Typography>Weekly Sales</Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={3}>
              <Card sx={{ bgcolor: "#e0f5ff" }}>
                <CardContent>
                  <Typography variant="h4">1.35m</Typography>
                  <Typography>New Users</Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={3}>
              <Card sx={{ bgcolor: "#fff2c2" }}>
                <CardContent>
                  <Typography variant="h4">1.72m</Typography>
                  <Typography>Item Orders</Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={3}>
              <Card sx={{ bgcolor: "#ffe0df" }}>
                <CardContent>
                  <Typography variant="h4">234</Typography>
                  <Typography>Bug Reports</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* ----------- CONTENT GRID (Charts, etc.) ----------- */}
          <Grid container spacing={2} sx={{ mt: 2 }}>
            {/* Chart 1 */}
            <Grid item xs={12} md={8}>
              <Card sx={{ height: 350 }}>
                <CardContent>
                  <Typography variant="h6">Website Visits</Typography>

                  <Box
                    sx={{
                      mt: 2,
                      height: 260,
                      bgcolor: "#fafafa",
                      borderRadius: 2,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src="https://quickchart.io/chart?c=%7B%0A%20%20type%3A%20%27bar%27%2C%0A%20%20data%3A%20%7B%0A%20%20%20%20labels%3A%20%5B%27January%27%2C%20%27February%27%2C%20%27March%27%2C%20%27April%27%2C%20%27May%27%5D%2C%0A%20%20%20%20datasets%3A%20%5B%0A%20%20%20%20%20%20%7B%20label%3A%20%27Dogs%27%2C%20data%3A%20%5B50%2C%2060%2C%2070%2C%20180%2C%20190%5D%20%7D%2C%0A%20%20%20%20%20%20%7B%20label%3A%20%27Cats%27%2C%20data%3A%20%5B100%2C%20200%2C%20300%2C%20400%2C%20500%5D%20%7D%2C%0A%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20type%3A%20%27line%27%2C%0A%20%20%20%20%20%20%20%20fill%3A%20false%2C%0A%20%20%20%20%20%20%20%20label%3A%20%27Potatoes%27%2C%0A%20%20%20%20%20%20%20%20data%3A%20%5B100%2C%20400%2C%20200%2C%20400%2C%20700%5D%2C%0A%20%20%20%20%20%20%7D%2C%0A%20%20%20%20%5D%2C%0A%20%20%7D%2C%0A%7D&v=2.9.4&w=500&h=300&bkg=white"
                      alt="Website Visits"
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Chart 2 */}
            <Grid item xs={12} md={4}>
              <Card sx={{ height: 350 }}>
                <CardContent>
                  <Typography variant="h6">Current Visits</Typography>

                  <Box
                    sx={{
                      mt: 2,
                      height: 260,
                      bgcolor: "#fafafa",
                      borderRadius: 2,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src="https://www.jaspersoft.com/content/dam/jaspersoft/images/graphics/infographics/pie-chart-example.svg"
                      alt="Pie Chart"
                      style={{ width: "65%", height: "65%" }}
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}
