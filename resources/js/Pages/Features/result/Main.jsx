import { useMemo, useState } from "react";
import Heading from "@/ui/Heading";
import styled from "styled-components";
import Layout from "@/Layouts/layout/layout";
import { formatCurrency } from "@/utils/helpers";

/* ------------------------------------------------------------------ */
/*  ⚙️  Field names match your Laravel controller output               */
/* ------------------------------------------------------------------ */
const CONFIG = {
    mainIdField: "id",
    mainNameField: "name",
    mainLastField: "last",
    mainShareField: "share",

    subIdField: "id",
    subNameField: "name",
    subLastField: "last",
    subMoneyAfField: "money_af",
    subMoneyUsField: "money_us",

    incomeAfField: "money_af",
    incomeUsField: "money_us",
    outputAfField: "money_af",
    outputUsField: "money_us",
};

/* ------------------------------------------------------------------ */
/*  Styled (unchanged from previous version)                          */
/* ------------------------------------------------------------------ */
const StyledMain = styled.div`
    display: flex;
    flex-direction: column;
    gap: 3rem;
`;
const Card = styled.div`
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 2rem;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
`;
const InputRow = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
    max-width: 800px;
`;
const InputWrap = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.6rem;

    label {
        font-weight: 700;
        color: #334155;
        font-size: 1.4rem;
    }
    .optional {
        font-size: 1.1rem;
        color: #94a3b8;
        font-weight: 500;
    }
    input {
        padding: 1rem 1.4rem;
        font-size: 1.6rem;
        border: 2px solid #cbd5e1;
        border-radius: 8px;
        outline: none;
        transition: border 0.2s;
        &:focus {
            border-color: #0ea5e9;
        }
    }
`;
const SummaryGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1.5rem;
    margin-top: 1.5rem;
`;
const Stat = styled.div`
    background: ${({ $tone }) =>
        $tone === "bad" ? "#fef2f2" : $tone === "good" ? "#f0fdf4" : "#f8fafc"};
    border: 1px solid
        ${({ $tone }) =>
            $tone === "bad"
                ? "#fecaca"
                : $tone === "good"
                  ? "#bbf7d0"
                  : "#e2e8f0"};
    border-radius: 10px;
    padding: 1.4rem 1.6rem;
    .label {
        font-size: 1.2rem;
        color: #64748b;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        font-weight: 700;
    }
    .value {
        font-size: 2rem;
        font-weight: 900;
        color: #0f172a;
        margin-top: 0.4rem;
    }
    .hint {
        font-size: 1.2rem;
        margin-top: 0.4rem;
        color: ${({ $tone }) => ($tone === "bad" ? "#b91c1c" : "#15803d")};
        font-weight: 600;
    }
`;
const SectionTitle = styled.h3`
    font-size: 1.8rem;
    font-weight: 800;
    color: #0f172a;
    margin-bottom: 1rem;
    border-left: 4px solid #0ea5e9;
    padding-left: 1rem;
`;
const StyledTable = styled.table`
    width: 100%;
    border-collapse: collapse;
    font-size: 1.4rem;
    th,
    td {
        text-align: left;
        padding: 1rem 1.2rem;
        border-bottom: 1px solid #f1f5f9;
    }
    th {
        background: #f8fafc;
        font-weight: 800;
        color: #475569;
        text-transform: uppercase;
        font-size: 1.2rem;
        letter-spacing: 0.5px;
    }
    tbody tr:hover {
        background: #f8fafc;
    }
    tfoot td {
        font-weight: 900;
        font-size: 1.5rem;
        background: #f0f9ff;
        border-top: 2px solid #0ea5e9;
        color: #0c4a6e;
    }
`;
const Badge = styled.span`
    display: inline-block;
    padding: 0.2rem 0.8rem;
    border-radius: 999px;
    font-size: 1.1rem;
    font-weight: 800;
    background: ${({ $type }) =>
        $type === "main" ? "#dbeafe" : $type === "sub" ? "#fef3c7" : "#dcfce7"};
    color: ${({ $type }) =>
        $type === "main" ? "#1e40af" : $type === "sub" ? "#92400e" : "#166534"};
    margin-right: 0.4rem;
