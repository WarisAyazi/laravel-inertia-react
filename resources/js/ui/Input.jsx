import styled, { css } from "styled-components";

const Input = styled.input`
    border: 1px solid var(--color-brand-500);
    padding: 0.8rem 1.2rem;
    border-radius: var(--border-radius-sm);
    box-shadow: var(--shadow-md);
    width: 90%;
    font-size: 1rem;
    height: 3.8rem;
    font-weight: 400;
    ${(props) =>
        props.kind === "search" &&
        css`
            width: 300%;
        `}

    ${(props) =>
        props.kind === "score" &&
        css`
            width: 80%;
        `}
`;

export default Input;
