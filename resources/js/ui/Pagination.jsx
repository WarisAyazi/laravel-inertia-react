import { Link } from "@inertiajs/react";
import styled from "styled-components";
const StyledPagination = styled.div`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.2rem;
    flex-wrap: wrap;
    padding: 1rem 0;
`;

const P = styled.p`
    font-size: 1.2rem;
    margin: 0;
    color: var(--town-muted, #78857b);

    & span {
        font-weight: 600;
    }
`;

const Buttons = styled.div`
    display: flex;
    align-items: center;
    gap: 0.45rem;
    flex-wrap: wrap;
`;
const DisabledPage = styled.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 3.4rem;
    min-height: 3.4rem;
    padding: 0.6rem 0.9rem;
    border: 1px solid var(--town-line, #e5e9df);
    border-radius: 9px;
    color: #a4ada5;
    font-size: 1.2rem;
    cursor: default;
`;
// Update PaginationButton to use Inertia's Link
const PaginationButton = styled(Link).attrs({
    preserveScroll: true, // Prevents the page from jumping to top
    preserveState: true, // Prevents filters from being cleared
})`
    background-color: ${(props) =>
        props.active ? "var(--primary-color)" : "#fff"};
    color: ${(props) => (props.active ? "#fff" : "var(--town-ink, #25372f)")};
    border: 1px solid ${(props) => props.active ? "var(--primary-color)" : "var(--town-line, #e5e9df)"};
    border-radius: 9px;
    font-weight: 500;
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    min-width: 3.4rem;
    min-height: 3.4rem;
    padding: 0.6rem 0.9rem;
    transition: all 0.3s;
    text-decoration: none;

    &:hover:not([disabled]) {
        background-color: var(--primary-color);
        border-color: var(--primary-color);
        color: #fff;
    }

    &[disabled], &[aria-disabled="true"] { opacity: .45; cursor: default; }
`;

function Pagination({ data }) {
    const { links = [], from, to, total } = data || {};

    if (links.length <= 3) return null;

    return (
        <StyledPagination>
            <P>
                Showing <span>{from}</span> to <span>{to}</span> of{" "}
                <span>{total}</span> results
            </P>

            <Buttons>
                {links.map((link, index) =>
                    link.url ? (
                        <PaginationButton
                            key={index}
                            href={link.url}
                            active={link.active}
                            aria-label={link.label.replace(/&[^;]+;/g, "")}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ) : (
                        <DisabledPage key={index} aria-disabled="true" dangerouslySetInnerHTML={{ __html: link.label }} />
                    )
                )}
            </Buttons>
        </StyledPagination>
    );
}

export default Pagination;
