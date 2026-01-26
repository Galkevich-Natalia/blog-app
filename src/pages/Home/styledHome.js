import styled from "styled-components";

export const ContainerPosts = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  overflow-y: auto;
  flex: 1;
  padding: 40px 0;
`;
