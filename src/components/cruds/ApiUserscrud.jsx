import { AppBar, Box, Button, TextField, Toolbar, Typography } from '@mui/material'
import axios from 'axios'
import React, { useEffect } from 'react'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Snackbar from '@mui/material/Snackbar';

export const ApiUserscrud = () => {

  const [users, setUsers] = React.useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const response = await axios.get("https://jsonplaceholder.typicode.com/users");
      setUsers(response.data);
    };
    fetchUsers();
  }, []);

  const [open, setOpen] = React.useState(false);
  const [editMode, setEditMode] = React.useState(false);

  const [formData, setFormData] = React.useState({
    id: "",
    name: "",
    description: ""
  });

  const handleClickOpen = () => {
    setEditMode(false);
    setFormData({ name: "", description: "" });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditMode(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // CREATE
  const handleCreate = async () => {
    await axios.post("https://jsonplaceholder.typicode.com/users", {
      title: formData.name,
      body: formData.description
    });

    setSnackBarMessage("User created successfully");
    setOpenSnackBar(true);
    setOpen(false);
  };

  // OPEN EDIT MODAL
  const handleEditeModal = (row) => {
    setEditMode(true);
    setFormData({
      id: row.id,
      name: row.name,
      description: row.email
    });
    setOpen(true);
  };

  // UPDATE
  const handleEdite = async () => {
    await axios.put(`https://jsonplaceholder.typicode.com/users/${formData.id}`, {
      title: formData.name,
      body: formData.description
    });

    setSnackBarMessage("User updated successfully");
    setOpenSnackBar(true);
    setOpen(false);
  };

  const [openSnackBar, setOpenSnackBar] = React.useState(false);
  const [snackBarMessage, setSnackBarMessage] = React.useState("");

  // DELETE
  const handleDelete = async (id) => {
    await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`);
    setSnackBarMessage("User deleted successfully");
    setOpenSnackBar(true);
  };

  return (
    <>
      {/* HEADER */}
      <AppBar position='static' sx={{ boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}>
        <Toolbar>
          <Typography variant='h6' sx={{ fontWeight: 600 }}>
            Users CRUD Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* TITLE + BUTTON */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          margin: 3,
        }}
      >
        <Typography variant='h5' sx={{ fontWeight: 600 }}>
          Users List
        </Typography>

        <Button
          variant='contained'
          onClick={handleClickOpen}
          sx={{
            px: 3,
            py: 1,
            borderRadius: 3,
            textTransform: "none",
            fontSize: "16px",
            fontWeight: 600,
            background: "linear-gradient(45deg, #1976d2, #2196f3)"
          }}
        >
          + Create User
        </Button>
      </Box>

      {/* TABLE */}
      <TableContainer
        component={Paper}
        sx={{
          mt: 2,
          borderRadius: 3,
          boxShadow: "0 6px 25px rgba(0,0,0,0.1)"
        }}
      >
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ backgroundColor: "#1976d2" }}>
            <TableRow>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>ID</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Name</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Username</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Email</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Phone</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {users.map((row) => (
              <TableRow
                key={row.id}
                sx={{
                  "&:hover": { backgroundColor: "#f9f9f9" },
                  transition: "0.2s"
                }}
              >
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.username}</TableCell>
                <TableCell>{row.email}</TableCell>
                <TableCell>{row.phone}</TableCell>

                <TableCell>
                  <Button
                    variant='contained'
                    sx={{ mr: 1, borderRadius: 2, textTransform: "none" }}
                    onClick={() => handleEditeModal(row)}
                  >
                    Edit
                  </Button>

                  <Button
                    variant='contained'
                    color='error'
                    sx={{ borderRadius: 2, textTransform: "none" }}
                    onClick={() => handleDelete(row.id)}
                  >
                    Delete
                  </Button>
                </TableCell>

              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* DIALOG */}
      <Dialog open={open} onClose={handleClose} 
        >
        <DialogTitle sx={{ fontWeight: 600 }}>
          {editMode ? "Update User" : "Create User"}
        </DialogTitle>

        <DialogContent>
          <TextField
            label="Name"
            name="name"
            fullWidth
            margin="dense"
            value={formData.name}
            onChange={handleChange}
            sx={{ mt: 1 }}
          />

          <TextField
            label="Description"
            name="description"
            fullWidth
            margin="dense"
            value={formData.description}
            onChange={handleChange}
            sx={{ mt: 2 }}
          />
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button 
            onClick={handleClose} 
            sx={{ textTransform: "none" }}>
            Cancel
          </Button>

          <Button
            variant='contained'
            onClick={editMode ? handleEdite : handleCreate}
            sx={{
              px: 3,
              py: 0.7,
              borderRadius: 2,
              textTransform: "none",
              background: editMode
                ? "linear-gradient(45deg,#ffa726,#fb8c00)"
                : "linear-gradient(45deg,#43a047,#66bb6a)"
            }}
          >
            {editMode ? "Update" : "Create"}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={openSnackBar}
        autoHideDuration={2000}
        onClose={() => setOpenSnackBar(false)}
        message={snackBarMessage}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      />
    </>
  );
};

export default ApiUserscrud;
