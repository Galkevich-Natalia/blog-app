import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Typography, LinearProgress } from "@mui/material";

export default function PostCardPage() {
  const params = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const responce = await axios.get(
          `https://jsonplaceholder.typicode.com/posts/${params.id}`,
        );

        setPost(responce.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [params.id]);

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

  if (!post) {
    return <p>Post not found</p>;
  }

  return (
    <>
      <Typography variant="h4" sx={{ py: 5 }}>
        {post.title}
      </Typography>
      <Typography
        sx={{
          "& p": { mb: 2 },
        }}
      >
        {post.body}
      </Typography>
    </>
  );
}
