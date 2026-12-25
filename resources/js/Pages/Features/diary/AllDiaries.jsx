import LinkBtn from "@/ui/LinkBtn";
import Heading from "@/ui/Heading";
import Row from "@/ui/Row";
import Table from "@/ui/Table";
import FindById from "../../../ui/FindById";
import styled from "styled-components";
import Layout from "@/Layouts/layout/layout";
import Pagination from "@/ui/Pagination";
import DeleteDiaryForm from "./DeleteDiaryForm";
import { formatCurrency } from "@/utils/helpers";

const Center = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 3rem 1rem;
`;

const Items = styled.div`
    display: flex;
    gap: 1rem;
`;
const StyledBtn = styled.div`
    display: flex;
    gap: 2rem;
`;

function AllDiaries({ diaries, filters, forProject, project_id }) {
    let num = 1;

    return (
        <>
            <Row type="horizontal">
                <Heading as="h1">Diaries</Heading>
                {!forProject && <FindById group="diary" filters={filters} />}
                {forProject ? (
                    <StyledBtn>
                        <LinkBtn
                            size="medium"
                            href={route("diary-project", project_id)}
                        >
                            Add Diary Data to this Porject
                        </LinkBtn>
                        <LinkBtn
                            size="medium"
                            variation="secondary"
                            href={route("project.show", project_id)}
                        >
                            Back
                        </LinkBtn>
                    </StyledBtn>
                ) : (
                    <LinkBtn size="medium" href={route("diary.create")}>
                        Add New Data to Diary
                    </LinkBtn>
                )}
            </Row>
            <Table
                columns={
                    forProject
                        ? "1fr 1fr 2fr 2fr 2fr 1fr 2fr 2fr 2fr"
                        : "1fr 1fr 2fr 2fr 2fr 2fr 2fr 2fr"
                }
            >
                <Table.Header>
                    <div>#</div>
                    <div>ID</div>
                    <div>Who Add Data</div>
                    <div>Which Aria</div>
                    <div>How Mach</div>
                    {forProject && <div>Project ID</div>}
                    <div>Save Date</div>
                    <div>Update Date</div>
                    <div>Actions</div>
                </Table.Header>
                {diaries.data[0] === undefined ? (
                    <Center>
                        <p>No could be found</p>
                    </Center>
                ) : (
                    <Table.Body
                        data={diaries.data}
                        render={(dia) => (
                            <Table.Row>
                                <div>{num++}</div>
                                <div>{dia.id}</div>
                                <div>{dia.who}</div>
                                <div>{dia.which_part}</div>
                                <div>{formatCurrency(dia.money_af)}</div>
                                {forProject && <div>{dia.project_id}</div>}
                                <div>{dia.created_at}</div>
                                <div>{dia.updated_at}</div>
                                <Items>
                                    <LinkBtn
                                        size="small"
                                        href={route("diary.edit", dia.id)}
                                    >
                                        Edit
                                    </LinkBtn>
                                    <DeleteDiaryForm id={dia.id} />
                                </Items>
                            </Table.Row>
                        )}
                    />
                )}
            </Table>
            <Pagination data={diaries} />
        </>
    );
}

AllDiaries.layout = (page) => <Layout>{page}</Layout>;
export default AllDiaries;
