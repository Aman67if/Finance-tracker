"use client";

import { useFinanceContext } from "@/context/Context";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    title: {
      display: true,
      text: "All spendings by category",
    },
  },
};

export default function App() {
  const { allSpending, monthlySpents } = useFinanceContext();

  const labels = allSpending.map((item) => item.category)

  const data = {
    labels,
    datasets: [
      {
        data: allSpending.map((item) => item.total),
        backgroundColor: [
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
        ],
      },
    ],
    
  };
  return <div className="relative h-full w-full overflow-hidden"><Bar options={options} data={data} /></div>;
}
