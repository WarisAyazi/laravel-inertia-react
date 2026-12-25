import { createContext, useContext } from "react";
import styled from "styled-components";

const StyledTable = styled.div`
    border: 1px solid var(--town-line, var(--color-grey-200));
    width: 100%;
    min-width: 0;
    font-size: 1.3rem;
    background-color: var(--color-grey-0);
    border-radius: 12px;
    overflow-x: auto;
    box-shadow: 0 6px 20px rgba(38, 54, 42, .035);
    margin-top: 1rem;
    margin-bottom: 4rem;
`;

const CommonRow = styled.div`
    display: grid;
    grid-template-columns: ${(props) => props.columns};
    /* display: flex;
     justify-content: space-around;  */
    column-gap: 1.2rem;
    min-width: 760px;
    align-items: center;
    transition: none;
`;

const StyledHeader = styled(CommonRow)`
    padding: 1.3rem 1.6rem;

    background-color: var(--color-grey-50);
    border-bottom: 1px solid var(--color-grey-100);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    font-size: 1.05rem;
    font-weight: 600;
    color: var(--color-grey-600);
`;

const StyledRow = styled(CommonRow)`
    padding: 1.1rem 1.6rem;
    min-height: 4.8rem;
    overflow-wrap: anywhere;

    &:not(:last-child) {
        border-bottom: 1px solid var(--color-grey-100);
    }
    &:nth-child(even) {
        background-color: var(--color-grey-50);
    }
    &:hover {
        background-color: #f1f5ee;
    }
`;

const StyledBody = styled.section`
    margin: 0.4rem 0;
`;

const Footer = styled.footer`
    background-color: var(--color-grey-50);
    display: flex;
    justify-content: center;
    padding: 1.2rem;

    /* This will hide the footer when it contains no child elements. Possible thanks to the parent selector :has 🎉 */
    &:not(:has(*)) {
        display: none;
    }
`;

const Empty = styled.p`
    font-size: 1.6rem;
    font-weight: 500;
    text-align: center;
    margin: 2.4rem;
`;

const TableContext = createContext();

function Table({ columns, children }) {
    return (
        <TableContext.Provider value={{ columns }}>
            <StyledTable role="table">{children}</StyledTable>
        </TableContext.Provider>
    );
}
function Header({ children }) {
    const { columns } = useContext(TableContext);
    return (
        <StyledHeader role="row" columns={columns} as="header">
            {children}
        </StyledHeader>
    );
}
function Row({ children }) {
    const { columns } = useContext(TableContext);
    return (
        <StyledRow role="row" columns={columns}>
            {children}
        </StyledRow>
    );
}
function Body({ data, render }) {
    if (data === undefined) return <Empty>No data to show at the moment</Empty>;
    return <StyledBody>{data.map(render)}</StyledBody>;
}

Table.Header = Header;
Table.Row = Row;
Table.Body = Body;
Table.Footer = Footer;

export default Table;
