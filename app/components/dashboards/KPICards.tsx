"use client";

import {
  Database,
  Layers3,
  Building2,
  FolderTree,
} from "lucide-react";

interface KPICardsProps {
  totalRecords: number;
  totalDivisions: number;
  totalDepartments: number;
  totalSections: number;
}

export default function KPICards({
  totalRecords,
  totalDivisions,
  totalDepartments,
  totalSections,
}: KPICardsProps) {
  const cards = [
    {
      title: "Total Records",
      value: totalRecords.toLocaleString(),
      icon: Database,
      color: "from-blue-600 to-cyan-500",
      bg: "bg-blue-50",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-700",
    },
    {
      title: "Divisions",
      value: totalDivisions,
      icon: Layers3,
      color: "from-emerald-600 to-green-500",
      bg: "bg-emerald-50",
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-700",
    },
    {
      title: "Departments",
      value: totalDepartments,
      icon: Building2,
      color: "from-orange-500 to-amber-500",
      bg: "bg-orange-50",
      iconBg: "bg-orange-100",
      iconColor: "text-orange-700",
    },
    {
      title: "Sections",
      value: totalSections,
      icon: FolderTree,
      color: "from-violet-600 to-purple-500",
      bg: "bg-violet-50",
      iconBg: "bg-violet-100",
      iconColor: "text-violet-700",
    },
  ];

  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className={`
              relative overflow-hidden rounded-3xl
              border border-slate-200
              ${card.bg}
              shadow-md
              transition-all duration-300
              hover:-translate-y-1
              hover:shadow-2xl
            `}
          >
            {/* Top Gradient */}
            <div
              className={`h-2 w-full bg-gradient-to-r ${card.color}`}
            />

            <div className="p-6">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm font-medium text-slate-500">
                    {card.title}
                  </p>

                  <h2 className="mt-4 text-4xl font-bold text-slate-800">
                    {card.value}
                  </h2>

                </div>

                <div
                  className={`
                    rounded-2xl
                    p-4
                    ${card.iconBg}
                  `}
                >
                  <Icon
                    size={32}
                    className={card.iconColor}
                  />
                </div>

              </div>

              {/* Decorative Circle */}

              <div
                className={`
                  absolute
                  -right-10
                  -bottom-10
                  h-32
                  w-32
                  rounded-full
                  bg-gradient-to-br
                  ${card.color}
                  opacity-10
                `}
              />

            </div>
          </div>
        );
      })}
    </div>
  );
}