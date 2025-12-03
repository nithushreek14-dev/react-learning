import {
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Snackbar,
  TextField,
  Toolbar,
  Typography,
} from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";

export const ApiPostscrud = () => {
  const [posts, setPosts] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [formData, setFormData] = React.useState({ title: "", description: "" });

  const [openSnackbar, SetOpenSnackbar] = React.useState(false);
  const [snackBarMessage, setSnackbarMessage] = React.useState("");
const [editMode, setEditeMode] = React.useState(false);
  // dialog state
  const [open, setOpen] = React.useState(false)
  

  const handleClose = () => {
    setOpen(false)
  }
  console.log(formData)


  const handleCreate = async () => {

    const response = await axios.post("https://jsonplaceholder.typicode.com/posts",
      {
        "userId": 1,
        "id": 1123,
        "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
        "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
      }
    )
    SetOpenSnackbar(true);
    setSnackbarMessage("post created successfully")
    setOpen(false);
    setFormData({
      title: "",
      description: ""
    })
  }



  const handleEditModal = (post) => {
    setFormData({
      id: post.id,
      title: post.title,
      description: post.body
    })
    setOpen(true)
    
    setEditeMode(true);
  }

  const handleEdit = async () => {
    const response = await axios.put(`https://jsonplaceholder.typicode.com/posts/${formData.id}`,
    {
        "userId": 1,
        "id": 1123,
        "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
        "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
      }  
    )
    setOpen(false);
    SetOpenSnackbar(false);
    setEditeMode(false);
    setSnackbarMessage("post updated successfully");
   setFormData({
      title: "",
      description: ""
    })

  }

  const handleDelete = async (id) => {
    const response = await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`)
      SetOpenSnackbar(true);
      setSnackbarMessage("post deleted successfully");
    
  }



  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await response.json();
      setPosts(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching posts:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleCreatePost = () => {
    const newPost = {
      id: posts.length + 1,
      title,
      body,
    };

    setPosts([newPost, ...posts]);
    setOpen(false);
    setTitle("");
    setBody("");
  };

  return (
    <>
      <Box>
        {/* TOP BAR */}  
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6">CRUD App</Typography>
          </Toolbar>
        </AppBar>

        {/* POSTS HEADER + CREATE BUTTON */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 4,
            mt: 3,
          }}
        >
          <Typography variant="h5">Posts</Typography>

          <Button variant="contained" color="primary" onClick={() => setOpen(true)}>
            + Create Post
          </Button>
        </Box>

        {/* LOADING */}
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
            <CircularProgress />
          </Box>
        ) : (
          /* GRID LIST */
          <Box sx={{ p: 4 }}>
            <Grid container spacing={3}>
              {posts.map((post) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={post.id}>
                  <Card sx={{ height: "100%" }}>
                    <CardContent>
                      <Typography variant="h6" sx={{ mb: 1 }}>
                        {post.title}
                      </Typography>

                      <Typography variant="body2" sx={{ mb: 2 }}>
                        {post.body}
                      </Typography>

                      <Button size="small" sx={{ mr: 1 }} onClick={() => handleEditModal(post)}>
                        Edit
                      </Button>

                      <Button size="small" color="error" onClick={() => handleDelete(post.id)}>
                        Delete
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}


        {/* CREATE POST DIALOG */}
        <React.Fragment>
          <Dialog
            open={open}
            onClose={handleClose}
            
          >
            <DialogTitle
              sx={{
                fontWeight: "bold",
                fontSize: "20px",
                pb: 1,
                textAlign: "center"
              }}
            >
              Create Post
            </DialogTitle>

            <DialogContent sx={{ mt: 1 }}>
              <TextField
                fullWidth
                label="Title"
                variant="outlined"
                sx={{ mb: 2 }}
                value={formData.title}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, title: e.target.value }))
                }
              />

              <TextField
                fullWidth
                multiline
                minRows={3}
                label="Description"
                variant="outlined"
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, description: e.target.value }))
                }
              />
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 2 }}>
              <Button
                variant="outlined"
                onClick={handleClose}
                sx={{ textTransform: "none" }}
              >
                Cancel
              </Button>

              <Button
                variant="contained"
                onClick={ editMode ? handleEdit :handleCreate}
                sx={{ textTransform: "none" }}
              >
                {editMode ? "Update" : "Create"}
              </Button>
            </DialogActions>
          </Dialog>

        </React.Fragment>

        {/* SNACKBAR */}
        <Snackbar
          open={openSnackbar}
          autoHideDuration={2000}
          onClose={() => SetOpenSnackbar(false)}
          message={snackBarMessage}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          
        />
      </Box>



    </>
  );
};

export default ApiPostscrud;