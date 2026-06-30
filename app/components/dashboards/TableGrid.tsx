"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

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

const PAGE_SIZE = 10;

export default function TableGrid({ rows }: Props) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const value = JSON.stringify(row).toLowerCase();

      return value.includes(search.toLowerCase());
    });
  }, [rows, search]);

  const totalPages = Math.ceil(filteredRows.length / PAGE_SIZE);

  const paginatedRows = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;

    return filteredRows.slice(start, start + PAGE_SIZE);
  }, [filteredRows, page]);

  return (
    <div className="mt-8 rounded-3xl border bg-white shadow-lg">

      {/* Header */}

      <div className="flex items-center justify-between border-b p-6">

        <div>

          <h2 className="text-2xl font-bold">
            Forecast Records
          </h2>

          <p className="text-slate-500 mt-1">
            {filteredRows.length.toLocaleString()} Records
          </p>

        </div>

        <div className="relative w-80">

          <Search
            className="absolute left-3 top-3 text-slate-400"
            size={18}
          />

          <input
            placeholder="Search..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full rounded-xl border pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
          />

        </div>

      </div>

      {/* Table */}

      <div className="overflow-auto max-h-[600px]">

        <table className="min-w-full">

          <thead className="sticky top-0 bg-slate-100">

            <tr>

              <th className="px-5 py-4 text-left">Division Group</th>

              <th className="px-5 py-4 text-left">Division</th>

              <th className="px-5 py-4 text-left">Department</th>

              <th className="px-5 py-4 text-left">Section</th>

              <th className="px-5 py-4 text-right">
                Record Count
              </th>

              <th className="px-5 py-4 text-center">A</th>

              <th className="px-5 py-4 text-center">B</th>

              <th className="px-5 py-4 text-center">C</th>

              <th className="px-5 py-4 text-center">D</th>

            </tr>

          </thead>

          <tbody>

            {paginatedRows.map((row, index) => (

              <tr
                key={index}
                className="border-b hover:bg-slate-50 transition"
              >

                <td className="px-5 py-4">
                  {row["Division Group"]}
                </td>

                <td className="px-5 py-4">
                  {row.U_Division}
                </td>

                <td className="px-5 py-4">
                  {row.U_Department}
                </td>

                <td className="px-5 py-4">
                  {row.U_Section}
                </td>

                <td className="px-5 py-4 text-right font-semibold">
                  {row.Record_Count}
                </td>

                <td className="px-5 py-4 text-center">
                  {row.A}
                </td>

                <td className="px-5 py-4 text-center">
                  {row.B}
                </td>

                <td className="px-5 py-4 text-center">
                  {row.C}
                </td>

                <td className="px-5 py-4 text-center">
                  {row.D}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* Footer */}

      <div className="flex items-center justify-between p-6 border-t">

        <span className="text-slate-500">

          Page {page} of {totalPages}

        </span>

        <div className="space-x-3">

          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="rounded-lg border px-4 py-2 disabled:opacity-50"
          >
            Previous
          </button>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="rounded-lg border px-4 py-2 disabled:opacity-50"
          >
            Next
          </button>

        </div>

      </div>

    </div>
  );
}