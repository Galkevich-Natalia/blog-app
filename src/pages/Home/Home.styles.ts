import styled from "styled-components";

export const ContainerPosts = styled("div")({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "20px",
  flex: 1,
  margin: "40px 0",
});
