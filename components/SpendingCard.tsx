"use client";

import Link from "next/link";
import { useFinanceContext } from "@/context/Context";

const SpendingCard = () => {
  const { totalSpending, topSpending, monthlySpents } = useFinanceContext();

  const totalIncome = monthlySpents
    .reduce((acc, item) => acc + item.income, 0)
    .toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const cardColors = {
    backgroundColor: "var(--bg-card)",
    borderColor: "var(--border)",
    color: "var(--text-primary)",
  };

  return (
    <div className="w-full gap-4 grid grid-cols-1 lg:grid-cols-[1fr_2.5fr_1fr]">

      {/* Total Balance Card */}
      <div
        className="h-52 lg:h-80 w-full rounded-xl flex flex-col shadow-md hover:shadow-xl transition-shadow duration-300 border relative overflow-hidden before:block before:w-full before:h-1 before:bg-blue-500 before:absolute before:top-0 before:right-0"
        style={cardColors}
      >
        <div className="flex-1 w-full flex flex-col items-center justify-center px-4 gap-1">
          <h2 className="text-xs lg:text-sm xl:text-base">TOTAL BALANCE:</h2>
          <p className="text-3xl xl:text-4xl font-bold truncate w-full text-center">
            $12,345.67
          </p>
        </div>
        <div
          className="w-full p-3 xl:p-4 flex items-center justify-around gap-2 border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="text-center min-w-0">
            <h4 className="text-xs xl:text-sm">Income</h4>
            <p className="text-sm xl:text-lg font-semibold text-green-500 truncate">${totalIncome}</p>
          </div>
          <div className="text-center min-w-0">
            <h4 className="text-xs xl:text-sm">Expenses</h4>
            <p className="text-sm xl:text-lg font-semibold text-red-500 truncate">$3,000.00</p>
          </div>
        </div>
      </div>

      {/* Total Spendings Card */}
      <div
        className="h-52 lg:h-80 w-full p-4 xl:p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 border relative overflow-hidden before:block before:w-full before:h-1 before:bg-red-500 before:absolute before:top-0 before:right-0"
        style={cardColors}
      >
        <h2 className="text-lg xl:text-2xl mb-3">TOTAL SPENDINGS:</h2>
        {/* clamp scales smoothly between viewport sizes */}
        <p className="font-bold leading-none" style={{ fontSize: "clamp(2rem, 5vw, 5rem)" }}>
          ${totalSpending.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
        <Link
          href="/spending-categories"
          className="text-blue-500 hover:underline cursor-pointer absolute bottom-4 left-4 text-sm xl:text-base"
        >
          View more &#8594;
        </Link>
      </div>

      {/* Top Spending Categories */}
      <div
        className="h-52 lg:h-80 w-full p-4 xl:p-5 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 border relative overflow-hidden before:block before:w-full before:h-1 before:bg-blue-500 before:absolute before:top-0 before:right-0"
        style={cardColors}
      >
        <h3 className="text-base xl:text-xl mb-3 xl:mb-5">Top Spending Categories</h3>
        <ul className="flex flex-col gap-2 xl:gap-4">
          {topSpending.length > 0 ? (
            topSpending.map((item) => (
              <li key={item.category} className="w-full flex items-center justify-between gap-2 min-w-0">
                <div className="truncate text-sm xl:text-base">{item.category}</div>
                <div className="text-blue-500 text-sm xl:text-base font-semibold shrink-0">
                  ${item.total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </li>
            ))
          ) : (
            <div className="text-sm flex items-center">No spending data available.</div>
          )}
        </ul>
        <Link
          href={"./transactions"}
          className="text-blue-500 hover:underline cursor-pointer absolute bottom-4 left-4 text-sm xl:text-base"
        >
          All Transactions &#8594;
        </Link>
      </div>

    </div>
  );
};

export default SpendingCard;
