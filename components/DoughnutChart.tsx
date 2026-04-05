"use client";

import { Chart as ChartJS, ArcElement, Tooltip, Legend, type ChartOptions } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { useFinanceContext } from "@/context/Context";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function DoughnutChart() {
  const { allSpending } = useFinanceContext();

  const colors = [
    "#4f46e5","#06b6d4","#10b981","#f59e0b","#e879f9",
    "#f87171","#34d399","#818cf8","#fb923c","#38bdf8",
    "#a78bfa","#4ade80","#f472b6","#facc15",
  ];

  const data = {
    labels: allSpending.map((item) => item.category),
    datasets: [
      {
        label: "Spent Amount",
        data: allSpending.map((item) => item.total),
        backgroundColor: colors,
        borderColor: colors,
        borderWidth: 1,
      },
    ],
  };

  const options: ChartOptions<"doughnut"> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      animateRotate: true,
      animateScale: true,
      duration: 1600,
      easing: "easeOutQuart",
    },
    plugins: {
      legend: { display: false },
    },
  };

  return (
    <div className="relative w-full h-full">
      <Doughnut data={data} options={options} />
    </div>
  );
}
