"use client";

import { CalendarDays, ChartColumnIncreasing } from "lucide-react";

export default function DashboardHeader() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="bg-white border-b border-slate-200 shadow-sm">
      <div className="mx-auto max-w-7xl px-8 py-6 flex items-center justify-between">

        {/* Left */}
        <div className="flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg">
            <ChartColumnIncreasing size={28} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Demand Forecast Dashboard
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              AI-powered Demand Forecast Analytics
            </p>
          </div>

        </div>

        {/* Right */}

        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3">

          <CalendarDays
            className="text-blue-600"
            size={22}
          />

          <div>

            <p className="text-xs uppercase tracking-wide text-slate-500">
              Today
            </p>

            <p className="font-semibold text-slate-700">
              {today}
            </p>

          </div>

        </div>

      </div>
    </header>
  );
}