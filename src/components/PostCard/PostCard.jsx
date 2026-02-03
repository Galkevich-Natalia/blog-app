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
        <p
          style={{
            width: "225px",
            padding: 0,
            overflow: "hidden",
            position: "relative",
            margin: "0 5px 0 5px",
            textDecoration: "none",
            color: "#000",
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 3,
          }}
        >
          {post.body}
        </p>
      </StyledCard>
    </Link>
  );
}
