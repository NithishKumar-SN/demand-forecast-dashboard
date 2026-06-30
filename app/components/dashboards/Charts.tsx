"use client";

import { useMemo } from "react";
import ReactECharts from "echarts-for-react";

interface ForecastRow {
    "Division Group": string;
    U_Division: string;
    U_Department: string;
    U_Section: string;
    Record_Count: string;

    A?: string;
    B?: string;
    C?: string;
    D?: string;
}

interface Props {
    rows: ForecastRow[];
}

export default function Charts({ rows }: Props) {
    /* --------------------------
        Department Bar Chart
    ---------------------------*/

    const getCount = (value: any) =>
        parseInt(String(value).replace(/,/g, ""), 10) || 0;

    const departmentBar = useMemo(() => {
        const map: Record<string, number> = {};

        rows.forEach((row) => {
            map[row.U_Department] =
                (map[row.U_Department] || 0) +
                getCount(row.Record_Count)
        });

        return {
            tooltip: {
                trigger: "axis",
            },

            grid: {
                left: 40,
                right: 20,
                bottom: 80,
                top: 30,
            },

            xAxis: {
                type: "category",
                data: Object.keys(map),

                axisLabel: {
                    rotate: 35,
                },
            },

            yAxis: {
                type: "value",
            },

            series: [
                {
                    type: "bar",
                    data: Object.values(map),
                    barWidth: "55%",

                    itemStyle: {
                        color: "#3b82f6",
                        borderRadius: [8, 8, 0, 0],
                    },
                },
            ],
        };
    }, [rows]);

    /* --------------------------
        Division Pie
    ---------------------------*/

    const divisionPie = useMemo(() => {
        const map: Record<string, number> = {};

        rows.forEach((row) => {
            map[row.U_Division] =
                (map[row.U_Division] || 0) +
                getCount(row.Record_Count);
        });

        return {
            tooltip: {
                trigger: "item",
            },

            legend: {
                bottom: 0,
            },

            series: [
                {
                    type: "pie",

                    radius: ["45%", "75%"],

                    data: Object.entries(map).map(([name, value]) => ({
                        name,
                        value,
                    })),

                    label: {
                        formatter: "{b}\n{d}%",
                    },
                },
            ],
        };
    }, [rows]);

    /* --------------------------
        Section Horizontal
    ---------------------------*/

    const sectionBar = useMemo(() => {
        const map: Record<string, number> = {};

        rows.forEach((row) => {
            map[row.U_Section] =
                (map[row.U_Section] || 0) +
                getCount(row.Record_Count);
        });

        const sorted = Object.entries(map)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10);

        return {
            tooltip: {
                trigger: "axis",
            },

            grid: {
                left: 120,
                right: 20,
                bottom: 20,
                top: 20,
            },

            xAxis: {
                type: "value",
            },

            yAxis: {
                type: "category",
                data: sorted.map((x) => x[0]),
            },

            series: [
                {
                    type: "bar",

                    data: sorted.map((x) => x[1]),

                    itemStyle: {
                        color: "#10b981",
                        borderRadius: 6,
                    },
                },
            ],
        };
    }, [rows]);

    const forecastChart = useMemo(() => {
        const bucketMap: Record<string, number> = {};

        const getCount = (value: any) =>
            parseInt(String(value).replace(/,/g, ""), 10) || 0;

        rows.forEach((row: any) => {
            const count = getCount(row.Record_Count);

            ["A", "B", "C", "D"].forEach((key) => {
                const bucket = row[key];

                if (!bucket) return;

                bucketMap[bucket] = (bucketMap[bucket] || 0) + count;
            });
        });

        return {
            tooltip: {
                trigger: "item",
                formatter: "{b}<br/>Count : {c}<br/>Share : {d}%"
            },

            legend: {
                orient: "vertical",
                right: 10,
                top: "center",
                icon: "circle",
                textStyle: {
                    fontSize: 13,
                },
            },

            color: [
                "#2563eb",
                "#10b981",
                "#f59e0b",
                "#ef4444",
                "#8b5cf6",
                "#06b6d4",
                "#ec4899",
                "#84cc16",
                "#f97316",
                "#14b8a6",
            ],

            series: [
                {
                    name: "Demand Bucket",

                    type: "pie",

                    radius: ["45%", "72%"],

                    center: ["38%", "50%"],

                    avoidLabelOverlap: true,

                    itemStyle: {
                        borderColor: "#fff",
                        borderWidth: 3,
                    },

                    label: {
                        show: true,
                        formatter: "{b}\n{d}%",
                        fontWeight: 600,
                    },

                    emphasis: {
                        scale: true,
                        scaleSize: 10,
                    },

                    data: Object.entries(bucketMap).map(
                        ([name, value]) => ({
                            name,
                            value,
                        })
                    ),
                },
            ],
        };
    }, [rows]);

    return (
        <div className="mt-8 grid gap-6 xl:grid-cols-2">

            {/* Department */}

            <div className="rounded-3xl bg-white shadow-lg border p-6">

                <h2 className="text-lg font-semibold mb-5">
                    Department Wise Record Count
                </h2>

                <ReactECharts
                    option={departmentBar}
                    style={{
                        height: 420,
                    }}
                />

            </div>

            {/* Division */}

            <div className="rounded-3xl bg-white shadow-lg border p-6">

                <h2 className="text-lg font-semibold mb-5">
                    Division Distribution
                </h2>

                <ReactECharts
                    option={divisionPie}
                    style={{
                        height: 420,
                    }}
                />

            </div>

            {/* Section */}

            <div className="rounded-3xl bg-white shadow-lg border p-6">

                <h2 className="text-lg font-semibold mb-5">
                    Top Sections
                </h2>

                <ReactECharts
                    option={sectionBar}
                    style={{
                        height: 420,
                    }}
                />

            </div>

            {/* Forecast */}

            <div className="rounded-3xl bg-white shadow-lg border p-6">

                <h2 className="text-lg font-semibold mb-5">
                    Forecast Values (A - D)
                </h2>

                <ReactECharts
                    option={forecastChart}
                    style={{
                        height: 420,
                    }}
                />

            </div>

        </div>
    );
}