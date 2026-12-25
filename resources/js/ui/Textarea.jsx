import styled from "styled-components";

const Textarea = styled.textarea`
    padding: 0.8rem 1.2rem;
    border: 1px solid var(--town-line, #dfe5da);
    border-radius: 10px;
    background-color: var(--color-grey-0);
    box-shadow: var(--shadow-sm);
    width: 100%;
    min-height: 10rem;
    &:focus { outline: none; border-color: var(--primary-color); box-shadow: 0 0 0 3px rgba(63, 93, 58, .13); }
`;

export default Textarea;
