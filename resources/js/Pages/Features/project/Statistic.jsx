import React, { useMemo } from "react";
import {
    ComposedChart,
    Area,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div
                style={{
                    backgroundColor: "#fff",
                    padding: "12px",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                    fontSize: "0.85rem",
                }}
            >
                <p
                    style={{
                        margin: "0 0 6px 0",
                        fontWeight: "bold",
                        color: "#475569",
                    }}
                >
                    📅 Time: {label}
                </p>
                {payload.map((item, idx) => (
                    <p
                        key={idx}
                        style={{
                            margin: "4px 0",
                            color: item.color,
                            fontWeight: 700,
                        }}
                    >
                        {item.name}: {Number(item.value).toLocaleString()} AFN
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

export default function Statistic({
    startDate,
    dueDate,
    outputs = [],
    incomes = [],
}) {
    if (!startDate || !dueDate) {
        return (
            <div style={{ padding: "20px", textAlign: "center" }}>
                Awaiting dates...
            </div>
        );
    }

    const chartData = useMemo(() => {
        const now = new Date();
        const start = new Date(startDate);
        const end = new Date(dueDate);

        // 1. Gather all unique timestamps where activity actually happened
        const timelineMap = {};

        // Parse separate incomes array
        incomes.forEach((inc) => {
            if (inc.income_date && inc.income_amount) {
                const d = new Date(inc.income_date);
                if (d <= now) {
                    const timeKey = d.toISOString();
                    if (!timelineMap[timeKey])
                        timelineMap[timeKey] = { income: 0, output: 0 };
                    timelineMap[timeKey].income += Number(inc.income_amount);
                }
            }
        });

        // Parse separate outputs array
        outputs.forEach((con) => {
            if (con.output_date && con.output_amount) {
                const d = new Date(con.output_date);
                if (d <= now) {
                    const timeKey = d.toISOString();
                    if (!timelineMap[timeKey])
                        timelineMap[timeKey] = { income: 0, output: 0 };
                    timelineMap[timeKey].output += Number(con.output_amount);
                }
            }
        });

        // 2. Sort all active timestamps chronologically
        const sortedTimes = Object.keys(timelineMap).sort(
            (a, b) => new Date(a) - new Date(b),
        );

        const result = [];
        let runningIncome = 0;
        let runningOutput = 0;

        // 3. Inject Start Boundary Node
        result.push({
            timestamp: start.getTime(),
            displayDate: new Date(start).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
            }),
            "Total Income": 0,
            "Total Output (Output)": 0,
        });

        // 4. Populate milestones with cumulative run rates
        sortedTimes.forEach((timeStr) => {
            const currentTxDate = new Date(timeStr);
            runningIncome += timelineMap[timeStr].income;
            runningOutput += timelineMap[timeStr].output;

            result.push({
                timestamp: currentTxDate.getTime(),
                displayDate: currentTxDate.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                }),
                "Total Income": runningIncome,
                "Total Output (Output)": runningOutput,
            });
        });

        // 5. Inject Due Date Boundary Node (stays flat out to future boundary)
        if (end > start) {
            result.push({
                timestamp: end.getTime(),
                displayDate: new Date(end).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                }),
                "Total Income": end > now ? null : runningIncome,
                "Total Output (Output)": end > now ? null : runningOutput,
            });
        }

        return result;
    }, [startDate, dueDate, outputs, incomes]);

    return (
        <div
            className="card"
            style={{
                width: "100%",
                padding: "24px",
                background: "#ffffff",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                fontFamily:
                    "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            }}
        >
            <div style={{ marginBottom: "20px" }}>
                <h2
                    style={{
                        margin: "0 0 4px 0",
                        fontSize: "1.3rem",
                        color: "#0f172a",
                        fontWeight: "600",
                    }}
                >
                    Project Horizon Cash Flow
                </h2>
                <p style={{ margin: 0, fontSize: "0.85rem", color: "#64748b" }}>
                    Full Lifespan:{" "}
                    <strong>{new Date(startDate).toLocaleDateString()}</strong>{" "}
                    to <strong>{new Date(dueDate).toLocaleDateString()}</strong>
                </p>
            </div>

            <div style={{ width: "100%", height: 350 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart
                        data={chartData}
                        margin={{ top: 10, right: 15, left: -10, bottom: 0 }}
                    >
                        <defs>
                            <linearGradient
                                id="incomeFlow"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="5%"
                                    stopColor="#10b981"
                                    stopOpacity={0.2}
                                />
                                <stop
                                    offset="95%"
                                    stopColor="#10b981"
                                    stopOpacity={0}
                                />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke="#f1f5f9"
                        />

                        <XAxis
                            dataKey="displayDate"
                            tickLine={false}
                            stroke="#94a3b8"
                            style={{ fontSize: "11px", fontWeight: 500 }}
                        />

                        <YAxis
                            tickLine={false}
                            axisLine={false}
                            stroke="#94a3b8"
                            unit=" AFN"
                            style={{ fontSize: "11px" }}
                            tickFormatter={(val) => val.toLocaleString()}
                        />

                        <Tooltip content={<CustomTooltip />} />
                        <Legend
                            verticalAlign="top"
                            height={36}
                            iconType="circle"
                        />

                        <Area
                            type="monotone"
                            dataKey="Total Income"
                            stroke="#10b981"
                            strokeWidth={3}
                            fillOpacity={1}
                            connectNulls={false}
                            fill="url(#incomeFlow)"
                        />

                        <Line
                            type="monotone"
                            dataKey="Total Output (Output)"
                            stroke="#ef4444"
                            strokeWidth={3}
                            connectNulls={false}
                            dot={(props) => {
                                const { cx, cy, payload } = props;
                                if (payload["Total Output (Output)"] === null)
                                    return null;
                                return (
                                    <circle
                                        cx={cx}
                                        cy={cy}
                                        r={4}
                                        stroke="#ef4444"
                                        strokeWidth={2}
                                        fill="#fff"
                                        key={cx}
                                    />
                                );
                            }}
                            activeDot={{ r: 6 }}
                        />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
