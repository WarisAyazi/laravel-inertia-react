import styled, { css } from "styled-components";

const Select = styled.select`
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
    border: 1px solid
        ${(props) =>
            props.type === "white"
                ? "var(--color-grey-100)"
                : "var(--town-line, #dfe5da)"};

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
