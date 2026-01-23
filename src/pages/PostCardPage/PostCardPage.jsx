import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Typography } from "@mui/material";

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
    return <p>Loading...</p>;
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
