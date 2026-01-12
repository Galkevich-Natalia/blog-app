import { Link } from "react-router-dom";

export default function Header({ title }) {
  return (
    <div>
      <h1>{title}</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
    </div>
  );
}
