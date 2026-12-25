import LinkBtn from "@/ui/LinkBtn";
import Heading from "@/ui/Heading";
import Row from "@/ui/Row";
import Table from "@/ui/Table";
import FindById from "../../../ui/FindById";
import styled from "styled-components";
import Layout from "@/Layouts/layout/layout";
const Center = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 3rem 1rem;
`;

function AllPartners({ partners, filters }) {
    return (
        <>
            <Row type="">
                <Heading as="h1">All Partners</Heading>
                <FindById group="partner" filters={filters} />
                <Row type="score">
                    <LinkBtn size="medium" href={route("subpartner")}>
                        Add Sub Partner
                    </LinkBtn>
                    <LinkBtn size="medium" href={route("partner.create")}>
                        Add Main Partner
                    </LinkBtn>
                </Row>
            </Row>
            <Table columns="1fr 2fr 2fr  2fr 3fr 2fr 2fr">
                <Table.Header>
                    <div>ID</div>
                    <div>Name</div>
                    <div>Last Name</div>
                    <div>Phone</div>
                    <div>Email</div>
                    <div>Partnership Date</div>
                    <div>Action</div>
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
                                <div>{pro.phone}</div>
                                <div>{pro.email}</div>
                                <div>{pro.created_at}</div>
                                <div>
                                    <LinkBtn
                                        size="small"
                                        href={route("partner.show", pro.id)}
                                    >
                                        Detail
                                    </LinkBtn>
                                </div>
                            </Table.Row>
                        )}
                    />
                )}
            </Table>
        </>
    );
}

AllPartners.layout = (page) => <Layout>{page}</Layout>;
export default AllPartners;
