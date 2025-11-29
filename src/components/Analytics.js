import React, { useMemo } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function Analytics({ repos }) {
  const data = useMemo(() => {
    const top = (repos || []).slice(0, 8);
    return {
      labels: top.map((r) => r.name),
      datasets: [
        {
          label: "Stars",
          data: top.map((r) => r.stargazers_count),
        },
      ],
    };
  }, [repos]);

  if (!repos || repos.length === 0) return <div className="canvas-wrap">No analytics</div>;

  return (
    <div className="canvas-wrap">
      <h3>Top repos (stars)</h3>
      <Bar data={data} />
    </div>
  );
}
