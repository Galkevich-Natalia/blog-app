import { StyledCard, StyledBody } from "./PostCard.styles";
import { Link } from "react-router-dom";
import { Post } from "../../../types/posts";

type PostCardProps = {
  post: Post;
};

export default function PostCard({ post }: PostCardProps) {
  return (
    <Link
      key={post.id}
      to={`/posts/${post.id}`}
      style={{
        height: "100%",
        display: "block",
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <StyledCard sx={{ boxSizing: "border-box" }}>
        <h3>{post.title}</h3>
        <StyledBody>{post.body}</StyledBody>
      </StyledCard>
    </Link>
  );
}
