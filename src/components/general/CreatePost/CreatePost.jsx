import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";

import { toast } from "react-toastify";

export default function CreatePostDialog({ open, onClose, onSubmit }) {
  const [state, setState] = useState({
    title: "",
    content: "",
  });

  const handleSubmit = () => {
    const newPost = { title: state.title, content: state.content };

    onSubmit(newPost);

    toast.success("Post created");

    setState({ title: "", content: "" });

    onClose();
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle>Create post</DialogTitle>

        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Title"
            fullWidth
            value={state.title}
            onChange={(e) =>
              setState((prev) => ({ ...prev, title: e.target.value }))
            }
          />

          <TextField
            margin="dense"
            label="Content"
            fullWidth
            multiline
            rows={4}
            value={state.content}
            onChange={(e) =>
              setState((prev) => ({ ...prev, content: e.target.value }))
            }
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={!state.title || !state.content}
          >
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
