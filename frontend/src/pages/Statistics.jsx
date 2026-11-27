import { useEffect, useState } from "react";
import api from "../services/api";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
);

function Statistics() {
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/statistics");
        setStatistics(response.data.statistics);
      } catch (err) {
        setError(
          err.response?.data?.message || "Не може да се вчита статистиката.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStatistics();
  }, []);

  if (loading) {
    return <div className="loading-message">Се вчитува статистиката...</div>;
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="dashboard-error">{error}</div>
      </div>
    );
  }

  const totalTasks = statistics?.totalTasks || 0;
  const completedTasks = statistics?.completedTasks || 0;
  const pendingTasks = statistics?.pendingTasks || 0;
  const inProgressTasks = statistics?.inProgressTasks || 0;

  const completionRate = statistics?.completionRate || 0;

  const doughnutData = {
    labels: ["Завршени", "Во тек", "На чекање"],
    datasets: [
      {
        data: [completedTasks, inProgressTasks, pendingTasks],
        backgroundColor: ["#39966a", "#5578d8", "#e8ad54"],
        borderWidth: 0,
        hoverOffset: 5,
      },
    ],
  };

  const barData = {
    labels: ["Завршени", "Во тек", "На чекање"],
    datasets: [
      {
        label: "Број на задачи",
        data: [completedTasks, inProgressTasks, pendingTasks],
        backgroundColor: ["#39966a", "#5578d8", "#e8ad54"],
        borderRadius: 7,
        maxBarThickness: 65,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          padding: 20,
        },
      },
    },
  };

  const barOptions = {
    ...chartOptions,
    plugins: {
      ...chartOptions.plugins,
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0,
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Статистика и напредок</h1>
          <p>Следи го твојот напредок и анализирај ги резултатите.</p>
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon purple">📚</div>
          <div className="stat-info">
            <span>Вкупно предмети</span>
            <strong>{statistics?.totalSubjects || 0}</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue">✓</div>
          <div className="stat-info">
            <span>Вкупно задачи</span>
            <strong>{totalTasks}</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">✔</div>
          <div className="stat-info">
            <span>Завршени задачи</span>
            <strong>{completedTasks}</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">▤</div>
          <div className="stat-info">
            <span>Материјали</span>
            <strong>{statistics?.totalMaterials || 0}</strong>
          </div>
        </div>
      </div>

      <div className="statistics-progress-card">
        <div>
          <span>Вкупен напредок</span>
          <h2>{completionRate}%</h2>
          <p>
            {completedTasks} од {totalTasks} задачи се завршени.
          </p>
        </div>

        <div className="statistics-progress-track">
          <div
            className="statistics-progress-fill"
            style={{
              width: `${Math.min(100, Math.max(0, completionRate))}%`,
            }}
          />
        </div>
      </div>

      <div className="statistics-charts-grid">
        <div className="statistics-chart-card">
          <h2>Распределба на задачите</h2>
          <p>Преглед според моменталниот статус.</p>

          <div className="statistics-doughnut">
            <Doughnut data={doughnutData} options={chartOptions} />
          </div>
        </div>

        <div className="statistics-chart-card">
          <h2>Споредба на задачите</h2>
          <p>Број на задачи во секоја категорија.</p>

          <div className="statistics-bar">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Statistics;
