import styled, { css } from "styled-components";

const Row = styled.div`
    display: flex;
    width: 100%;

    ${(props) =>
        props.type === "horizontal" &&
        css`
            align-items: center;
            justify-content: space-between;
        `}

    ${(props) =>
        props.type === "statistic" &&
        css`
            align-items: center;
            justify-content: center;
            gap: 3rem;
        `}
    ${(props) =>
        props.type === "rate" &&
        css`
            display: grid;
            grid-template-columns: 2fr 1fr 2fr;
            align-items: center;
            justify-content: space-between;
            // padding-right: 3rem;
            gap: 2rem;
        `}

    ${(props) =>
        props.type === "vartical" &&
        css`
            flex-direction: column;
            gap: 1.6rem;
        `}

    ${(props) =>
        props.type === "search" &&
        css`
            gap: 1.6rem;
        `}
    ${(props) =>
        props.type === "radio" &&
        css`
            align-items: center;
            /* justify-content: space-around; */
            /* gap: 3rem; */
        `}

        ${(props) =>
        props.type === "score" &&
        css`
            align-items: center;
            justify-content: end;
            gap: 1rem;
        `}
`;

Row.defaultProps = {
    type: "vartical",
};

export default Row;
