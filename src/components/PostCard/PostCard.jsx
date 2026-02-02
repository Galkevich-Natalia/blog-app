import { StyledCard } from "./PostCard.styles";
import { Link } from "react-router-dom";

export default function PostCard({ post }) {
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
        <p>
          {post?.body?.length > 60
            ? `${post.body.slice(0, 60)}...`
            : post?.body}
        </p>
      </StyledCard>
    </Link>
  );
}
