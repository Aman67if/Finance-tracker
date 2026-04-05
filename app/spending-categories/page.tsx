"use client";

import Card from "@/components/Card";
import CategoryTemplate from "@/components/CategoryTemplate";
import BarChart from "@/components/BarChart";
import DoughnutChart from "@/components/DoughnutChart";
import { useFinanceContext } from "@/context/Context";

const page = () => {
  const { totalSpending, topSpending, allSpending } = useFinanceContext();
  const Colors = [
    "#4f46e5",
    "#06b6d4",
    "#10b981",
    "#f59e0b",
    "#e879f9",
    "#f87171",
    "#34d399",
    "#818cf8",
    "#fb923c",
    "#38bdf8",
    "#a78bfa",
    "#4ade80",
    "#f472b6",
    "#facc15",
  ];

  const cardBase = {
    backgroundColor: "var(--bg-card)",
    borderColor: "var(--border)",
  };

  return (
    <div
      className="h-[calc(100vh-4rem)] w-full p-4 flex flex-col gap-5 overflow-y-auto"
      style={{
        backgroundColor: "var(--bg-page)",
        color: "var(--text-primary)",
      }}
    >
      {/* ALl cards */}
      <div className="w-full flex flex-col lg:flex-row items-stretch gap-4 shrink-0">
        <Card
          title="TOTAL SPENDING"
          amount={`$${totalSpending.toFixed(2)}`}
          change="8% vs last month"
        />
        <Card title="SAVINGS RATE" amount="$37.50" change="On track" />
        <div
          className="flex-1 min-w-0 border-2 rounded-xl p-4 shadow-md hover:shadow-xl transition-shadow duration-300"
          style={cardBase}
        >
          <h1
            className="h-fit w-fit mb-2"
            style={{ color: "var(--text-primary)" }}
          >
            HIGHEST SPENDING CATEGORY
          </h1>
          <p
            className="text-4xl font-bold mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            {topSpending.length > 0 ? topSpending[0].category : "N/A"}
          </p>
          <div
            className="h-fit w-fit font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            {topSpending.length > 0
              ? `$${topSpending[0].total.toFixed(2)} · ${Math.round((topSpending[0].total / totalSpending) * 100)}% of spend`
              : "N/A"}
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col lg:flex-row items-stretch gap-4">
        <div
          className="h-80 lg:h-96 flex-1 min-w-0 overflow-hidden border-2 rounded-xl p-4 shadow-md hover:shadow-xl transition-shadow duration-300"
          style={cardBase}
        >
          <div className="h-full">
            <BarChart />
          </div>
        </div>

        <div
          className="h-auto lg:h-96 flex-1 min-w-0 overflow-hidden border-2 rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col lg:flex-row items-center justify-between gap-4"
          style={cardBase}
        >
          <div className="h-56 w-56 shrink-0 mx-auto">
            <DoughnutChart />
          </div>
          <div className="w-full min-w-0">
            <h2 className="font-bold" style={{ color: "var(--text-primary)" }}>
              SPENDING BY CATEGORY
            </h2>
            <ul
              style={{ scrollbarGutter: "stable", paddingRight: "18px" }}
              className="overflow-y-scroll mt-2 h-52 lg:h-64 w-full flex flex-col gap-2"
            >
              {allSpending.length > 0 ? (
                allSpending.map((spending) => (
                  <li
                    key={spending.category}
                    className="h-fit w-full flex items-center justify-between gap-2 min-w-0"
                  >
                    <span
                      style={{ color: Colors[allSpending.indexOf(spending)] }}
                    >
                      {spending.category}
                    </span>
                    <span
                      style={{ color: Colors[allSpending.indexOf(spending)] }}
                      className="font-bold shrink-0"
                    >
                      $
                      {spending.total.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </li>
                ))
              ) : (
                <li style={{ color: "var(--text-primary)" }}>
                  No spending data available
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Category trends */}
      <div className="w-full flex flex-col items-start">
        <h1
          className="h-fit w-fit mb-2"
          style={{ color: "var(--text-primary)" }}
        >
          CATEGORY TRENDS
        </h1>
        <div
          className="h-auto w-full border-2 rounded-xl p-4 flex flex-col gap-4 shadow-md hover:shadow-2xl transition-shadow duration-300"
          style={cardBase}
        >
          {topSpending.length > 0 ? (
            topSpending.map((spending) => (
              <CategoryTemplate
                key={spending.category}
                category={spending.category}
              />
            ))
          ) : (
            <div
              className="text-xl flex items-center justify-center"
              style={{ color: "var(--text-primary)" }}
            >
              Error Showing Data
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default page;
