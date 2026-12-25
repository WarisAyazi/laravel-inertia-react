import Layout from "@/Layouts/layout/layout";
import Heading from "@/ui/Heading";
import Row from "@/ui/Row";
import React from "react";
import styled from "styled-components";
import LinkBtn from "@/ui/LinkBtn";
import AllPartnersTable from "../partner/AllPartnerTable";
import PieChartData from "../partner/Statistic";
import BarChartData from "../partner/BarChartData";

const StyledBtn = styled.div`
    display: flex;
    gap: 2rem;
`;

const StyledMain = styled.div`
    display: flex;
    flex-direction: column;
    gap: 5rem;
`;
function ProjectPartner({ mainPartners, subPartners, projectId }) {
    console.log(subPartners);
    return (
        <StyledMain>
            <Row type="horizontal">
                <Heading as="h1">Partners</Heading>

                <StyledBtn>
                    <LinkBtn
                        size="medium"
                        variation="primary"
                        href={route("createpartner", projectId)}
                    >
                        Add Sub Partner
                    </LinkBtn>
                    <LinkBtn
                        size="medium"
                        variation="secondary"
                        href={route("project.show", projectId)}
                    >
                        Back
                    </LinkBtn>
                </StyledBtn>
            </Row>

            <Row
                type="horizontal"
                style={{
                    display: "grid",
                    gridTemplateColumns: "4fr 2fr",
                    gap: "30px",
                    width: "100%",
                }}
            >
                <AllPartnersTable partners={subPartners} pid={projectId} />
                <BarChartData data={subPartners} main={true} />
            </Row>

            <Row
                type="horizontal"
                style={{
                    display: "grid",
                    gridTemplateColumns: "4fr 2fr",
                    gap: "30px",
                    width: "100%",
                }}
            >
                <AllPartnersTable partners={mainPartners} pid={projectId} />
                <PieChartData data={mainPartners} main={true} />
            </Row>
        </StyledMain>
    );
}

ProjectPartner.layout = (page) => <Layout>{page}</Layout>;
export default ProjectPartner;
