import { useState, useEffect } from "react";
import PostCard from "../../components/PostCard/PostCard.jsx";
import { POSTS } from "../../constants/posts.js";
import { ContainerPosts } from "./styledHome.js";
import { Typography } from "@mui/material";

export default function Home() {
  const [posts, setPosts] = useState(null);

  useEffect(() => {
    const initPosts = () => {
      setPosts(POSTS);
    };

    initPosts();
  }, []);

  return (
    <>
      <Typography variant="h5" sx={{ my: 3 }}>Список постов</Typography>
      <ContainerPosts>
        {posts && posts.map((post) => <PostCard key={post.id} post={post} />)}
      </ContainerPosts>
    </>
  );
}
