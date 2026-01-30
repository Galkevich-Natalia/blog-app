import { useState } from "react";
import PostCard from "../../components/PostCard/PostCard.jsx";
import { ContainerPosts } from "./styledHome.js";
import { Typography, LinearProgress, Button, Box } from "@mui/material";
import CreatePostDialog from "../../components/general/CreatePost/CreatePost.jsx";
import {
  useCreatePostMutation,
  useGetPostsQuery,
} from "../../services/postsApi.js";

export default function Home() {
  const [open, setOpen] = useState(false);

  const { data: posts, isLoading, error } = useGetPostsQuery();
  const [createPost, { isLoading: isCreating }] = useCreatePostMutation();

  // const handleAddPost = (newPost) => {
  //   setPosts((prev) => [newPost, ...prev]);
  // };

  const handleCreatePost = async (newPost) => {
    const result = await createPost(newPost);
    console.log("new post", result);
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
    return <p>Error: {error}</p>;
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
          // onSubmit={handleAddPost}
          onSubmit={handleCreatePost}
          isLoading={isCreating}
        />
      </Box>
      <ContainerPosts>
        {posts &&
          posts.map((post) => (
            <PostCard key={post.id} post={post} sx={{ height: "100%" }} />
          ))}
      </ContainerPosts>
    </>
  );
}
