import Link from "next/link";
import SpendingCard from "./SpendingCard";
import LineChart from "@/components/LineChart";
import DoughnutChart from "./DoughnutChart";

const Dashboard = () => {
  return (
    <div
      className="h-auto overflow-y-auto lg:h-[calc(100vh-4rem)] lg:overflow-hidden w-full p-4 lg:p-6 flex flex-col gap-4 lg:gap-5"
      style={{ backgroundColor: "var(--bg-page)", color: "var(--text-primary)" }}
    >
      <SpendingCard />

      <div className="w-full flex flex-col lg:flex-row justify-between items-stretch gap-4 lg:gap-6 lg:flex-1 lg:min-h-0">

        {/* Line chart */}
        <div
          className="h-80 lg:h-full w-full lg:w-[60%] p-4 flex flex-col overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300 rounded-xl border"
          style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}
        >
          <h2 className="text-xl font-bold mb-3 shrink-0" style={{ color: "var(--text-primary)" }}>
            Balance Trend
          </h2>
          <div className="flex-1 min-h-0 w-full">
            <LineChart />
          </div>
        </div>

        <div
          className="w-full lg:w-[40%] p-4 flex flex-col overflow-hidden rounded-xl shadow-xl hover:shadow-2xl transition-shadow duration-300 border"
          style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}
        >
          <div className="flex items-center justify-between mb-2 shrink-0">
            <h2 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
              Spending Breakdown
            </h2>
            <Link href="/spending-categories" className="text-blue-500 hover:underline text-sm whitespace-nowrap">
              Detailed view &#8594;
            </Link>
          </div>

          {/* Doughnut chart */}
          <div className="flex items-center justify-center flex-1 min-h-0">
            <div className="h-full w-full max-h-64 max-w-64">
              <DoughnutChart />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
