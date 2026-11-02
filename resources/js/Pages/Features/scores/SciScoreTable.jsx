import Table from "@/ui/Table";
import LinkBtn from "@/ui/LinkBtn";

import styled from "styled-components";
import DeleteScoreForm from "./DeleteScoreForm";
import Heading from "@/ui/Heading";
import Row from "@/ui/Row";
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
function SciScoreTable({ sciScores }) {
    return (
        <StyledFull>
            <Heading as="h2">Category: Science and Kankor</Heading>
            <Table columns=" 2fr 2fr 2fr 2fr 2fr 2fr 2fr 2fr 2fr">
                <Table.Header>
                    <div>Name</div>
                    <div>Subject</div>
                    <div>Description</div>
                    <div>Scoree </div>
                    <div>Teacher </div>
                    <div>Time </div>
                    <div>Category </div>
                    <div>Save At</div>
                    <div>Action</div>
                </Table.Header>

                {sciScores[0] === undefined ? (
                    <Center>
                        <p>Scores data could not be found!</p>
                    </Center>
                ) : (
                    <Table.Body
                        data={sciScores}
                        render={(s) => (
                            <Table.Row key={s.id}>
                                <div>{s.name}</div>
                                <div>{s.subject}</div>
                                <div>{s.semester}</div>
                                <div>{s.score}</div>
                                <div>{s.teacher}</div>
                                <div>{s.time}</div>
                                <div>{s.category}</div>
                                <div>{s.created_at}</div>
                                <Items>
                                    <LinkBtn
                                        size="small"
                                        href={route("scores.edit", s.id)}
                                    >
                                        Edit
                                    </LinkBtn>
                                    <DeleteScoreForm id={s.id} />
                                </Items>
                            </Table.Row>
                        )}
                    ></Table.Body>
                )}
            </Table>
        </StyledFull>
    );
}

export default SciScoreTable;
