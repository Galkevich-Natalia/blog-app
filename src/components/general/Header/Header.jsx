import { Link } from "react-router-dom";
import { ContainerHeader } from "./styledHeader";

export default function Header({ title }) {
  return (
    <ContainerHeader>
      <h1>{title}</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
    </ContainerHeader>
  );
}
