import { useState, useEffect } from "react";
import PostCard from "../../components/PostCard/PostCard.jsx";
import { ContainerPosts } from "./styledHome.js";
import { Typography, LinearProgress, Button } from "@mui/material";
import axios from "axios";
import CreatePostDialog from "../../components/general/CreatePost/CreatePost.jsx";

export default function Home() {
  const API_URL = import.meta.env.VITE_API_URL;

  const [posts, setPosts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const responce = await axios.get(`${API_URL}/posts`);

        setPosts(responce.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handleAddPost = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  if (loading) {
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
      <Button
        variant="contained"
        sx={{ width: 200, m: "20px auto" }}
        onClick={() => setOpen(true)}
      >
        Create new post
      </Button>

      <CreatePostDialog
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={handleAddPost}
      />

      <Typography variant="h5" sx={{ mt: 2 }}>
        Posts
      </Typography>
      <ContainerPosts>
        {posts &&
          posts.map((post) => (
            <PostCard key={post.id} post={post} sx={{ height: "100%" }} />
          ))}
      </ContainerPosts>
    </>
  );
}
