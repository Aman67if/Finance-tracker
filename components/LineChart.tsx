"use client";

import { useRef, useEffect, useState } from "react";
import type { ChartData, ChartOptions, ChartArea } from "chart.js";
import {
  Chart as ChartJS,
  CategoryScale,
  LineController,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Chart } from "react-chartjs-2";
import { faker } from "@faker-js/faker";
import { useFinanceContext } from "@/context/Context";

ChartJS.register(
  LineController,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
);

const options: ChartOptions<"line"> = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    mode: "index",
    intersect: false,
  },
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (ctx) =>
          ` ${ctx.dataset.label}: $${Number(ctx.raw).toLocaleString()}`,
      },
    },
  },
  scales: {
    x: { grid: { color: "rgba(150,150,180,0.15)" }, ticks: { color: "rgba(150,150,180,0.7)" } },
    y: { grid: { color: "rgba(150,150,180,0.15)" }, ticks: { color: "rgba(150,150,180,0.7)" } },
  },
};

const baseDatasets = [
  { label: "Expenses", color: "#4f46e5" },
  { label: "Income", color: "#06b6d4" },
  { label: "Savings", color: "#10b981" },
];

function buildGradient(
  ctx: CanvasRenderingContext2D,
  area: ChartArea,
  hexColor: string,
) {
  const gradient = ctx.createLinearGradient(0, area.top, 0, area.bottom);
  gradient.addColorStop(0, hexToRgba(hexColor, 0.4));
  gradient.addColorStop(1, hexToRgba(hexColor, 0));
  return gradient;
}

function hexToRgba(hex: string, alpha: number) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

export default function LineChart() {
  const { monthlySpents } = useFinanceContext();
  const chartRef = useRef<ChartJS<"line">>(null);
  const [chartData, setChartData] = useState<ChartData<"line">>({
    datasets: [],
  });

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;
    const labels = monthlySpents.map(
      (item: { monthAndYear: string }) =>  new Date(item.monthAndYear).toLocaleDateString("en-IN", {
          month: "short",
          year: "numeric",
        }),
    );

    setChartData({
      labels,
      datasets: baseDatasets.map(({ label, color }) => ({
        label,
        data: monthlySpents.map((item: { income: number; expense: number }) =>
          label === "Income" ? item.income : label === "Expenses" ? item.expense : item.income - item.expense < 0 ? 0 : item.income - item.expense
        ),
        borderColor: color,
        backgroundColor: buildGradient(chart.ctx, chart.chartArea, color),
        borderWidth: 2,
        pointRadius: 4,
        pointBackgroundColor: color,
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        tension: 0.4,
        fill: true,
      })),
    });
  }, [monthlySpents]);

  return (
    <div className="relative h-full w-full">
      <Chart ref={chartRef} type="line" data={chartData} options={options} />
    </div>
  );
}
