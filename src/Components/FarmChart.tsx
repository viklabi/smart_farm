import {
  Chart as ChartJS,
  CategoryScale, LinearScale,
  PointElement, LineElement,
  Legend, Tooltip,
  type ChartOptions,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Legend, Tooltip);

function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

interface FarmChartProps {
  soil: number[];
  temperature: number[];
  humidity: number[];
  time: string[];
}

export function FarmChart({ soil, temperature, humidity, time }: FarmChartProps) {
  const green = cssVar("--accent-green") || "#34d399";
  const orange = cssVar("--accent-orange") || "#fb923c";
  const blue = cssVar("--accent-blue") || "#60a5fa";
  const muted = cssVar("--text-muted") || "#4a6b4a";
  const border = cssVar("--border") || "#243324";
  const bgCard = cssVar("--bg-card") || "#0d1a0d";

  const chartData = {
    labels: time,
    datasets: [
      { label: "Soil Moisture", data: soil, borderColor: green, backgroundColor: `${green}14`, pointBackgroundColor: green, pointRadius: 3, tension: 0.4, fill: true },
      { label: "Temperature", data: temperature, borderColor: orange, backgroundColor: `${orange}10`, pointBackgroundColor: orange, pointRadius: 3, tension: 0.4, fill: true },
      { label: "Humidity", data: humidity, borderColor: blue, backgroundColor: `${blue}10`, pointBackgroundColor: blue, pointRadius: 3, tension: 0.4, fill: true },
    ],
  };

  const options: ChartOptions<"line"> = {
    responsive: true,
    animation: { duration: 300 },
    plugins: {
      legend: {
        position: "bottom",
        labels: { color: muted, font: { family: "monospace", size: 11 }, usePointStyle: true, pointStyleWidth: 8, padding: 20 },
      },
      tooltip: {
        backgroundColor: bgCard, borderColor: border, borderWidth: 1,
        titleColor: muted, bodyColor: green,
        bodyFont: { family: "monospace" }, titleFont: { family: "monospace", size: 10 },
      },
    },
    scales: {
      x: { ticks: { color: muted, font: { family: "monospace", size: 10 }, maxRotation: 0 }, grid: { color: `${border}66` }, border: { color: border } },
      y: { ticks: { color: muted, font: { family: "monospace", size: 10 } }, grid: { color: `${border}66` }, border: { color: border } },
    },
  };

  return (
    <div style={{ padding: "20px", borderRadius: "16px", backgroundColor: "var(--bg-card)", border: "0.5px solid var(--border)" }}>
      <p style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 20 }}>
        Live Telemetry
      </p>
      <Line data={chartData} options={options} />
    </div>
  );
}