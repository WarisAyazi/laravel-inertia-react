import React from "react";
import styled from "styled-components";
import Heading from "@/ui/Heading";
import Row from "@/ui/Row";
import Table from "@/ui/Table";
import { formatCurrency } from "@/utils/helpers";

const Center = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 3rem 1rem;
`;

/* Grand total banner at the very top */
const GrandTotal = styled.div`
    display: flex;
    gap: 3rem;
    justify-content: flex-end;
    padding: 1rem 2rem;
    margin-bottom: 1rem;
    background: #0f172a;
    color: #fff;
    border-radius: 8px;
    font-size: 1.6rem;
    font-weight: 900;
    letter-spacing: 1px;

    span {
        color: #38bdf8;
    }
`;

/* Subtotal row after each project group */
const SubtotalRow = styled.div`
    background: #e0f2fe !important;
    font-weight: 800;
    border-top: 2px solid #7dd3fc;
    border-bottom: 2px solid #7dd3fc;
    display: flex;
    justify-content: center;
    td {
        color: #0c4a6e;
        font-size: 1.3rem;
        padding: 0.9rem 1rem;
    }
`;

const Td = styled.td`
    padding: 0.8rem 1rem;
    color: #334155;
    border-bottom: 1px solid #f1f5f9;
`;

const Tr = styled.tr`
    transition: background 0.2s;

    &:hover {
        background: #f8fafc;
    }

    &:nth-child(even) {
        background: #fafbfc;
    }
`;

export default function IncomeMoney({ incomes = [] }) {
    /* ---------- 1. Grand totals (whole dataset) ---------- */
    const grandAf = incomes.reduce(
        (sum, e) => sum + parseFloat(e.money_af || 0),
        0,
    );
    const grandUs = incomes.reduce(
        (sum, e) => sum + parseFloat(e.money_us || 0),
        0,
    );

    /* ---------- 2. Group rows by pro_id, preserving order ---------- */
    const grouped = incomes.reduce((acc, inc) => {
        const key = inc.pro_id;
        if (!acc[key]) acc[key] = [];
        acc[key].push(inc);
        return acc;
    }, {});

    /* ---------- 3. Compute subtotal per group ---------- */
    const groups = Object.entries(grouped)
        .reverse()
        .map(([proId, rows]) => {
            const subAf = rows.reduce(
                (s, r) => s + parseFloat(r.money_af || 0),
                0,
            );
            const subUs = rows.reduce(
                (s, r) => s + parseFloat(r.money_us || 0),
                0,
            );
            // const rowss = rows.reverse(a);
            return { proId, rows, subAf, subUs };
        });

    let num = 1;
    const colCount = 9; // number of columns in the table

    return (
        <div>
            <Heading as="h2">Income Money</Heading>

            {/* ====== OVERALL TOTAL AT THE TOP ====== */}
            <GrandTotal>
                <div>
                    Total Afghani: <span>{formatCurrency(grandAf)} Af</span>
                </div>
                <div>
                    Total Dollar: <span>{formatCurrency(grandUs)} $</span>
                </div>
            </GrandTotal>

            <Row type="horizontal">
                <Table columns={"1fr 1fr 1fr 3fr 2fr 2fr 2fr 2fr 3fr"}>
                    <Table.Header>
                        <div>#</div>
                        <div>Project ID</div>
                        <div>Income ID</div>
                        <div>Project Name</div>
                        <div>Project Task</div>
                        <div>Afghani</div>
                        <div>Rate</div>
                        <div>Dollar</div>
                        <div>Partnership Date</div>
                    </Table.Header>

                    {incomes.length === 0 ? (
                        <Center>
                            <p>No data could be found</p>
                        </Center>
                    ) : (
                        <Table.Body
                            data={groups}
                            render={(group) => (
                                <React.Fragment key={group.proId}>
                                    {/* ----- rows for this project ----- */}
                                    {group.rows.map((inc) => (
                                        <Table.Row key={inc.id}>
                                            <div>{num++}</div>
                                            <div>{inc.pro_id}</div>
                                            <div>{inc.id}</div>
                                            <div>{inc.pro_name}</div>
                                            <div>{inc.pro_task}</div>
                                            <div>
                                                {formatCurrency(inc.money_af)}{" "}
                                                Af
                                            </div>
                                            <div>
                                                {formatCurrency(inc.rate)}
                                            </div>
                                            <div>
                                                {formatCurrency(inc.money_us)} $
                                            </div>
                                            <div>{inc.created_at}</div>
                                        </Table.Row>
                                    ))}

                                    {/* ----- subtotal row for this project ----- */}
                                    <SubtotalRow>
                                        <Td colSpan={colCount}>
                                            Subtotal for Project "
                                            {group.rows[0].pro_name}" with ID
                                            number of "{group.proId}"{" "}
                                            {"  --->  "}
                                            {formatCurrency(group.subAf)} Af
                                            &nbsp;|&nbsp;
                                            {formatCurrency(group.subUs)} $
                                        </Td>
                                    </SubtotalRow>
                                </React.Fragment>
                            )}
                        />
                    )}
                </Table>
            </Row>
        </div>
    );
}
