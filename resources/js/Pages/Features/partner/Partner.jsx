import Row from "@/ui/Row";
import React from "react";
import { Head } from "@inertiajs/react";
import Layout from "@/Layouts/layout/layout";
import styled from "styled-components";
import PartnerTable from "./PartnerTable";
import Heading from "@/ui/Heading";
import IncomeMoney from "./IncomeMoney";
import OutputMoney from "./OutputMoney";
import ProjectPartner from "./ProjectPartner";

const StyledBtn = styled.div`
    display: flex;
    gap: 2rem;
`;
const StyledMain = styled.div`
    display: flex;
    flex-direction: column;
    gap: 5rem;
`;

function Partner({ partner, incomes, outputs, projectPartner }) {
    return (
        <StyledMain>
            <Head title={partner.name} />
            <Row type="horizontal">
                <Heading as="h1">{partner.name} </Heading>
            </Row>
            <Row type="horizontal">
                <PartnerTable partner={partner} />
            </Row>

            <Row type="horizontal">
                <ProjectPartner projectPartner={projectPartner} />
            </Row>
            <Row type="horizontal">
                <IncomeMoney incomes={incomes} />
            </Row>
            <Row type="horizontal">
                <OutputMoney outputs={outputs} />
            </Row>
        </StyledMain>
    );
}

Partner.layout = (page) => <Layout>{page}</Layout>;
export default Partner;
