import { Link } from "@inertiajs/react";
import styled from "styled-components";
const StyledPagination = styled.div`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
`;

const P = styled.p`
    font-size: 1.4rem;
    margin-left: 0.8rem;

    & span {
        font-weight: 600;
    }
`;

const Buttons = styled.div`
    display: flex;
    gap: 0.6rem;
`;
// Update PaginationButton to use Inertia's Link
const PaginationButton = styled(Link).attrs({
    preserveScroll: true, // Prevents the page from jumping to top
    preserveState: true, // Prevents filters from being cleared
})`
    background-color: ${(props) =>
        props.active ? "var(--color-brand-600)" : "var(--color-grey-50)"};
    color: ${(props) => (props.active ? "var(--color-brand-50)" : "inherit")};
    border: none;
    border-radius: var(--border-radius-sm);
    font-weight: 500;
    font-size: 1.4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    padding: 0.6rem 1.2rem;
    transition: all 0.3s;
    text-decoration: none;

    &:hover:not([disabled]) {
        background-color: var(--color-brand-600);
        color: var(--color-brand-50);
    }
`;

function Pagination({ data }) {
    const { links, from, to, total } = data;

    if (links.length <= 3) return null;

    return (
        <StyledPagination>
            <P>
                Showing <span>{from}</span> to <span>{to}</span> of{" "}
                <span>{total}</span> results
            </P>

            <Buttons>
                {links.map((link, index) => (
                    <PaginationButton
                        key={index}
                        href={link.url || "#"}
                        active={link.active}
                        disabled={!link.url}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ))}
            </Buttons>
        </StyledPagination>
    );
}

export default Pagination;
