import React from "react";
import {
    PieChart,
    Pie,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

export default function Statistic({ data }) {
    // Return early if data is empty to prevent crashes
    if (!data || data.length === 0) {
        return (
            <div style={{ textAlign: "center", padding: "20px" }}>
                No data available
            </div>
        );
    }

    // 1. Merge values if the 'who' name is identical
    const mergedDataMap = data.reduce((acc, current) => {
        // Clean up string spacing and casing to avoid mismatches
        const key = current.who.trim();

        if (acc[key]) {
            acc[key].how_much += Number(current.how_much);
        } else {
            acc[key] = { who: key, how_much: Number(current.how_much) };
        }
        return acc;
    }, {});

    // Convert the merged object map back into an array for Recharts
    const processedData = Object.values(mergedDataMap);

    // 2. Calculate Total Income for the separate chart/card
    const totalIncome = processedData.reduce(
        (sum, item) => sum + item.how_much,
        0,
    );

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                width: "100%",
                fontFamily: "sans-serif",
            }}
        >
            {/* Top Widget: Separate Total Income Card */}
            <div
                className="card"
                style={{
                    width: "100%",
                    padding: "24px",
                    background:
                        "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                    borderRadius: "8px",
                    color: "#ffffff",
                    boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
                }}
            >
                <h3
                    style={{
                        margin: "0 0 8px 0",
                        fontSize: "1rem",
                        fontWeight: "normal",
                        opacity: 0.9,
                    }}
                >
                    Total Accumulated Income
                </h3>
                <div style={{ fontSize: "2.5rem", fontWeight: "bold" }}>
                    {totalIncome.toLocaleString()}{" "}
                    <span style={{ fontSize: "1.5rem", fontWeight: "normal" }}>
                        AF
                    </span>
                </div>
            </div>

            {/* Bottom Section: Side-by-Side Charts */}
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "20px",
                    width: "100%",
                }}
            >
                {/* Chart 1: Pie Chart (Proportions) */}
                <div
                    className="card"
                    style={{
                        flex: "1 1 450px",
                        height: 400,
                        padding: "20px",
                        background: "#fff",
                        borderRadius: "8px",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                    }}
                >
                    <h2
                        style={{
                            textAlign: "center",
                            margin: "0 0 20px 0",
                            fontSize: "1.25rem",
                            color: "#1e293b",
                        }}
                    >
                        Income Share (%)
                    </h2>
                    <ResponsiveContainer width="100%" height="85%">
                        <PieChart>
                            <Pie
                                data={processedData} // Using processed data
                                cx="50%"
                                cy="50%"
                                labelLine={true}
                                label={({ who, percent }) =>
                                    `${who} (${(percent * 100).toFixed(0)}%)`
                                }
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="how_much"
                                nameKey="who"
                            >
                                {processedData.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={COLORS[index % COLORS.length]}
                                    />
                                ))}
                            </Pie>
                            <Tooltip
                                formatter={(value) =>
                                    `${Number(value).toLocaleString()} AF`
                                }
                            />
                            <Legend
                                layout="horizontal"
                                verticalAlign="bottom"
                                align="center"
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* Chart 2: Bar Chart (Exact Comparison) */}
                <div
                    className="card"
                    style={{
                        flex: "1 1 450px",
                        height: 400,
                        padding: "20px",
                        background: "#fff",
                        borderRadius: "8px",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                    }}
                >
                    <h2
                        style={{
                            textAlign: "center",
                            margin: "0 0 20px 0",
                            fontSize: "1.25rem",
                            color: "#1e293b",
                        }}
                    >
                        Income Amounts (AF)
                    </h2>
                    <ResponsiveContainer width="100%" height="85%">
                        <BarChart
                            data={processedData} // Using processed data
                            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                        >
                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                                stroke="#f1f5f9"
                            />
                            <XAxis
                                dataKey="who"
                                tickLine={false}
                                stroke="#94a3b8"
                            />
                            <YAxis
                                tickLine={false}
                                axisLine={false}
                                unit=" AF"
                                stroke="#94a3b8"
                                tickFormatter={(val) => val.toLocaleString()}
                            />
                            <Tooltip
                                formatter={(value) =>
                                    `${Number(value).toLocaleString()} AF`
                                }
                            />
                            <Legend />
                            <Bar
                                dataKey="how_much"
                                name="Amount"
                                radius={[4, 4, 0, 0]}
                            >
                                {processedData.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={COLORS[index % COLORS.length]}
                                    />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
