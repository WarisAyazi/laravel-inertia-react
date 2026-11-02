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

export default function PieChartData({ data, main }) {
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
        const key = current.name.trim();

        if (acc[key]) {
            acc[key].share += Number(current.share);
        } else {
            acc[key] = { who: key, share: Number(current.share) };
        }
        return acc;
    }, {});

    // Convert the merged object map back into an array for Recharts
    const processedData = Object.values(mergedDataMap);

    // 2. Calculate Total Income for the separate chart/card
    const totalIncome = processedData.reduce(
        (sum, item) => sum + item.share,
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
                        Share (%)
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
                                dataKey="share"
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
            </div>
        </div>
    );
}
