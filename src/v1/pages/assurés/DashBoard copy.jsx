import React, { useState } from "react";
import { Bar } from "react-chartjs-2";
import "react-circular-progressbar/dist/styles.css";
import { useAuth } from "../../components/contexts/AuthContext";


const Dashboard = () => {
  const [selectedPolicy, setSelectedPolicy] = useState("");
  const {userInfo} = useAuth();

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
        backgroundColor: "#4CAF50", // Vert pour les ajouts
        borderColor: "#388E3C",
        borderWidth: 1,
        data: [120, 190, 130, 170, 156, 165],
      },
      {
        type: "bar",
        label: "Véhicules retirés",
        backgroundColor: "#F44336", // Rouge pour les retraits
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
        label: "Nouveau sinitres",
        backgroundColor: "#FF9800", // Vert pour les ajouts
        borderColor: "#388E3A",
        borderWidth: 1,
        data: [120, 190, 130, 170, 156, 165],
      },
      {
        type: "bar",
        label: "Sinistres cloturés",
        backgroundColor: "#9C27B0", // Rouge pour les retraits
        borderColor: "#D32F2F",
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


  return (
    <div className="finance-dashboard container-fluid">
      {/* Header Section */}
      <div className="dashboard-container">
        <div className="cards-grid mb-3">
          {/* Carte Sélecteur de Police */}
          <div
            className={`policy-card policy-selector-card dashboard-card ${
              selectedPolicy ? "active" : ""
            }`}
          >
            <div className="card-header">
              <i className="fas fa-file-contract card-icon"></i>
              <h3 className="card-title">SÉLECTION POLICE</h3>
            </div>
            <div className="card-content">
              <select
                id="policySelect"
                className="form-select"
                value={selectedPolicy}
                onChange={(e) => setSelectedPolicy(e.target.value)}
              >
                {userInfo?.polices.map((policy) => (
                  <option key={policy.NUMEPOLI} value={policy.NUMEPOLI}>
                    {policy.NUMEPOLI} - {policy.CODEINTE}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Carte Échéance */}
          <div className="deadline-card dashboard-card">
            <div className="card-header">
              <i className="fas fa-calendar-check card-icon"></i>
              <h3 className="card-title">ÉCHÉANCE</h3>
            </div>
            <div className="card-content">
              <div className="data-row">
                <span className="data-label">Date limite :</span>
                <span className="data-value">{selectedPolicy.DATEECHE ?? "29/04/2026"}</span>
              </div>
              <div className="data-row highlight">
                <span className="data-label">Jours restants :</span>
                <span className="data-value warning">-236</span>
              </div>
            </div>
          </div>

          {/* Carte Sinistres */}
          <div className="claims-card dashboard-card">
            <div className="card-header">
              <i className="fas fa-exclamation-triangle card-icon"></i>
              <h3 className="card-title">SINISTRES</h3>
            </div>
            <div className="card-content">
              <div className="data-row">
                <span className="data-label">RC :</span>
                <span className="data-value">19 000 456</span>
              </div>
              <div className="data-row highlight">
                <span className="data-label">Dommages :</span>
                <span className="data-value accent">125 000 000</span>
              </div>
            </div>
          </div>
        </div>
      </div>
   
      {/* Section Graphiques */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header bg-light">
              <h3 className="h6 fw-bold mb-0 text-center">
                <b>ÉVOLUTION DU PARC</b>
              </h3>
            </div>
            <div className="card-body">
              <Bar
                data={parcEvolutionData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: {
                      beginAtZero: true, // Démarre à 0
                      suggestedMax: 250, // Valeur max suggérée
                      title: {
                        display: true,
                        text: "Nombre de contrats",
                        color: "#4CAF50",
                      },
                      ticks: {
                        stepSize: 50, // Pas de 50
                        callback: function (value) {
                          return value.toLocaleString(); // Formatage numérique
                        },
                      },
                      position: "left",
                    },

                    y1: {
                      beginAtZero: true,
                      suggestedMax: 50, // Différent du premier axe
                      title: {
                        display: true,
                        text: "Vehicule en portefeuille",
                        color: "#2196F3",
                      },
                      y1: {
                        beginAtZero: true,
                        title: {
                          display: true,
                          text: "Solde net",
                          color: "#2196F3",
                        },
                        ticks: {
                          stepSize: 10,
                          // Forçage manuel des valeurs
                          callback: function (value, index, values) {
                            if (value % 10 === 0) return value;
                            return null; // Masque les valeurs non multiples de 10
                          },
                          // Désactive l'ajustement automatique
                          autoSkip: false,
                          maxTicksLimit: 10,
                        },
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
                        padding: 20, // Espacement autour des labels
                        boxWidth: 12, // Largeur de la boîte de couleur
                        font: {
                          size: 12, // Taille de police
                        },
                      },
                    },
                  },
                }}
                height={300}
              />
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card">
            <div className="card-header bg-light">
              <h3 className="h6 fw-bold mb-0 text-center">
                <b>ÉVOLUTION DES SINISTRES EN COURS</b>
              </h3>
            </div>
            <div className="card-body">
              <Bar
                data={sinistresEvolutionData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: {
                      beginAtZero: true,
                      title: {
                        display: true,
                        text: "Nombre de contrats",
                      },
                      ticks: {
                        stepSize: 10, // Pas de .
                        callback: function (value) {
                          return value.toLocaleString(); // Formatage numérique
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
                          const ajouts = context[0].raw;
                          const retraits = context[1].raw;
                          const solde = ajouts - retraits;
                          return `Solde net: ${solde}`;
                        },
                      },
                    },
                    legend: {
                      position: "bottom",
                      labels: {
                        padding: 20, // Espacement autour des labels
                        boxWidth: 12, // Largeur de la boîte de couleur
                        font: {
                          size: 12, // Taille de police
                        },
                      },
                    },
                  },
                }}
                height={300}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