`;

/* ------------------------------------------------------------------ */
/*  Helpers                                                           */
/* ------------------------------------------------------------------ */
const num = (v) => {
    const n = parseFloat(v);
    return isNaN(n) ? 0 : n;
};
const fullName = (p) => {
    if (!p) return "—";
    return [p.name, p.last].filter(Boolean).join(" ") || `#${p.id}`;
};

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */
function Main({
    incomes = [],
    outputs = [],
    mainPartners = [],
    subPartners = [],
}) {
    const [afAmount, setAfAmount] = useState("");
    const [usAmount, setUsAmount] = useState("");

    /* ---- totals from real data ---- */
    const totalIncomeAf = useMemo(
        () => incomes.reduce((s, i) => s + num(i[CONFIG.incomeAfField]), 0),
        [incomes],
    );
    const totalIncomeUs = useMemo(
        () => incomes.reduce((s, i) => s + num(i[CONFIG.incomeUsField]), 0),
        [incomes],
    );
    const totalOutputAf = useMemo(
        () => outputs.reduce((s, o) => s + num(o[CONFIG.outputAfField]), 0),
        [outputs],
    );
    const totalOutputUs = useMemo(
        () => outputs.reduce((s, o) => s + num(o[CONFIG.outputUsField]), 0),
        [outputs],
    );

    const enteredAf = num(afAmount);
    const enteredUs = num(usAmount);
    const hasAf = enteredAf > 0;
    const hasUs = enteredUs > 0;

    const halfShareAf = hasAf ? enteredAf / 2 : 0;
    const halfShareUs = hasUs ? enteredUs / 2 : 0;
    const halfTakerAf = hasAf ? enteredAf / 2 : 0;
    const halfTakerUs = hasUs ? enteredUs / 2 : 0;

    /* ---- 1st half: main partners by share ---- */
    const totalShare = useMemo(
        () =>
            mainPartners.reduce((s, p) => s + num(p[CONFIG.mainShareField]), 0),
        [mainPartners],
    );

    const shareDist = useMemo(() => {
        if (totalShare <= 0) return [];
        return mainPartners.map((p) => {
            const shareVal = num(p[CONFIG.mainShareField]);
            const pct = shareVal / totalShare;
            return {
                id: p[CONFIG.mainIdField],
                name: fullName(p),
                share: shareVal,
                percent: pct * 100,
                amountAf: halfShareAf * pct,
                amountUs: halfShareUs * pct,
            };
        });
    }, [mainPartners, totalShare, halfShareAf, halfShareUs]);

    /* ---- 2nd half: AGGREGATE sub partners by partner_id first ---- */
    const aggregatedSubPartners = useMemo(() => {
        const map = new Map();
        subPartners.forEach((p) => {
            const id = p[CONFIG.subIdField];
            const af = num(p[CONFIG.subMoneyAfField]);
            const us = num(p[CONFIG.subMoneyUsField]);
            if (!map.has(id)) {
                map.set(id, {
                    id,
                    name: fullName(p),
                    moneyAf: 0,
                    moneyUs: 0,
                });
            }
            const row = map.get(id);
            row.moneyAf += af;
            row.moneyUs += us;
        });
        return [...map.values()];
    }, [subPartners]);

    const totalSubAf = useMemo(
        () => aggregatedSubPartners.reduce((s, p) => s + p.moneyAf, 0),
        [aggregatedSubPartners],
    );
    const totalSubUs = useMemo(
        () => aggregatedSubPartners.reduce((s, p) => s + p.moneyUs, 0),
        [aggregatedSubPartners],
    );

    const takerDist = useMemo(() => {
        return aggregatedSubPartners.map((p) => {
            const afVal = p.moneyAf;
            const usVal = p.moneyUs;
            const pctAf = totalSubAf > 0 ? afVal / totalSubAf : 0;
            const pctUs = totalSubUs > 0 ? usVal / totalSubUs : 0;
            return {
                id: p.id,
                name: p.name,
                moneyAf: afVal,
                moneyUs: usVal,
                percentAf: pctAf * 100,
                percentUs: pctUs * 100,
                amountAf: halfTakerAf * pctAf,
                amountUs: halfTakerUs * pctUs,
            };
        });
    }, [
        aggregatedSubPartners,
        totalSubAf,
        totalSubUs,
        halfTakerAf,
        halfTakerUs,
    ]);

    /* ---- COMBINE by partner id ---- */
    const combined = useMemo(() => {
        const map = new Map();
        const getOrCreate = (id, name) => {
            if (!map.has(id)) {
                map.set(id, {
                    id,
                    name,
                    share: 0,
                    sharePercent: 0,
                    fromShareAf: 0,
                    fromShareUs: 0,
                    moneyAf: 0,
                    moneyUs: 0,
                    fromTakerAf: 0,
                    fromTakerUs: 0,
                    isMain: false,
                    isSub: false,
                });
            }
            return map.get(id);
        };

        shareDist.forEach((d) => {
            const row = getOrCreate(d.id, d.name);
            row.isMain = true;
            row.share = d.share;
            row.sharePercent = d.percent;
            row.fromShareAf = d.amountAf;
            row.fromShareUs = d.amountUs;
        });

        takerDist.forEach((d) => {
            const row = getOrCreate(d.id, d.name);
            row.isSub = true;
            row.moneyAf = d.moneyAf;
            row.moneyUs = d.moneyUs;
            row.fromTakerAf = d.amountAf;
            row.fromTakerUs = d.amountUs;
        });

        return [...map.values()].map((r) => ({
            ...r,
            totalAf: r.fromShareAf + r.fromTakerAf,
            totalUs: r.fromShareUs + r.fromTakerUs,
        }));
    }, [shareDist, takerDist]);

    const grandAf = combined.reduce((s, r) => s + r.totalAf, 0);
    const grandUs = combined.reduce((s, r) => s + r.totalUs, 0);

    /* ---- comparisons ---- */
    const incomeDiffAf = enteredAf - totalIncomeAf;
    const incomeDiffUs = enteredUs - totalIncomeUs;
    const outputDiffAf = enteredAf - totalOutputAf;
    const outputDiffUs = enteredUs - totalOutputUs;

    return (
        <StyledMain>
            <Heading as="h2">Profit Distribution Calculator</Heading>

            {/* INPUTS */}
            <Card>
                <SectionTitle>
                    Enter amount to distribute (optional)
                </SectionTitle>
                <InputRow>
                    <InputWrap>
                        <label htmlFor="af">
                            Afghani (Af){" "}
                            <span className="optional">— optional</span>
                        </label>
                        <input
                            id="af"
                            type="number"
                            min="0"
                            placeholder="Leave empty to skip Af"
                            value={afAmount}
                            onChange={(e) => setAfAmount(e.target.value)}
                        />
                    </InputWrap>
                    <InputWrap>
                        <label htmlFor="us">
                            Dollar ($){" "}
                            <span className="optional">— optional</span>
                        </label>
                        <input
                            id="us"
                            type="number"
                            min="0"
                            placeholder="Leave empty to skip $"
                            value={usAmount}
                            onChange={(e) => setUsAmount(e.target.value)}
                        />
                    </InputWrap>
                </InputRow>
            </Card>

            {/* COMPARISON */}
            <Card>
                <SectionTitle>Comparison with Income & Output</SectionTitle>
                <SummaryGrid>
                    <Stat>
                        <div className="label">Entered</div>
                        {hasAf && (
                            <div className="value">
                                {formatCurrency(enteredAf)} Af
                            </div>
                        )}
                        {hasUs && (
                            <div className="value">
                                {formatCurrency(enteredUs)} $
                            </div>
                        )}
                        {!hasAf && !hasUs && <div className="value">—</div>}
                    </Stat>

                    <Stat
                        $tone={
                            (!hasAf || incomeDiffAf >= 0) &&
                            (!hasUs || incomeDiffUs >= 0)
                                ? "good"
                                : "bad"
                        }
                    >
                        <div className="label">Total Income</div>
                        {hasAf && (
                            <div className="value">
                                {formatCurrency(totalIncomeAf)} Af
                            </div>
                        )}
                        {hasUs && (
                            <div className="value">
                                {formatCurrency(totalIncomeUs)} $
                            </div>
                        )}
                        <div className="hint">
                            {hasAf && (
                                <>
                                    Af: {incomeDiffAf >= 0 ? "+" : "-"}
                                    {formatCurrency(Math.abs(incomeDiffAf))}
                                </>
                            )}
                            {hasAf && hasUs && " · "}
                            {hasUs && (
                                <>
                                    $: {incomeDiffUs >= 0 ? "+" : "-"}
                                    {formatCurrency(Math.abs(incomeDiffUs))}
                                </>
                            )}
                        </div>
                    </Stat>

                    <Stat
                        $tone={
                            (!hasAf || outputDiffAf >= 0) &&
                            (!hasUs || outputDiffUs >= 0)
                                ? "good"
                                : "bad"
                        }
                    >
                        <div className="label">Total Output</div>
                        {hasAf && (
                            <div className="value">
                                {formatCurrency(totalOutputAf)} Af
                            </div>
                        )}
                        {hasUs && (
                            <div className="value">
                                {formatCurrency(totalOutputUs)} $
                            </div>
                        )}
                        <div className="hint">
                            {hasAf && (
                                <>
                                    Af: {outputDiffAf >= 0 ? "+" : "-"}
                                    {formatCurrency(Math.abs(outputDiffAf))}
                                </>
                            )}
                            {hasAf && hasUs && " · "}
                            {hasUs && (
                                <>
                                    $: {outputDiffUs >= 0 ? "+" : "-"}
                                    {formatCurrency(Math.abs(outputDiffUs))}
                                </>
                            )}
                        </div>
                    </Stat>
                </SummaryGrid>
            </Card>

            {/* MAIN PARTNERS */}
            {totalShare > 0 && (hasAf || hasUs) && (
                <Card>
                    <SectionTitle>
                        First 50% → Main Partners (by share)
                    </SectionTitle>
                    <StyledTable>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Partner</th>
                                <th>Share %</th>
                                <th>Effective %</th>
                                {hasAf && <th>Af Amount</th>}
                                {hasUs && <th>$ Amount</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {shareDist.map((p, idx) => (
                                <tr key={p.id}>
                                    <td>{idx + 1}</td>
                                    <td>{p.name}</td>
                                    <td>{p.share}%</td>
                                    <td>{p.percent.toFixed(2)}%</td>
                                    {hasAf && (
                                        <td>{formatCurrency(p.amountAf)}</td>
                                    )}
                                    {hasUs && (
                                        <td>{formatCurrency(p.amountUs)}</td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colSpan={4}>Total</td>
                                {hasAf && (
                                    <td>{formatCurrency(halfShareAf)}</td>
                                )}
                                {hasUs && (
                                    <td>{formatCurrency(halfShareUs)}</td>
                                )}
                            </tr>
                        </tfoot>
                    </StyledTable>
                </Card>
            )}

            {/* SUB PARTNERS — now one row per partner (aggregated) */}
            {takerDist.length > 0 && (hasAf || hasUs) && (
                <Card>
                    <SectionTitle>
                        Second 50% → Sub Partners (money summed per partner)
                    </SectionTitle>
                    <StyledTable>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>ID</th>
                                <th>Partner</th>
                                {hasAf && (
                                    <>
                                        <th>Money Af</th>
                                        <th>Eff. % Af</th>
                                        <th>Af Amount</th>
                                    </>
                                )}
                                {hasUs && (
                                    <>
                                        <th>Money $</th>
                                        <th>Eff. % $</th>
                                        <th>$ Amount</th>
                                    </>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {takerDist.map((p, idx) => (
                                <tr key={p.id}>
                                    <td>{idx + 1}</td>
                                    <td>{p.id}</td>
                                    <td>{p.name}</td>
                                    {hasAf && (
                                        <>
                                            <td>{formatCurrency(p.moneyAf)}</td>
                                            <td>{p.percentAf.toFixed(2)}%</td>
                                            <td>
                                                {formatCurrency(p.amountAf)}
                                            </td>
                                        </>
                                    )}
                                    {hasUs && (
                                        <>
                                            <td>{formatCurrency(p.moneyUs)}</td>
                                            <td>{p.percentUs.toFixed(2)}%</td>
                                            <td>
                                                {formatCurrency(p.amountUs)}
                                            </td>
                                        </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td
                                    colSpan={
                                        3 + (hasAf ? 2 : 0) + (hasUs ? 2 : 0)
                                    }
                                >
                                    Total
                                </td>
                                {hasAf && (
                                    <td>{formatCurrency(halfTakerAf)}</td>
                                )}
                                {hasUs && (
                                    <td>{formatCurrency(halfTakerUs)}</td>
                                )}
                            </tr>
                        </tfoot>
                    </StyledTable>
                </Card>
            )}

            {/* COMBINED */}
            <Card>
                <SectionTitle>
                    Combined Benefit Per Partner (matched by partner id)
                </SectionTitle>
                {combined.length === 0 ? (
                    <p>No partners available.</p>
                ) : (
                    <StyledTable>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>ID</th>
                                <th>Partner</th>
                                <th>Role</th>
                                {hasAf && (
                                    <>
                                        <th>From Share Af</th>
                                        <th>From Money Af</th>
                                        <th>Total Af</th>
                                    </>
                                )}
                                {hasUs && (
                                    <>
                                        <th>From Share $</th>
                                        <th>From Money $</th>
                                        <th>Total $</th>
                                    </>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {combined.map((r, idx) => (
                                <tr key={r.id}>
                                    <td>{idx + 1}</td>
                                    <td>{r.id}</td>
                                    <td>{r.name}</td>
                                    <td>
                                        {r.isMain && (
                                            <Badge $type="main">Main</Badge>
                                        )}
                                        {r.isSub && (
                                            <Badge $type="sub">Sub</Badge>
                                        )}
                                        {r.isMain && r.isSub && (
                                            <Badge $type="both">Both</Badge>
                                        )}
                                    </td>
                                    {hasAf && (
                                        <>
                                            <td>
                                                {formatCurrency(r.fromShareAf)}
                                            </td>
                                            <td>
                                                {formatCurrency(r.fromTakerAf)}
                                            </td>
                                            <td>
                                                <strong>
                                                    {formatCurrency(r.totalAf)}
                                                </strong>
                                            </td>
                                        </>
                                    )}
                                    {hasUs && (
                                        <>
                                            <td>
                                                {formatCurrency(r.fromShareUs)}
                                            </td>
                                            <td>
                                                {formatCurrency(r.fromTakerUs)}
                                            </td>
                                            <td>
                                                <strong>
                                                    {formatCurrency(r.totalUs)}
                                                </strong>
                                            </td>
                                        </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colSpan={4}>Grand Total</td>
                                {hasAf && (
                                    <td
                                        colSpan={3}
                                        style={{ fontSize: "1.6rem" }}
                                    >
                                        {formatCurrency(grandAf)} Af
                                    </td>
                                )}
                                {hasUs && (
                                    <td
                                        colSpan={3}
                                        style={{ fontSize: "1.6rem" }}
                                    >
                                        {formatCurrency(grandUs)} $
                                    </td>
                                )}
                            </tr>
                        </tfoot>
                    </StyledTable>
                )}
            </Card>
        </StyledMain>
    );
}

Main.layout = (page) => <Layout>{page}</Layout>;

export default Main;
