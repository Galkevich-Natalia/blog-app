import { useState, useEffect } from "react";
import PostCard from "../../components/PostCard.jsx/PostCard.jsx";
import { POSTS } from "../../constants/posts.js";
import Header from "../../components/general/Header/Header.jsx";
import { ContainerPosts } from "./styledHome.js";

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
      <Header title="Home" />
      <h2>Список постов</h2>
      <ContainerPosts>
        {posts && posts.map((post) => <PostCard key={post.id} post={post} />)}
      </ContainerPosts>
    </>
  );
}
