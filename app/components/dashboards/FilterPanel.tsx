"use client";

import { Filter, RotateCcw } from "lucide-react";

interface Props {
  divisionGroups: string[];
  divisions: string[];
  departments: string[];
  sections: string[];

  divisionGroup: string;
  division: string;
  department: string;
  section: string;

  setDivisionGroup: (value: string) => void;
  setDivision: (value: string) => void;
  setDepartment: (value: string) => void;
  setSection: (value: string) => void;

  clearFilters: () => void;
}

export default function FilterPanel({
  divisionGroups,
  divisions,
  departments,
  sections,

  divisionGroup,
  division,
  department,
  section,

  setDivisionGroup,
  setDivision,
  setDepartment,
  setSection,

  clearFilters,
}: Props) {
  return (
    <div className="mt-8 rounded-3xl border border-slate-200 bg-white shadow-lg">

      {/* Header */}

      <div className="flex items-center justify-between border-b border-slate-200 px-8 py-5">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-blue-100 p-2">
            <Filter className="text-blue-600" size={20} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Filters
            </h2>

            <p className="text-sm text-slate-500">
              Filter your demand forecast hierarchy
            </p>
          </div>

        </div>

        <button
          onClick={clearFilters}
          className="flex items-center gap-2 rounded-xl bg-red-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-600"
        >
          <RotateCcw size={18} />
          Clear Filters
        </button>

      </div>

      {/* Filters */}

      <div className="grid gap-6 p-8 md:grid-cols-2 xl:grid-cols-4">

        {/* Division Group */}

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Division Group
          </label>

          <select
            value={divisionGroup}
            onChange={(e) => {
              setDivisionGroup(e.target.value);
              setDivision("");
              setDepartment("");
              setSection("");
            }}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          >
            <option value="">All Division Groups</option>

            {divisionGroups.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Division */}

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Division
          </label>

          <select
            value={division}
            onChange={(e) => {
              setDivision(e.target.value);
              setDepartment("");
              setSection("");
            }}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          >
            <option value="">All Divisions</option>

            {divisions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Department */}

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Department
          </label>

          <select
            value={department}
            onChange={(e) => {
              setDepartment(e.target.value);
              setSection("");
            }}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          >
            <option value="">All Departments</option>

            {departments.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Section */}

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Section
          </label>

          <select
            value={section}
            onChange={(e) => setSection(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          >
            <option value="">All Sections</option>

            {sections.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

      </div>
    </div>
  );
}