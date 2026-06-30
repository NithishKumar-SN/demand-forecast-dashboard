"use client";

import { useEffect, useMemo, useState } from "react";
import TableGrid from "./components/dashboards/TableGrid";
import DashboardHeader from "./components/dashboards/DashboardHeader";
import FilterPanel from "./components/dashboards/FilterPanel";
import KPICards from "./components/dashboards/KPICards";
import Charts from "./components/dashboards/Charts";

export interface ForecastRow {
    "Division Group": string;
    U_Division: string;
    U_Department: string;
    U_Section: string;
    "Attirbute1  Name"?: string;
    "Attribute 1 Value"?: string;
    "Attirbute 2  Name"?: string;
    "Attribute 2 Value"?: string;

    Record_Count: string;

    A?: string;
    B?: string;
    C?: string;
    D?: string;
}

export default function Dashboard() {
    const [rows, setRows] = useState<ForecastRow[]>([]);

    const [divisionGroup, setDivisionGroup] = useState("");
    const [division, setDivision] = useState("");
    const [department, setDepartment] = useState("");
    const [section, setSection] = useState("");

    useEffect(() => {
        const loadData = async () => {
            const res = await fetch("/api/forecast");
            const data = await res.json();

            console.log("First Row:");
            console.log(data[0]);

            console.log(data[0].Record_Count);
            console.log(data[0].A);
            console.log(data[0].B);
            console.log(data[0].C);
            console.log(data[0].D);

            setRows(data);
        };

        loadData();
    }, []);

    /* -----------------------------
       Dropdown Values
    ------------------------------*/

    const divisionGroups = useMemo(
        () => [...new Set(rows.map((r) => r["Division Group"]))],
        [rows]
    );

    const divisions = useMemo(() => {
        return [
            ...new Set(
                rows
                    .filter(
                        (r) =>
                            !divisionGroup ||
                            r["Division Group"] === divisionGroup
                    )
                    .map((r) => r.U_Division)
            ),
        ];
    }, [rows, divisionGroup]);

    const departments = useMemo(() => {
        return [
            ...new Set(
                rows
                    .filter(
                        (r) =>
                            (!divisionGroup ||
                                r["Division Group"] === divisionGroup) &&
                            (!division || r.U_Division === division)
                    )
                    .map((r) => r.U_Department)
            ),
        ];
    }, [rows, divisionGroup, division]);

    const sections = useMemo(() => {
        return [
            ...new Set(
                rows
                    .filter(
                        (r) =>
                            (!divisionGroup ||
                                r["Division Group"] === divisionGroup) &&
                            (!division || r.U_Division === division) &&
                            (!department ||
                                r.U_Department === department)
                    )
                    .map((r) => r.U_Section)
            ),
        ];
    }, [rows, divisionGroup, division, department]);

    /* -----------------------------
       Filtered Data
    ------------------------------*/

    const filteredRows = useMemo(() => {
        return rows.filter((r) => {
            return (
                (!divisionGroup ||
                    r["Division Group"] === divisionGroup) &&
                (!division || r.U_Division === division) &&
                (!department || r.U_Department === department) &&
                (!section || r.U_Section === section)
            );
        });
    }, [
        rows,
        divisionGroup,
        division,
        department,
        section,
    ]);

    /* -----------------------------
       KPI
    ------------------------------*/

    const totalRecords = filteredRows.reduce((sum, row: any) => {
        const value = parseInt(
            String(row.Record_Count).replace(/,/g, "").trim(),
            10
        );

        return sum + (Number.isNaN(value) ? 0 : value);
    }, 0);

    const totalDivisions = new Set(
        filteredRows.map((r) => r.U_Division)
    ).size;

    const totalDepartments = new Set(
        filteredRows.map((r) => r.U_Department)
    ).size;

    const totalSections = new Set(
        filteredRows.map((r) => r.U_Section)
    ).size;

    /* -----------------------------
       Clear Filters
    ------------------------------*/

    const clearFilters = () => {
        setDivisionGroup("");
        setDivision("");
        setDepartment("");
        setSection("");
    };

    return (
        <main className="min-h-screen bg-slate-100">

            <DashboardHeader />

            <div className="mx-auto max-w-7xl px-8 pb-10">

                <FilterPanel
                    divisionGroups={divisionGroups}
                    divisions={divisions}
                    departments={departments}
                    sections={sections}
                    divisionGroup={divisionGroup}
                    division={division}
                    department={department}
                    section={section}
                    setDivisionGroup={setDivisionGroup}
                    setDivision={setDivision}
                    setDepartment={setDepartment}
                    setSection={setSection}
                    clearFilters={clearFilters}
                />

                <KPICards
                    totalRecords={totalRecords}
                    totalDivisions={totalDivisions}
                    totalDepartments={totalDepartments}
                    totalSections={totalSections}
                />

                <Charts rows={filteredRows} />

                <TableGrid rows={filteredRows} />

            </div>

        </main>
    );
}