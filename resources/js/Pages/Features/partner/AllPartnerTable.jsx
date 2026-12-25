import LinkBtn from "@/ui/LinkBtn";
import Heading from "@/ui/Heading";
import Row from "@/ui/Row";
import Table from "@/ui/Table";
import FindById from "../../../ui/FindById";
import styled from "styled-components";
import Layout from "@/Layouts/layout/layout";
import { formatCurrency } from "@/utils/helpers";
const Center = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 3rem 1rem;
`;

function AllPartnersTable({ partners }) {
    return (
        <div>
            <Row type="horizontal">
                <Heading as="h2">
                    {partners[0]?.project_id ? "Sub Partners" : "Main Partners"}
                </Heading>
            </Row>
            <Row type="horizontal">
                <Table
                    columns={
                        partners[0]?.project_id
                            ? "1fr 2fr 2fr 2fr  2fr 2fr 3fr 2fr"
                            : "1fr 2fr 2fr  2fr 3fr "
                    }
                >
                    <Table.Header>
                        <div>ID</div>
                        <div>Name</div>
                        <div>Last Name</div>
                        {partners[0]?.project_id ? (
                            <>
                                <div>Afghani</div>
                                <div>Rate</div>
                                <div>Dollar</div>
                            </>
                        ) : (
                            <div>Share %</div>
                        )}
                        <div>Partnership Date</div>
                        {partners[0]?.project_id && <div>Action </div>}
                    </Table.Header>
                    {partners[0] === undefined ? (
                        <Center>
                            <p>No data could be found</p>
                        </Center>
                    ) : (
                        <Table.Body
                            data={partners}
                            render={(pro) => (
                                <Table.Row>
                                    <div>{pro.id}</div>
                                    <div>{pro.name}</div>
                                    <div>{pro.last}</div>
                                    {partners[0]?.project_id ? (
                                        <>
                                            <div>
                                                {formatCurrency(pro.money_af)}{" "}
                                                Af
                                            </div>
                                            <div>
                                                {formatCurrency(pro.rate)}{" "}
                                            </div>
                                            <div>
                                                {formatCurrency(pro.money_us)} $
                                            </div>
                                        </>
                                    ) : (
                                        <div>{pro.share}</div>
                                    )}
                                    <div>{pro.created_at}</div>
                                    {partners[0]?.project_id && (
                                        <LinkBtn
                                            size="small"
                                            href={route("partner.edit", pro.id)}
                                        >
                                            Edit
                                        </LinkBtn>
                                    )}
                                </Table.Row>
                            )}
                        />
                    )}
                </Table>
            </Row>
        </div>
    );
}

AllPartnersTable.layout = (page) => <Layout>{page}</Layout>;
export default AllPartnersTable;
