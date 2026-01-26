import { useState, useEffect } from "react";
import PostCard from "../../components/PostCard/PostCard.jsx";
import { ContainerPosts } from "./styledHome.js";
import { Typography, LinearProgress } from "@mui/material";
import axios from "axios";

export default function Home() {
  const [posts, setPosts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const responce = await axios.get(
          "https://jsonplaceholder.typicode.com/posts",
        );

        setPosts(responce.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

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
      <Typography variant="h5" sx={{ mt: 2 }}>
        Список постов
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
