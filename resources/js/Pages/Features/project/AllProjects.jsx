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

function AllProjects({ projects, filters }) {
    return (
        <>
            <Row type="horizontal">
                <Heading as="h1">All Projects</Heading>
                <FindById group="project" filters={filters} />
                <LinkBtn size="medium" href={route("project.create")}>
                    Add New Project
                </LinkBtn>
            </Row>
            <Table columns="1fr 2fr 2fr 2fr 2fr 1fr 2fr 2fr 2fr 2fr 3fr ">
                <Table.Header>
                    <div>ID</div>
                    <div>Name</div>
                    <div>Task</div>
                    <div>Type</div>
                    <div>Priority</div>
                    <div>duration</div>
                    <div>Start Date</div>
                    <div>Due Date</div>
                    <div>Status</div>
                    <div>Save Date</div>
                    <div>Action</div>
                </Table.Header>
                {projects[0] === undefined ? (
                    <Center>
                        <p>No could be found</p>
                    </Center>
                ) : (
                    <Table.Body
                        data={projects}
                        render={(pro) => (
                            <Table.Row>
                                <div>{pro.id}</div>
                                <div>{pro.name}</div>
                                <div>{pro.task}</div>
                                <div>{pro.type}</div>
                                <div>{pro.priority}</div>
                                <div>{pro.duration}</div>
                                <div>{pro.start_date}</div>
                                <div>{pro.due_date}</div>
                                <div>{pro.status}</div>
                                <div>{pro.created_at}</div>
                                <div>
                                    <LinkBtn
                                        size="small"
                                        href={route("project.show", pro.id)}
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

AllProjects.layout = (page) => <Layout>{page}</Layout>;
export default AllProjects;
