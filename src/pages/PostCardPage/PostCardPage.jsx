import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Typography, LinearProgress } from "@mui/material";
import Comments from "../../components/general/Comments/Comments";

export default function PostCardPage() {
  const API_URL = import.meta.env.VITE_API_URL;
  const params = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPostAndComments = async () => {
      try {
        const [postRes, commentsRes] = await Promise.all([
          axios.get(`${API_URL}/posts/${params.id}`),
          axios.get(`${API_URL}/posts/${params.id}/comments`),
        ]);

        setPost(postRes.data);
        setComments(commentsRes.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPostAndComments();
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
      <Comments comments={comments} />
    </>
  );
}
