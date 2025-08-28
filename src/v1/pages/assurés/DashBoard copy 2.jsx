import React, { useState, useMemo } from "react";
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

  // Mock des données utilisateur avec 3 polices et 3 intermédiaires par police
  const userInfo = {
    polices: [
      { NUMEPOLI: "POL001", CODEINTE: "INT001", DATEECHE: "29/04/2026" },
      { NUMEPOLI: "POL001", CODEINTE: "INT002", DATEECHE: "29/04/2026" },
      { NUMEPOLI: "POL001", CODEINTE: "INT003", DATEECHE: "29/04/2026" },
      { NUMEPOLI: "POL002", CODEINTE: "INT004", DATEECHE: "15/06/2026" },
      { NUMEPOLI: "POL002", CODEINTE: "INT005", DATEECHE: "15/06/2026" },
      { NUMEPOLI: "POL002", CODEINTE: "INT006", DATEECHE: "15/06/2026" },
      { NUMEPOLI: "POL003", CODEINTE: "INT007", DATEECHE: "30/09/2026" },
      { NUMEPOLI: "POL003", CODEINTE: "INT008", DATEECHE: "30/09/2026" },
      { NUMEPOLI: "POL003", CODEINTE: "INT009", DATEECHE: "30/09/2026" }
    ]
  };

  // Données simulées pour chaque police et intermédiaire
  const policyData = {
    // Police 1
    POL001: {
      intermediaries: {
        INT001: {
          echeance: "29/04/2026",
          primeTotal: 750000,
          primePaye: 500000,
          sinistresRC: 19000456,
          sinistresRCCours: 2,
          sinistresDommages: 125000000,
          dossiersDommages: 15,
          arriere: 250000,
          joursImpayes: 45,
          parcEvolution: {
            incorpores: [120, 190, 130, 170, 156, 165],
            retires: [30, 45, 40, 35, 50, 42],
            portefeuille: [90, 145, 90, 135, 106, 123]
          },
          sinistresEvolution: {
            nouveaux: [120, 190, 130, 170, 156, 165],
            clotures: [30, 45, 40, 35, 50, 42],
            enCours: [90, 145, 90, 135, 106, 123]
          }
        },
        INT002: {
          echeance: "29/04/2026",
          primeTotal: 650000,
          primePaye: 450000,
          sinistresRC: 18000456,
          sinistresRCCours: 3,
          sinistresDommages: 115000000,
          dossiersDommages: 12,
          arriere: 200000,
          joursImpayes: 35,
          parcEvolution: {
            incorpores: [110, 180, 120, 160, 146, 155],
            retires: [25, 40, 35, 30, 45, 37],
            portefeuille: [85, 140, 85, 130, 101, 118]
          },
          sinistresEvolution: {
            nouveaux: [110, 180, 120, 160, 146, 155],
            clotures: [25, 40, 35, 30, 45, 37],
            enCours: [85, 140, 85, 130, 101, 118]
          }
        },
        INT003: {
          echeance: "29/04/2026",
          primeTotal: 800000,
          primePaye: 550000,
          sinistresRC: 20000456,
          sinistresRCCours: 4,
          sinistresDommages: 130000000,
          dossiersDommages: 18,
          arriere: 300000,
          joursImpayes: 50,
          parcEvolution: {
            incorpores: [130, 200, 140, 180, 166, 175],
            retires: [35, 50, 45, 40, 55, 47],
            portefeuille: [95, 150, 95, 140, 111, 128]
          },
          sinistresEvolution: {
            nouveaux: [130, 200, 140, 180, 166, 175],
            clotures: [35, 50, 45, 40, 55, 47],
            enCours: [95, 150, 95, 140, 111, 128]
          }
        }
      }
    },
    // Police 2
    POL002: {
      intermediaries: {
        INT004: {
          echeance: "15/06/2026",
          primeTotal: 850000,
          primePaye: 600000,
          sinistresRC: 21000456,
          sinistresRCCours: 3,
          sinistresDommages: 135000000,
          dossiersDommages: 18,
          arriere: 300000,
          joursImpayes: 60,
          parcEvolution: {
            incorpores: [140, 210, 150, 190, 176, 185],
            retires: [35, 50, 45, 40, 55, 48],
            portefeuille: [105, 160, 105, 150, 121, 137]
          },
          sinistresEvolution: {
            nouveaux: [140, 210, 150, 190, 176, 185],
            clotures: [35, 50, 45, 40, 55, 48],
            enCours: [105, 160, 105, 150, 121, 137]
          }
        },
        INT005: {
          echeance: "15/06/2026",
          primeTotal: 750000,
          primePaye: 550000,
          sinistresRC: 20000456,
          sinistresRCCours: 2,
          sinistresDommages: 125000000,
          dossiersDommages: 15,
          arriere: 250000,
          joursImpayes: 50,
          parcEvolution: {
            incorpores: [130, 200, 140, 180, 166, 175],
            retires: [30, 45, 40, 35, 50, 43],
            portefeuille: [100, 155, 100, 145, 116, 132]
          },
          sinistresEvolution: {
            nouveaux: [130, 200, 140, 180, 166, 175],
            clotures: [30, 45, 40, 35, 50, 43],
            enCours: [100, 155, 100, 145, 116, 132]
          }
        },
        INT006: {
          echeance: "15/06/2026",
          primeTotal: 950000,
          primePaye: 650000,
          sinistresRC: 22000456,
          sinistresRCCours: 4,
          sinistresDommages: 145000000,
          dossiersDommages: 20,
          arriere: 350000,
          joursImpayes: 70,
          parcEvolution: {
            incorpores: [150, 220, 160, 200, 186, 195],
            retires: [40, 55, 50, 45, 60, 53],
            portefeuille: [110, 165, 110, 155, 126, 142]
          },
          sinistresEvolution: {
            nouveaux: [150, 220, 160, 200, 186, 195],
            clotures: [40, 55, 50, 45, 60, 53],
            enCours: [110, 165, 110, 155, 126, 142]
          }
        }
      }
    },
    // Police 3
    POL003: {
      intermediaries: {
        INT007: {
          echeance: "30/09/2026",
          primeTotal: 950000,
          primePaye: 800000,
          sinistresRC: 23000456,
          sinistresRCCours: 4,
          sinistresDommages: 145000000,
          dossiersDommages: 22,
          arriere: 350000,
          joursImpayes: 75,
          parcEvolution: {
            incorpores: [160, 230, 170, 210, 196, 205],
            retires: [40, 55, 50, 45, 60, 52],
            portefeuille: [120, 175, 120, 165, 136, 153]
          },
          sinistresEvolution: {
            nouveaux: [160, 230, 170, 210, 196, 205],
            clotures: [40, 55, 50, 45, 60, 52],
            enCours: [120, 175, 120, 165, 136, 153]
          }
        },
        INT008: {
          echeance: "30/09/2026",
          primeTotal: 850000,
          primePaye: 700000,
          sinistresRC: 22000456,
          sinistresRCCours: 3,
          sinistresDommages: 135000000,
          dossiersDommages: 18,
          arriere: 300000,
          joursImpayes: 65,
          parcEvolution: {
            incorpores: [150, 220, 160, 200, 186, 195],
            retires: [35, 50, 45, 40, 55, 47],
            portefeuille: [115, 170, 115, 160, 131, 148]
          },
          sinistresEvolution: {
            nouveaux: [150, 220, 160, 200, 186, 195],
            clotures: [35, 50, 45, 40, 55, 47],
            enCours: [115, 170, 115, 160, 131, 148]
          }
        },
        INT009: {
          echeance: "30/09/2026",
          primeTotal: 1050000,
          primePaye: 900000,
          sinistresRC: 24000456,
          sinistresRCCours: 5,
          sinistresDommages: 155000000,
          dossiersDommages: 25,
          arriere: 400000,
          joursImpayes: 85,
          parcEvolution: {
            incorpores: [170, 240, 180, 220, 206, 215],
            retires: [45, 60, 55, 50, 65, 57],
            portefeuille: [125, 180, 125, 170, 141, 158]
          },
          sinistresEvolution: {
            nouveaux: [170, 240, 180, 220, 206, 215],
            clotures: [45, 60, 55, 50, 65, 57],
            enCours: [125, 180, 125, 170, 141, 158]
          }
        }
      }
    }
  };

  // Filtrer les intermédiaires en fonction de la police sélectionnée
  const filteredIntermediaries = useMemo(() => {
    if (!selectedPolicy) return [];
    return userInfo.polices
      .filter(policy => policy.NUMEPOLI === selectedPolicy)
      .map(policy => policy.CODEINTE) || [];
  }, [selectedPolicy]);

  // Obtenir les données actuelles en fonction des sélections
  const currentData = useMemo(() => {
    if (!selectedPolicy || !selectedIntermediary) {
      // Données par défaut si aucune sélection
      return {
        echeance: "29/04/2026",
        primeTotal: 750000,
        primePaye: 500000,
        sinistresRC: 19000456,
        sinistresRCCours: 2,
        sinistresDommages: 125000000,
        dossiersDommages: 15,
        arriere: 250000,
        joursImpayes: 45,
        parcEvolution: {
          incorpores: [120, 190, 130, 170, 156, 165],
          retires: [30, 45, 40, 35, 50, 42],
          portefeuille: [90, 145, 90, 135, 106, 123]
        },
        sinistresEvolution: {
          nouveaux: [120, 190, 130, 170, 156, 165],
          clotures: [30, 45, 40, 35, 50, 42],
          enCours: [90, 145, 90, 135, 106, 123]
        }
      };
    }
    
    return policyData[selectedPolicy]?.intermediaries[selectedIntermediary] || {};
  }, [selectedPolicy, selectedIntermediary]);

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
        data: currentData.parcEvolution?.incorpores || [120, 190, 130, 170, 156, 165],
      },
      {
        type: "bar",
        label: "Véhicules retirés",
        backgroundColor: "#F44336",
        borderColor: "#D32F2F",
        borderWidth: 1,
        data: currentData.parcEvolution?.retires || [30, 45, 40, 35, 50, 42],
      },
      {
        type: "line",
        label: "Véhicules en portefeuille",
        backgroundColor: "rgba(0, 0, 0, 0)",
        borderColor: "#2196F3",
        borderWidth: 3,
        pointBackgroundColor: "#2196F3",
        pointRadius: 5,
        data: currentData.parcEvolution?.portefeuille || [90, 145, 90, 135, 106, 123],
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
        data: currentData.sinistresEvolution?.nouveaux || [120, 190, 130, 170, 156, 165],
      },
      {
        type: "bar",
        label: "Sinistres clôturés",
        backgroundColor: "#9C27B0",
        borderColor: "#7B1FA2",
        borderWidth: 1,
        data: currentData.sinistresEvolution?.clotures || [30, 45, 40, 35, 50, 42],
      },
      {
        type: "line",
        label: "Sinistres en cours",
        backgroundColor: "rgba(0, 0, 0, 0)",
        borderColor: "#2196F3",
        borderWidth: 3,
        pointBackgroundColor: "#2196F3",
        pointRadius: 5,
        data: currentData.sinistresEvolution?.enCours || [90, 145, 90, 135, 106, 123],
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
                    onChange={(e) => {
                      setSelectedPolicy(e.target.value);
                      setSelectedIntermediary(""); // Réinitialiser l'intermédiaire quand on change de police
                    }}
                  >
                    <option value="">Choisissez une police</option>
                    <option value="POL001">POL001</option>
                    <option value="POL002">POL002</option>
                    <option value="POL003">POL003</option>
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
                    disabled={!selectedPolicy}
                  >
                    <option value="">Choisissez un intermédiaire</option>
                    {filteredIntermediaries.map((intermediary) => (
                      <option key={intermediary} value={intermediary}>
                        {intermediary}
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
                    {currentData.echeance || "29/04/2026"}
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
                  <span className="text-end small">{currentData.primeTotal?.toLocaleString() || "750 000"}</span>
                </div>
                <div className="d-flex justify-content-between mt-3 p-2 bg-light rounded">
                  <span className="fw-medium small">Payé :</span>
                  <span className="text-success fw-bold small">{currentData.primePaye?.toLocaleString() || "500 000"}</span>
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
                  <span className="text-end small">{currentData.sinistresRC?.toLocaleString() || "19 000 456"}</span>
                </div>
                <div className="d-flex justify-content-between mt-3 p-2 bg-light rounded">
                  <span className="fw-medium small">En cours :</span>
                  <span className="text-danger fw-bold small">{currentData.sinistresRCCours || 2}</span>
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
                  <span className="text-end small">{currentData.sinistresDommages?.toLocaleString() || "125 000 000"}</span>
                </div>
                <div className="d-flex justify-content-between mt-3 p-2 bg-light rounded">
                  <span className="fw-medium small">Dossiers :</span>
                  <span className="text-info fw-bold small">{currentData.dossiersDommages || 15}</span>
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
                  <span className="text-end small">{currentData.arriere?.toLocaleString() || "250 000"}</span>
                </div>
                <div className="d-flex justify-content-between mt-3 p-2 bg-light rounded">
                  <span className="fw-medium small">Jours impayés :</span>
                  <span className="text-danger fw-bold small">{currentData.joursImpayes || 45}</span>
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