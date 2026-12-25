import Row from "@/ui/Row";
import React from "react";
import ProjectTable from "./ProjectTable";
import Heading from "@/ui/Heading";
import { Head } from "@inertiajs/react";
import Layout from "@/Layouts/layout/layout";
import styled from "styled-components";
import LinkBtn from "@/ui/LinkBtn";
import Statistic from "./Statistic";
import StatisticIncome from "../income/Statistic";
import StatisticOutput from "../output/Statistic";

const StyledBtn = styled.div`
    display: flex;
    gap: 2rem;
`;
const StyledMain = styled.div`
    display: flex;
    flex-direction: column;
    gap: 5rem;
`;

function Project({ project, incomes, outputs, income, output }) {
    return (
        <StyledMain>
            <Head title={project.name} />

            <Row type="horizontal">
                <Heading as="h1">{project.name} </Heading>
                <StyledBtn>
                    <LinkBtn size="medium" href={route("result", project.id)}>
                        Result
                    </LinkBtn>
                    <LinkBtn
                        size="medium"
                        href={route("diary.show", project.id)}
                    >
                        Project Diary
                    </LinkBtn>
                    <LinkBtn
                        size="medium"
                        href={route("showpartner", project.id)}
                    >
                        Partner
                    </LinkBtn>
                    <LinkBtn
                        size="medium"
                        href={route("output.show", project.id)}
                    >
                        Output
                    </LinkBtn>
                    <LinkBtn
                        size="medium"
                        href={route("income.show", project.id)}
                    >
                        Income
                    </LinkBtn>

                    <LinkBtn
                        size="medium"
                        variation="secondary"
                        href={route("project.index")}
                    >
                        Back
                    </LinkBtn>
                </StyledBtn>
            </Row>
            <Row type="horizontal">
                <ProjectTable projects={project} />
            </Row>
            <Row type="horizontal">
                <Statistic
                    startDate={project.start_date}
                    dueDate={project.due_date}
                    outputs={outputs}
                    incomes={incomes}
                />
            </Row>
            <Row type="statistic">
                <StatisticIncome data={income} />

                <StatisticOutput data={output} />
            </Row>
        </StyledMain>
    );
}

Project.layout = (page) => <Layout>{page}</Layout>;
export default Project;
