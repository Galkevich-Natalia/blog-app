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
import { CreatePost } from "../../../types";

type CreatePostDialogProps = {
  open: boolean;
  onClose: () => void;
  onSubmit: (newPost: CreatePost) => Promise<void>;
};

type DataFromDialog = {
  title: string;
  body: string;
};

export default function CreatePostDialog({
  open,
  onClose,
  onSubmit,
}: CreatePostDialogProps) {
  const [state, setState] = useState<DataFromDialog>({
    title: "",
    body: "",
  });

  const handleSubmit = async () => {
    await onSubmit(state);

    toast.success("Post created");

    setState({ title: "", body: "" });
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
            value={state.body}
            onChange={(e) =>
              setState((prev) => ({ ...prev, body: e.target.value }))
            }
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={!state.title || !state.body}
          >
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
