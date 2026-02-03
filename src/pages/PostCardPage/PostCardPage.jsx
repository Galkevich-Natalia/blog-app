import { useParams } from "react-router-dom";
import { Typography, LinearProgress } from "@mui/material";
import Comments from "../../components/general/Comments/Comments";
import { useGetPostQuery } from "../../services/postsApi";

import NotFound from "../NotFound/NotFound";

export default function PostCardPage() {
  const params = useParams();
  const postId = params.id;

  const {
    data: post,
    isLoading: isPostLoading,
    error: postError,
  } = useGetPostQuery(postId);

  if (isPostLoading) {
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

  if (postError?.status === 404) {
    return <NotFound />;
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
      <Comments />
    </>
  );
}
