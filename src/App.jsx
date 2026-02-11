import { useState, useEffect } from "react";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
);

function App() {
  const sheds = ["Shed A", "Shed B", "Shed C"];

  const [selectedShed, setSelectedShed] = useState("Shed A");
  const [temperature, setTemperature] = useState(28);
  const [history, setHistory] = useState([]);
  const [fanStatus, setFanStatus] = useState(false);
  const [statusMessage, setStatusMessage] = useState("System Stable");

  // Simulated Temperature Data
  useEffect(() => {
    const interval = setInterval(() => {
      const temp = Math.floor(Math.random() * (40 - 25 + 1)) + 25;
      setTemperature(temp);

      setHistory((prev) => {
        const updated = [...prev, temp];
        if (updated.length > 20) updated.shift();
        return updated;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [selectedShed]);

  // Automation Logic
  useEffect(() => {
    if (temperature > 30) {
      setFanStatus(true);
      setStatusMessage("Cooling Activated");
    } else {
      setFanStatus(false);
      setStatusMessage("System Stable");
    }

    if (temperature > 35) {
      setStatusMessage("⚠️ Heat Stress Risk Detected");
    }
  }, [temperature]);

  const aiPrediction =
    temperature > 33
      ? "High probability of heat stress in next 2 hours."
      : "Temperature trend is within optimal range.";

  const data = {
    labels: history.map((_, i) => i + 1),
    datasets: [
      {
        label: `${selectedShed} Temperature`,
        data: history,
        borderColor: "#22c55e",
        backgroundColor: "#22c55e",
        tension: 0.4,
      },
    ],
  };

  return (
    <div
      style={{
        display: "flex",
        backgroundColor: "#0f172a",
        color: "white",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: "220px",
          backgroundColor: "#1e293b",
          padding: "30px",
          minHeight: "100vh",
          position: "sticky",
          top: 0,
        }}
      >
        <h2 style={{ marginBottom: "30px" }}>🐔 Poultry AI</h2>

        {sheds.map((shed) => (
          <div
            key={shed}
            onClick={() => setSelectedShed(shed)}
            style={{
              padding: "10px",
              marginBottom: "10px",
              cursor: "pointer",
              borderRadius: "8px",
              backgroundColor:
                selectedShed === shed ? "#334155" : "transparent",
            }}
          >
            {shed}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          padding: "40px",
        }}
      >
        <h1 style={{ marginBottom: "10px" }}>
          📊 {selectedShed} Analytics Dashboard
        </h1>

        <p style={{ color: "#94a3b8", marginBottom: "5px" }}>
          Real-Time IoT Monitoring & Predictive Heat Stress Prevention
        </p>

        <div
          style={{
            marginBottom: "30px",
            color: "#22c55e",
            fontSize: "14px",
          }}
        >
          ● System Connected • Live Monitoring Active
        </div>

        {/* Top Metrics */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {/* Temperature */}
          <div
            style={{
              backgroundColor: "#1e293b",
              padding: "30px",
              borderRadius: "16px",
              flex: "1",
              minWidth: "250px",
            }}
          >
            <h4 style={{ color: "#94a3b8" }}>Current Temperature</h4>
            <h1 style={{ fontSize: "48px" }}>{temperature}°C</h1>
          </div>

          {/* Cooling */}
          <div
            style={{
              backgroundColor: "#1e293b",
              padding: "30px",
              borderRadius: "16px",
              flex: "1",
              minWidth: "250px",
            }}
          >
            <h4 style={{ color: "#94a3b8" }}>Cooling System</h4>
            <h2
              style={{
                color: fanStatus ? "#22c55e" : "#ef4444",
              }}
            >
              {fanStatus ? "ACTIVE" : "INACTIVE"}
            </h2>
          </div>

          {/* AI */}
          <div
            style={{
              backgroundColor: "#1e293b",
              padding: "30px",
              borderRadius: "16px",
              flex: "1",
              minWidth: "250px",
            }}
          >
            <h4 style={{ color: "#94a3b8" }}>AI Insight</h4>
            <p
              style={{
                color: temperature > 33 ? "#ef4444" : "#22c55e",
              }}
            >
              {aiPrediction}
            </p>
          </div>
        </div>

        {/* Farm Stats */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "30px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              backgroundColor: "#1e293b",
              padding: "20px",
              borderRadius: "12px",
              flex: "1",
              minWidth: "200px",
            }}
          >
            🐔 Total Birds: 5,200
          </div>

          <div
            style={{
              backgroundColor: "#1e293b",
              padding: "20px",
              borderRadius: "12px",
              flex: "1",
              minWidth: "200px",
            }}
          >
            🌡️ Optimal Range: 25°C - 30°C
          </div>

          <div
            style={{
              backgroundColor: "#1e293b",
              padding: "20px",
              borderRadius: "12px",
              flex: "1",
              minWidth: "200px",
            }}
          >
            📈 Efficiency Score: 92%
          </div>
        </div>

        {/* Chart */}
        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "30px",
            borderRadius: "16px",
            marginTop: "40px",
          }}
        >
          <h3 style={{ marginBottom: "20px" }}>
            Temperature Trend
          </h3>
          <Line data={data} />
        </div>
      </div>
    </div>
  );
}

export default App;
