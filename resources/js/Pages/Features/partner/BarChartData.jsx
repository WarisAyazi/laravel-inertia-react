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

export default function BarChartData({ data, main }) {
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
            acc[key].money_af += Number(current.money_af);
        } else {
            acc[key] = { who: key, money_af: Number(current.money_af) };
        }
        return acc;
    }, {});

    // Convert the merged object map back into an array for Recharts
    const processedData = Object.values(mergedDataMap);

    // 2. Calculate Total Income for the separate chart/card
    const totalIncome = processedData.reduce(
        (sum, item) => sum + item.money_af,
        0,
    );

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                gap: "2px",
                width: "100%",
                fontFamily: "sans-serif",
            }}
        >
            {/* Chart 2: Bar Chart (Exact Comparison) */}
            <div
                className="card"
                style={{
                    flex: "1 1 450px",
                    height: 300,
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
                    Amounts Af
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
                            dataKey="money_af"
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
    );
}
