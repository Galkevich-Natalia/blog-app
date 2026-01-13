export default function PostCard({ post }) {
  return (
    <article>
      <h3>{post.title}</h3>
      <p>{post.description}</p>
      <span>Автор: {post.author}</span>
    </article>
  );
}
