import Table from "@/ui/Table";
import LinkBtn from "@/ui/LinkBtn";

import styled from "styled-components";
import Heading from "@/ui/Heading";
import DeleteIncomeForm from "./DeleteIncomeForm";
import Row from "@/ui/Row";
import { formatCurrency } from "@/utils/helpers";

const Center = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 3rem 1rem;
    width: 100%;
`;

const Items = styled.div`
    display: flex;
    gap: 1rem;
`;

const StyledFull = styled.div`
    width: 100%;
`;
function IncomeTable({ income }) {
    let num = 1;
    return (
        <StyledFull>
            <Heading as="h2">Income Table</Heading>
            <Table columns="0.45fr 1.15fr 1fr 0.8fr 1fr 1fr 1.15fr 1.15fr 1.25fr">
                <Table.Header>
                    <div>#</div>
                    <div>Who</div>
                    <div>Afghani</div>
                    <div>Rate</div>
                    <div>Dollar</div>
                    <div>Part</div>
                    <div>Save Date </div>
                    <div>Update Date </div>
                    <div>Actions</div>
                </Table.Header>
                {income[0] === undefined ? (
                    <Center>
                        <p>Income data could not be found!</p>
                    </Center>
                ) : (
                    <Table.Body
                        data={income}
                        render={(i) => (
                            <Table.Row key={i.id}>
                                <div>{num++}</div>
                                <div>{i.who}</div>
                                <div>{formatCurrency(i.money_af)} Af</div>
                                <div>{formatCurrency(i.rate)} </div>
                                <div>{formatCurrency(i.money_us)} $</div>
                                <div>{i.which_part}</div>
                                <div>{i.created_at}</div>
                                <div>{i.updated_at}</div>
                                <Items>
                                    <LinkBtn
                                        size="small"
                                        href={route("income.edit", i.id)}
                                    >
                                        Edit
                                    </LinkBtn>
                                    <DeleteIncomeForm id={i.id} />
                                </Items>
                            </Table.Row>
                        )}
                    ></Table.Body>
                )}
            </Table>
        </StyledFull>
    );
}

export default IncomeTable;
