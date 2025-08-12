import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
// import '../../assets/css/home.css';
import { avenants, polices, sinistres } from "../../../../mocks/mocks";

// Helper to extract month name
const getMonth = (dateStr) => new Date(dateStr).toLocaleString("fr-FR", { month: "short" });

// Group data by month and count occurrences
const groupByMonth = (items, dateKey) => {
  const counts = {};
  items.forEach((item) => {
    const month = getMonth(item[dateKey]);
    counts[month] = (counts[month] || 0) + 1;
  });
  return counts;
};

const StatisticPage = () => {
  const policeData = groupByMonth(polices, "dateEffet");
  const avenantData = groupByMonth(avenants, "dateEffet");
  const sinistreData = groupByMonth(sinistres, "dateDeclaration");

  // Combine data into a single array for the chart
  const months = [...new Set([
    ...Object.keys(policeData),
    ...Object.keys(avenantData),
    ...Object.keys(sinistreData),
  ])];

  const chartData = months.map((month) => ({
    month,
    polices: policeData[month] || 0,
    avenants: avenantData[month] || 0,
    sinistres: sinistreData[month] || 0,
  }));

  return (
    <section className="content">
      <div className="container-fluid">
        <div className="card mt-4">
          <div className="card-header bg-primary text-white">
            <h4 className="card-title">Statistiques globales</h4>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart
                data={chartData}
                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="polices" stroke="#8884d8" name="Polices" />
                <Line type="monotone" dataKey="avenants" stroke="#82ca9d" name="Avenants" />
                <Line type="monotone" dataKey="sinistres" stroke="#ff7300" name="Sinistres" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatisticPage;