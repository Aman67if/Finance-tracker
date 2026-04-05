"use client";
import { useFinanceContext } from "@/context/Context";

interface CategoryTemplate {
  category: string;
}

const CategoryTemplate = ({ category }: CategoryTemplate) => {
  const { totalSpending, topSpending } = useFinanceContext();
  const percentage =
    topSpending.length > 0
      ? Math.round(
          ((topSpending.find((item) => item.category === category)?.total || 0) /
            totalSpending) *
            100
        )
      : 0;

  return (
    <div className="w-full flex items-center gap-3">
      {/* Fixed width label — never shrinks or overflows */}
      <span
        className="w-20 shrink-0 text-sm truncate"
        style={{ color: "var(--text-primary)" }}
      >
        {category}
      </span>

      {/* Progress bar — fills remaining space */}
      <div
        className="flex-1 min-w-0 h-3 rounded-full overflow-hidden"
        style={{ backgroundColor: "var(--bg-thead)" }}
      >
        <div
          className="h-full bg-blue-500 rounded-full transition-all duration-500"
          style={{ width: percentage > 0 ? `${percentage}%` : "0%" }}
        />
      </div>

      {/* Fixed width percentage — never shrinks */}
      <span
        className="w-10 shrink-0 text-sm font-bold text-right"
        style={{ color: "var(--text-primary)" }}
      >
        {percentage}%
      </span>
    </div>
  );
};

export default CategoryTemplate;
