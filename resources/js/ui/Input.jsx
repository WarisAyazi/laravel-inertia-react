import styled, { css } from "styled-components";

const Input = styled.input`
    border: 1px solid var(--town-line, #dfe5da);
    padding: 0.85rem 1.1rem;
    border-radius: 10px;
    background: #fff;
    color: var(--town-ink, #25372f);
    box-shadow: 0 1px 2px rgba(35, 52, 40, 0.04);
    width: 100%;
    font-size: 1.2rem;
    height: 4rem;
    font-weight: 400;
    outline: none;
    transition:
        border-color 0.18s ease,
        box-shadow 0.18s ease;

    &::placeholder {
        color: #9aa49a;
    }
    &:focus {
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px rgba(63, 93, 58, 0.13);
    }
    &:disabled {
        background: #9aa49a;
        // box-shadow: 0 0 0 3px rgba(93, 93, 98, 0.1);
    }
    ${(props) =>
        props.kind === "search" &&
        css`
            width: min(100%, 32rem);
        `}

    ${(props) =>
        props.kind === "score" &&
        css`
            width: 80%;
        `}
`;

export default Input;
