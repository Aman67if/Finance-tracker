"use client";

import React, { useState, useMemo } from "react";
import { Dropdown } from "primereact/dropdown";
import { useFinanceContext } from "@/context/Context";
import { Type } from "@/constants/Interface";

interface Column {
  key: string;
  header: string;
  render?: (value: any) => React.ReactNode;
}

interface TableProps {
  columns: Column[];
  data: any[];
}

export default function Table({ columns, data }: TableProps) {
  const [search, setSearch] = useState("");
  const {
    selectedType,
    setSelectedType,
    selectedMonth,
    setSelectedMonth,
    orderByDate,
    setOrderByDate,
  } = useFinanceContext();

  const Types: Type[] = [
    { name: "Income", code: "Inc" },
    { name: "Expense", code: "Exp" },
  ];
  const orderBy: string[] = ["Latest", "Oldest"];
  const Months: string[] = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const filteredData = useMemo(() => {
    let result = data.filter((item) => {
      const Search =
        item.category?.toLowerCase().includes(search.toLowerCase()) ||
        item.amount?.toString() == search.toString().toLowerCase();
      const Type = selectedType ? item.type == selectedType.name : true;
      const Month = selectedMonth
        ? new Date(item.date).toLocaleString("default", { month: "long" }) ==
          selectedMonth
        : true;
      return Search && Type && Month;
    });

    return result.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return orderByDate === "Oldest" ? dateA - dateB : dateB - dateA;
    });
  }, [data, search, selectedType, selectedMonth, orderByDate]);

  const dropdownPt = {
    panel: {
      className: "mt-2 border rounded-md shadow-lg",
      style: {
        backgroundColor: "var(--bg-card)",
        color: "var(--text-primary)",
        borderColor: "var(--border)",
      },
    },
    item: {
      className: "w-full px-2 py-2",
      style: { color: "var(--text-primary)" },
    },
  };

  return (
    <div
      className="overflow-x-auto rounded-xl border shadow-md"
      style={{
        backgroundColor: "var(--bg-card)",
        borderColor: "var(--border)",
      }}
    >
      {/* Filter bar */}
      <div
        className="h-auto lg:h-16 w-full flex flex-col lg:flex-row items-start lg:items-center justify-between p-4 gap-3 lg:gap-0"
        style={{ color: "var(--text-primary)" }}
      >
        {/* Search input */}
        <div className="relative w-full lg:w-auto">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 30 30"
            className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ fill: "var(--text-muted)" }}
          >
            <path d="M 13 3 C 7.4889971 3 3 7.4889971 3 13 C 3 18.511003 7.4889971 23 13 23 C 15.396508 23 17.597385 22.148986 19.322266 20.736328 L 25.292969 26.707031 A 1.0001 1.0001 0 1 0 26.707031 25.292969 L 20.736328 19.322266 C 22.148986 17.597385 23 15.396508 23 13 C 23 7.4889971 18.511003 3 13 3 z M 13 5 C 17.430123 5 21 8.5698774 21 13 C 21 17.430123 17.430123 21 13 21 C 8.5698774 21 5 17.430123 5 13 C 5 8.5698774 8.5698774 5 13 5 z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by category or amount"
            className="h-7 w-full lg:w-64 pl-8 text-sm border rounded-md py-1 px-4 focus:outline-none focus:ring-2 focus:ring-blue-300"
            style={{
              backgroundColor: "var(--bg-input)",
              borderColor: "var(--border)",
              color: "var(--text-primary)",
            }}
          />
        </div>

        {/* Type of Expense */}
        <div className="flex flex-wrap justify-start gap-2">
          <Dropdown
            value={selectedType}
            onChange={(e) => setSelectedType(e.value)}
            options={Types}
            optionLabel="name"
            showClear
            placeholder="Type of Expense"
            className="w-40 text-sm border rounded-md py-1 px-4"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--bg-card)",
              color: "var(--text-primary)",
            }}
            pt={dropdownPt}
          />

          {/* Select Month */}
          <Dropdown
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.value)}
            options={Months}
            optionLabel="name"
            showClear
            placeholder="Select Month"
            className="w-40 text-sm border rounded-md py-1 px-4"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--bg-card)",
              color: "var(--text-primary)",
            }}
            pt={dropdownPt}
          />

          {/* Date order */}
          <Dropdown
            value={orderByDate}
            onChange={(e) => setOrderByDate(e.value)}
            options={orderBy}
            optionLabel="Date order"
            showClear
            placeholder="Sort Order"
            className="w-32 text-sm border rounded-md py-1 px-4"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--bg-card)",
              color: "var(--text-primary)",
            }}
            pt={dropdownPt}
          />
        </div>
      </div>

      {/* Table */}
      <table className="w-full">
        <thead
          style={{
            backgroundColor: "var(--bg-thead)",
            borderBottom: `1px solid var(--border)`,
          }}
        >
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className="px-6 py-3 text-left text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody style={{ backgroundColor: "var(--bg-card)" }}>
          {filteredData.length != 0 ? (
            filteredData.map((row, index) => (
              <tr
                key={index}
                className="border-t transition-colors"
                style={{ borderColor: "var(--border)" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.backgroundColor =
                    "var(--bg-hover)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.backgroundColor = "")
                }
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="px-6 py-4 text-sm"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {column.render
                      ? column.render(row[column.key])
                      : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className="px-6 py-4 text-md text-center font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                No data found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
