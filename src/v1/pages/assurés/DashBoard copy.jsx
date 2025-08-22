import React, { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useAuth } from "../../components/contexts/AuthContext";

// Enregistrer les composants de Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [selectedPolicy, setSelectedPolicy] = useState("");
  const { userInfo } = useAuth();

  // Trouver la police sélectionnée pour afficher ses détails
  const selectedPolicyData = userInfo?.polices?.find(
    (policy) => policy.NUMEPOLI === selectedPolicy
  );

  // Données pour l'évolution du parc (ajouts/retraits)
  const parcEvolutionData = {
    labels: [
      "01/01/2025",
      "01/02/2025",
      "01/03/2025",
      "01/04/2025",
      "01/05/2025",
      "01/06/2025",
    ],
    datasets: [
      {
        type: "bar",
        label: "Véhicules incorporés",
        backgroundColor: "#4CAF50",
        borderColor: "#388E3C",
        borderWidth: 1,
        data: [120, 190, 130, 170, 156, 165],
      },
      {
        type: "bar",
        label: "Véhicules retirés",
        backgroundColor: "#F44336",
        borderColor: "#D32F2F",
        borderWidth: 1,
        data: [30, 45, 40, 35, 50, 42],
      },
      {
        type: "line",
        label: "Véhicules en portefeuille",
        backgroundColor: "rgba(0, 0, 0, 0)",
        borderColor: "#2196F3",
        borderWidth: 3,
        pointBackgroundColor: "#2196F3",
        pointRadius: 5,
        data: [90, 145, 90, 135, 106, 123],
        tension: 0.3,
        yAxisID: "y1",
      },
    ],
  };

  // Options pour le graphique d'évolution du parc
  const parcEvolutionOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        suggestedMax: 250,
        title: {
          display: true,
          text: "Nombre de contrats",
          color: "#4CAF50",
        },
        ticks: {
          stepSize: 50,
          callback: function (value) {
            return value.toLocaleString();
          },
        },
        position: "left",
      },
      y1: {
        beginAtZero: true,
        suggestedMax: 200,
        title: {
          display: true,
          text: "Véhicules en portefeuille",
          color: "#2196F3",
        },
        ticks: {
          stepSize: 50,
        },
        position: "right",
        grid: {
          drawOnChartArea: false,
        },
      },
      x: {
        stacked: false,
      },
    },
    plugins: {
      tooltip: {
        mode: "index",
        intersect: false,
      },
      legend: {
        position: "bottom",
        labels: {
          padding: 20,
          boxWidth: 12,
          font: {
            size: 12,
          },
        },
      },
    },
  };

  // Données pour l'évolution des sinistres
  const sinistresEvolutionData = {
    labels: [
      "01/01/2025",
      "01/02/2025",
      "01/03/2025",
      "01/04/2025",
      "01/05/2025",
      "01/06/2025",
    ],
    datasets: [
      {
        type: "bar",
        label: "Nouveaux sinistres",
        backgroundColor: "#FF9800",
        borderColor: "#F57C00",
        borderWidth: 1,
        data: [120, 190, 130, 170, 156, 165],
      },
      {
        type: "bar",
        label: "Sinistres clôturés",
        backgroundColor: "#9C27B0",
        borderColor: "#7B1FA2",
        borderWidth: 1,
        data: [30, 45, 40, 35, 50, 42],
      },
      {
        type: "line",
        label: "Sinistres en cours",
        backgroundColor: "rgba(0, 0, 0, 0)",
        borderColor: "#2196F3",
        borderWidth: 3,
        pointBackgroundColor: "#2196F3",
        pointRadius: 5,
        data: [90, 145, 90, 135, 106, 123],
        tension: 0.3,
      },
    ],
  };

  // Options pour le graphique d'évolution des sinistres
  const sinistresEvolutionOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Nombre de sinistres",
        },
        ticks: {
          stepSize: 50,
          callback: function (value) {
            return value.toLocaleString();
          },
        },
        position: "left",
      },
      x: {
        stacked: false,
      },
    },
    plugins: {
      tooltip: {
        mode: "index",
        intersect: false,
        callbacks: {
          afterBody: function (context) {
            const nouveaux = context[0].raw;
            const clotures = context[1].raw;
            const solde = nouveaux - clotures;
            return `Solde net: ${solde}`;
          },
        },
      },
      legend: {
        position: "bottom",
        labels: {
          padding: 20,
          boxWidth: 12,
          font: {
            size: 12,
          },
        },
      },
    },
  };

  return (
    <div className="finance-dashboard container-fluid pt-3">
      {/* Header Section */}
      <div className="dashboard-container">
        <div className="row mb-3">
          {/* Carte Sélecteur de Police */}
          <div className="col-md-4 mb-3">
            <div className="card h-100">
              <div className="card-header d-flex align-items-center">
                <i className="fas fa-file-contract me-2"></i>
                <h5 className="card-title mb-0">SÉLECTION POLICE</h5>
              </div>
              <div className="card-body">
                <select
                  id="policySelect"
                  className="form-select"
                  value={selectedPolicy}
                  onChange={(e) => setSelectedPolicy(e.target.value)}
                >
                  <option value="">Sélectionnez une police</option>
                  {userInfo?.polices?.map((policy) => (
                    <option key={policy.NUMEPOLI} value={policy.NUMEPOLI}>
                      {policy.NUMEPOLI} - {policy.CODEINTE}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
                    {/* Carte Sélecteur de code intermediaire */}
          <div className="col-md-4 mb-3">
            <div className="card h-100">
              <div className="card-header d-flex align-items-center">
                <i className="fas fa-file-contract me-2"></i>
                <h5 className="card-title mb-0">SÉLECTION CODE INTERMEDIAIRE</h5>
              </div>
              <div className="card-body">
                <select
                  id="policySelect"
                  className="form-select"
                  value={selectedPolicy}
                  onChange={(e) => setSelectedPolicy(e.target.value)}
                >
                  <option value="">Sélectionnez un code intermédiaire</option>
                  {userInfo?.polices?.map((policy) => (
                    <option key={policy.NUMEPOLI} value={policy.NUMEPOLI}>
                      {policy.NUMEPOLI} - {policy.CODEINTE}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
        <div className="row mb-3">
          {/* Carte Échéance */}
          <div className="col-md-4 mb-3">
            <div className="card h-100">
              <div className="card-header d-flex align-items-center">
                <i className="fas fa-calendar-check me-2"></i>
                <h5 className="card-title mb-0">ÉCHÉANCE</h5>
              </div>
              <div className="card-body">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-medium">Date limite :</span>
                  <span className="text-end">
                    {selectedPolicyData?.DATEECHE || "29/04/2026"}
                  </span>
                </div>
                <div className="d-flex justify-content-between mt-3 p-2 bg-light rounded">
                  <span className="fw-medium">Jours restants :</span>
                  <span className="text-warning fw-bold">-236</span>
                </div>
              </div>
            </div>
          </div>

          {/* Carte Sinistres */}
          <div className="col-md-4 mb-3">
            <div className="card h-100">
              <div className="card-header d-flex align-items-center">
                <i className="fas fa-exclamation-triangle me-2"></i>
                <h5 className="card-title mb-0">SINISTRES</h5>
              </div>
              <div className="card-body">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-medium">RC :</span>
                  <span className="text-end">19 000 456</span>
                </div>
                <div className="d-flex justify-content-between mt-3 p-2 bg-light rounded">
                  <span className="fw-medium">Dommages :</span>
                  <span className="text-primary fw-bold">125 000 000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section Graphiques */}
      <div className="row mb-4">
        <div className="col-lg-6 mb-3">
          <div className="card h-100">
            <div className="card-header bg-light">
              <h5 className="card-title mb-0 text-center fw-bold">
                ÉVOLUTION DU PARC
              </h5>
            </div>
            <div className="card-body">
              <div style={{ height: "300px" }}>
                <Bar data={parcEvolutionData} options={parcEvolutionOptions} />
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6 mb-3">
          <div className="card h-100">
            <div className="card-header bg-light">
              <h5 className="card-title mb-0 text-center fw-bold">
                ÉVOLUTION DES SINISTRES EN COURS
              </h5>
            </div>
            <div className="card-body">
              <div style={{ height: "300px" }}>
                <Bar
                  data={sinistresEvolutionData}
                  options={sinistresEvolutionOptions}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
