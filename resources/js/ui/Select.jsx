import styled, { css } from "styled-components";

const Select = styled.select`
    font-size: 1rem;
    height: 3.8rem;
    font-weight: 400;

    padding: 1.2rem 1.2rem;
    border: 1px solid
        ${(props) =>
            props.type === "white"
                ? "var(--color-grey-100)"
                : "var(--color-brand-500)"};
    border-radius: var(--border-radius-sm);
    background-color: var(--color-grey-0);
    box-shadow: var(--shadow-md);
    width: 90%;
    ${(props) =>
        props.type === "register" &&
        css`
            width: 100%;
            height: 3rem;
            font-weight: 300;
            font-size: 1rem;
            padding: 0.8rem 0.8rem;
        `}
`;

export default Select;
