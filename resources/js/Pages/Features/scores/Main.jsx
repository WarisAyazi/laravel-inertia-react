import AppLayout from "@/ui/AppLayout";
import Row from "@/ui/Row";
import ScoreFrom from "./ScoreForm";
import Heading from "@/ui/Heading";
import ScoreTable from "./ScoreTable";
import styled from "styled-components";
import SciScoreTable from "./SciScoreTable";
import LinkBtn from "@/ui/LinkBtn";
import MonographTable from "../monograph/MonographTable";

const StyledMain = styled.div`
    display: flex;
    flex-direction: column;
    gap: 5rem;
`;

const StyledBtn = styled.div`
    display: flex;
    gap: 2rem;
`;

function Main({ scores, student, id, teachers, times, subjects, monograph }) {
    const eng = scores.filter((x) => x.category == "English");
    const sci = scores.filter(
        (x) => x.category == "Science" || x.category == "Kankor",
    );

    return (
        <StyledMain>
            <Row type="horizontal">
                <Heading as="h1">{student.name}'s Score</Heading>

                <StyledBtn>
                    {!monograph[0] && (
                        <LinkBtn
                            size="medium"
                            variation="primary"
                            href={route("monograph.show", student.id)}
                        >
                            Monograph
                        </LinkBtn>
                    )}
                    <LinkBtn
                        size="medium"
                        variation="secondary"
                        href={route("students.show", student.id)}
                    >
                        Back
                    </LinkBtn>
                </StyledBtn>
            </Row>
            {monograph[0] && (
                <Row type="horizontal">
                    <MonographTable monograph={monograph} />
                </Row>
            )}
            <Row type="horizontal">
                <ScoreFrom
                    id={id}
                    student={student}
                    teachers={teachers}
                    times={times}
                    subjects={subjects}
                />
            </Row>
            <Row type="horizontal">
                <ScoreTable scores={eng} />
            </Row>
            <Row type="horizontal">
                <SciScoreTable sciScores={sci} />
            </Row>
        </StyledMain>
    );
}
Main.layout = (page) => <AppLayout>{page}</AppLayout>;

export default Main;
