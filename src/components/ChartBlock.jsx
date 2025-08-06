import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

const ChartBlock = ({ data, labelField, valueField }) => {
  if (!data.length) {
    return (
      <div className="alert alert-warning text-center mt-4" role="alert">
        Grafik uchun ma'lumot topilmadi.
      </div>
    );
  }

  const chartData = {
    labels: data.map((item) => item[labelField]),
    datasets: [
      {
        label: valueField,
        data: data.map((item) => item[valueField]),
        borderColor: "#0d6efd",
        backgroundColor: "rgba(13, 110, 253, 0.1)",
        pointBackgroundColor: "#0d6efd",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#000",
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "#000" },
      },
      y: {
        ticks: { color: "#000" },
      },
    },
  };

  return (
    <div className="card my-4 shadow-sm">
      <div className="card-header bg-primary text-white fw-semibold">
        📈 Grafik: {valueField}
      </div>
      <div className="card-body">
        <div className="chart-container" style={{ position: "relative", width: "100%", height: "400px" }}>
          <Line data={chartData} options={options} />
        </div>
      </div>
    </div>
  );
};

export default ChartBlock;
