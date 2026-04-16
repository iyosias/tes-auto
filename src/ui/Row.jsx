import styled, { css } from "styled-components";

const Row = styled.div`
  display: flex;
  ${({ type = "vertical" }) =>
    type === "vertical" &&
    css`
      flex-direction: column;
      gap: 1.6rem;
    `}
  ${({ type }) =>
    type === "horizontal" &&
    css`
      justify-content: space-between;
      align-items: center;
    `}
`;

// Setting the default prop this way no longer works.
// You need to deconstruct props and set tu
// Row.defaultProps = {
//   type: "vertical",
// };

export default Row;
