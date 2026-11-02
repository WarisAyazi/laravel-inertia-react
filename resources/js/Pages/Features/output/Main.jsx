import Row from "@/ui/Row";
import Heading from "@/ui/Heading";
import styled from "styled-components";
import LinkBtn from "@/ui/LinkBtn";
import OutputTable from "./OutputTable";
import Layout from "@/Layouts/layout/layout";
import Statistic from "./Statistic";

const StyledMain = styled.div`
    display: flex;
    flex-direction: column;
    gap: 5rem;
`;

const StyledBtn = styled.div`
    display: flex;
    gap: 2rem;
`;

function Main({ output, project, id }) {
    return (
        <StyledMain>
            <Row type="horizontal">
                <Heading as="h1">Outputs for {project.name},s Project</Heading>

                <StyledBtn>
                    <LinkBtn
                        size="medium"
                        variation="primary"
                        href={route("outputform", project.id)}
                    >
                        Add Output
                    </LinkBtn>
                    <LinkBtn
                        size="medium"
                        variation="secondary"
                        href={route("project.show", project.id)}
                    >
                        Back
                    </LinkBtn>
                </StyledBtn>
            </Row>

            <Row type="horizontal">
                <Statistic data={output} />
            </Row>

            <Row type="horizontal">
                <OutputTable output={output} />
            </Row>
        </StyledMain>
    );
}
Main.layout = (page) => <Layout>{page}</Layout>;

export default Main;
