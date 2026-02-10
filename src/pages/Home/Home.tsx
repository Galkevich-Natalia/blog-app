import { useState } from "react";
import PostCard from "../../components/posts/PostCard/PostCard";
import { ContainerPosts } from "./Home.styles";
import { Typography, LinearProgress, Button, Box } from "@mui/material";
import CreatePostDialog from "../../components/posts/CreatePost/CreatePost";
import {
  useCreatePostMutation,
  useGetPostsQuery,
} from "../../services/postsApi";

import { CreatePost } from "../../types";

export default function Home() {
  const [open, setOpen] = useState(false);

  const { data: posts, isLoading, error } = useGetPostsQuery(undefined);
  const [createPost] = useCreatePostMutation();

  const handleCreatePost = async (newPost: CreatePost) => {
    await createPost(newPost);
    setOpen(false);
  };

  if (isLoading) {
    return (
      <LinearProgress
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 2,
          mt: 15,
        }}
      />
    );
  }

  if (error) {
    return <p>Something went wrong</p>;
  }

  return (
    <>
      <Box
        sx={{ display: "flex", justifyContent: "space-between", mt: "20px" }}
      >
        <Typography variant="h5" sx={{ mt: 2, color: "#397e5c" }}>
          Posts
        </Typography>
        <Button
          variant="contained"
          sx={{ width: 200 }}
          onClick={() => setOpen(true)}
        >
          Create new post
        </Button>

        <CreatePostDialog
          open={open}
          onClose={() => setOpen(false)}
          onSubmit={handleCreatePost}
        />
      </Box>
      <ContainerPosts>
        {posts && posts.map((post) => <PostCard key={post.id} post={post} />)}
      </ContainerPosts>
    </>
  );
}
