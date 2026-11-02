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
function ScoreTable({ scores }) {
    return (
        <StyledFull>
            <Heading as="h2">Category: English</Heading>
            <Table columns=" 2fr 2fr 2fr 2fr 2fr 2fr 2fr  2fr 2fr">
                <Table.Header>
                    <div>Name</div>
                    <div>Subject </div>
                    <div>Semester</div>
                    <div>Chance</div>
                    <div>Score </div>
                    <div>Teacher </div>
                    <div>Time </div>
                    <div>Save At</div>
                    <div>Action</div>
                </Table.Header>
                {scores[0] === undefined ? (
                    <Center>
                        <p>Scores data could not be found!</p>
                    </Center>
                ) : (
                    <Table.Body
                        data={scores}
                        render={(s) => (
                            <Table.Row key={s.id}>
                                <div>{s.name}</div>
                                <div>{s.subject}</div>
                                <div>{s.semester}</div>
                                <div>{s.chance}</div>
                                <div>{s.score}</div>
                                <div>{s.teacher}</div>
                                <div>{s.time}</div>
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

export default ScoreTable;
