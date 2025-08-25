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
// import '@fortawesome/fontawesome-free/css/all.min.css'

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
  const [selectedIntermediary, setSelectedIntermediary] = useState("");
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
        suggestedMax: 250,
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
        {/* Configuration Section - Design mince et élégant */}
        <div className="row mb-3">
          <div className="col-xxl-3 col-xl-4 col-lg-5 col-md-6 col-sm-12 mb-2">
            <div className="config-selector-card card border-0 shadow-sm">
              <div className="card-body py-2">
                <div className="d-flex flex-column flex-sm-row align-items-sm-center">
                  <div className="d-flex align-items-center mb-2 mb-sm-0 me-sm-2 flex-shrink-0">
                    <i className="fas fa-file-contract text-primary me-2"></i>
                    <label htmlFor="policySelect" className="form-label mb-0 fw-medium">
                      Police:
                    </label>
                  </div>
                  <select
                    id="policySelect"
                    className="form-select form-select-sm config-select flex-grow-1"
                    value={selectedPolicy}
                    onChange={(e) => setSelectedPolicy(e.target.value)}
                  >
                    <option value="">Choisissez une polices</option>
                    {userInfo?.polices?.map((policy) => (
                      <option key={policy.NUMEPOLI} value={policy.NUMEPOLI}>
                        {policy.NUMEPOLI}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-xxl-3 col-xl-4 col-lg-5 col-md-6 col-sm-12 mb-2">
            <div className="config-selector-card card border-0 shadow-sm">
              <div className="card-body py-2">
                <div className="d-flex flex-column flex-sm-row align-items-sm-center">
                  <div className="d-flex align-items-center mb-2 mb-sm-0 me-sm-2 flex-shrink-0">
                    <i className="fas fa-user-tie text-info me-2"></i>
                    <label htmlFor="intermediarySelect" className="form-label mb-0 fw-medium">
                      Intermédiaire:
                    </label>
                  </div>
                  <select
                    id="intermediarySelect"
                    className="form-select form-select-sm config-select flex-grow-1"
                    value={selectedIntermediary}
                    onChange={(e) => setSelectedIntermediary(e.target.value)}
                  >
                    <option value="">Choisissez un intermédiaire</option>
                    {userInfo?.polices?.map((policy) => (
                      <option key={policy.CODEINTE} value={policy.CODEINTE}>
                        {policy.CODEINTE}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Ligne avec 5 cartes qui occupe toute la largeur */}
        <div className="row mb-3 g-2">
          {/* Carte Échéance */}
          <div className="col-xxl col-xl col-lg col-md-4 col-sm-6 col-12 mb-2">
            <div className="card h-100 dashboard-card">
              <div className="card-header d-flex align-items-center">
                <i className="fas fa-calendar-check me-2 text-primary"></i>
                <h6 className="card-title mb-0">PROCHAINE ÉCHÉANCE</h6>
              </div>
              <div className="card-body">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-medium small">Date limite :</span>
                  <span className="text-end small">
                    {selectedPolicyData?.DATEECHE || "29/04/2026"}
                  </span>
                </div>
                <div className="d-flex justify-content-between mt-3 p-2 bg-light rounded">
                  <span className="fw-medium small">Jours restants :</span>
                  <span className="text-warning fw-bold small">-236</span>
                </div>
              </div>
            </div>
          </div>

          {/* Carte Total Prime */}
          <div className="col-xxl col-xl col-lg col-md-4 col-sm-6 col-12 mb-2">
            <div className="card h-100 dashboard-card">
              <div className="card-header d-flex align-items-center">
                <i className="fas fa-money-bill-wave me-2 text-success"></i>
                <h6 className="card-title mb-0">TOTAL PRIME</h6>
              </div>
              <div className="card-body">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-medium small">Montant :</span>
                  <span className="text-end small">750 000</span>
                </div>
                <div className="d-flex justify-content-between mt-3 p-2 bg-light rounded">
                  <span className="fw-medium small">Payé :</span>
                  <span className="text-success fw-bold small">500 000</span>
                </div>
              </div>
            </div>
          </div>

          {/* Carte Sinistre RC */}
          <div className="col-xxl col-xl col-lg col-md-4 col-sm-6 col-12 mb-2">
            <div className="card h-100 dashboard-card">
              <div className="card-header d-flex align-items-center">
                <i className="fas fa-exclamation-triangle me-2 text-danger"></i>
                <h6 className="card-title mb-0">SINISTRES RC</h6>
              </div>
              <div className="card-body">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-medium small">Montant :</span>
                  <span className="text-end small">19 000 456</span>
                </div>
                <div className="d-flex justify-content-between mt-3 p-2 bg-light rounded">
                  <span className="fw-medium small">En cours :</span>
                  <span className="text-danger fw-bold small">2</span>
                </div>
              </div>
            </div>
          </div>

          {/* Carte Dommages */}
          <div className="col-xxl col-xl col-lg col-md-4 col-sm-6 col-12 mb-2">
            <div className="card h-100 dashboard-card">
              <div className="card-header d-flex align-items-center">
                <i className="fas fa-car-crash me-2 text-warning"></i>
                <h6 className="card-title mb-0">SINISTRES DOMMAGES</h6>
              </div>
              <div className="card-body">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-medium small">Montant :</span>
                  <span className="text-end small">125 000 000</span>
                </div>
                <div className="d-flex justify-content-between mt-3 p-2 bg-light rounded">
                  <span className="fw-medium small">Dossiers :</span>
                  <span className="text-info fw-bold small">15</span>
                </div>
              </div>
            </div>
          </div>

          {/* Carte Arriéré */}
          <div className="col-xxl col-xl col-lg col-md-4 col-sm-6 col-12 mb-2">
            <div className="card h-100 dashboard-card">
              <div className="card-header d-flex align-items-center">
                <i className="fas fa-money-bill-transfer me-2 text-info"></i>
                <h6 className="card-title mb-0">ARRIÉRÉS</h6>
              </div>
              <div className="card-body">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-medium small">Montant dû :</span>
                  <span className="text-end small">250 000</span>
                </div>
                <div className="d-flex justify-content-between mt-3 p-2 bg-light rounded">
                  <span className="fw-medium small">Jours impayés :</span>
                  <span className="text-danger fw-bold small">45</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section Graphiques */}
      <div className="row mb-4">
        <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12 mb-3">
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

        <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12 mb-3">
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

      {/* Styles pour améliorer la responsivité */}
      <style jsx>{`
        @media (max-width: 576px) {
          .dashboard-card .card-header {
            padding: 0.5rem;
          }
          .dashboard-card .card-body {
            padding: 0.75rem;
          }
          .config-selector-card .card-body {
            padding: 0.5rem;
          }
        }
        
        @media (max-width: 768px) {
          .dashboard-card .card-title {
            font-size: 0.9rem;
          }
        }
        
        .dashboard-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          min-width: 0; /* Important pour flexbox */
        }
        
        .dashboard-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
        
        /* Assurer que les cartes s'étendent uniformément */
        .row .col-xxl {
          flex: 1 0 0%;
          max-width: 100%;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;