import React, { useMemo, useEffect, useState, useCallback } from "react";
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
import useDashboardStore from '../../pages/assurés/stores/useDashboardStore';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { useAuth } from '../../components/contexts/AuthContext';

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
  const [searchTerm, setSearchTerm] = useState('');
  const [filtersForSelect, setFiltersForSelect] = useState({
    policy: null,
    intermediary: null,
  });

  const {
    policies,
    policyData,
    selectedPolicy,
    selectedIntermediary,
    loading,
    error,
    fetchPolicies,
    setSelectedPolicy,
    setSelectedIntermediary,
    fetchPolicyDetails
  } = useDashboardStore();

  const { userInfo } = useAuth();

  // Charger les données au montage
  useEffect(() => {
    fetchPolicies();
  }, [fetchPolicies]);

  // Options pour les select
  const policyOptions = useMemo(() => {
    const uniquePolicies = [...new Set(policies.map(p => p.NUMEPOLI))];
    return uniquePolicies.map(policy => ({ 
      value: policy, 
      label: policy 
    }));
  }, [policies]);

  const intermediaryOptions = useMemo(() => {
    if (!selectedPolicy) return [];
    const intermediariesForPolicy = policies
      .filter(policy => policy.NUMEPOLI === selectedPolicy)
      .map(policy => policy.CODEINTE);
    
    return [...new Set(intermediariesForPolicy)].map(intermediary => ({
      value: intermediary,
      label: intermediary
    }));
  }, [selectedPolicy, policies]);

  // Gestion des changements de filtre
  const handlePolicyChange = useCallback((selectedOption) => {
    setFiltersForSelect(prev => ({
      ...prev,
      policy: selectedOption,
      intermediary: null
    }));
    setSelectedPolicy(selectedOption?.value || '');
    if (selectedOption?.value) {
      fetchPolicyDetails(selectedOption.value);
    }
  }, [setSelectedPolicy, fetchPolicyDetails]);

  const handleIntermediaryChange = useCallback((selectedOption) => {
    setFiltersForSelect(prev => ({
      ...prev,
      intermediary: selectedOption
    }));
    setSelectedIntermediary(selectedOption?.value || '');
  }, [setSelectedIntermediary]);

  const handleSearchChange = useCallback((searchValue) => {
    setSearchTerm(searchValue);
  }, []);

  // Données actuelles filtrées
  const currentData = useMemo(() => {
    if (!selectedPolicy || !selectedIntermediary) {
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
    
    return policyData[selectedPolicy]?.intermediaries?.[selectedIntermediary] || {};
  }, [selectedPolicy, selectedIntermediary, policyData]);

  // Données pour les graphiques
  const parcEvolutionData = useMemo(() => ({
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
        data: currentData.parcEvolution?.incorpores || [],
      },
      {
        type: "bar",
        label: "Véhicules retirés",
        backgroundColor: "#F44336",
        borderColor: "#D32F2F",
        borderWidth: 1,
        data: currentData.parcEvolution?.retires || [],
      },
      {
        type: "line",
        label: "Véhicules en portefeuille",
        backgroundColor: "rgba(0, 0, 0, 0)",
        borderColor: "#2196F3",
        borderWidth: 3,
        pointBackgroundColor: "#2196F3",
        pointRadius: 5,
        data: currentData.parcEvolution?.portefeuille || [],
        tension: 0.3,
        yAxisID: "y1",
      },
    ],
  }), [currentData]);

  const sinistresEvolutionData = useMemo(() => ({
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
        data: currentData.sinistresEvolution?.nouveaux || [],
      },
      {
        type: "bar",
        label: "Sinistres clôturés",
        backgroundColor: "#9C27B0",
        borderColor: "#7B1FA2",
        borderWidth: 1,
        data: currentData.sinistresEvolution?.clotures || [],
      },
      {
        type: "line",
        label: "Sinistres en cours",
        backgroundColor: "rgba(0, 0, 0, 0)",
        borderColor: "#2196F3",
        borderWidth: 3,
        pointBackgroundColor: "#2196F3",
        pointRadius: 5,
        data: currentData.sinistresEvolution?.enCours || [],
        tension: 0.3,
      },
    ],
  }), [currentData]);

  // Options des graphiques (inchangées)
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

  if (loading) {
    return <LoadingSpinner fullPage={true} />;
  }

  if (error) {
    return (
      <div className="alert alert-danger m-3" role="alert">
        {error}
      </div>
    );
  }

  return (
    <div className="finance-dashboard container-fluid pt-3">
      <div className="dashboard-container">
        {/* Section de filtres */}
        <div className="row mb-3">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <div className="row">
                  <div className="col-12 col-md-6 col-lg-3 mb-2">
                    <label className="control-label">Police</label>
                    <select
                      className="form-select form-select-sm"
                      value={filtersForSelect.policy?.value || ''}
                      onChange={(e) => handlePolicyChange(
                        e.target.value ? 
                        { value: e.target.value, label: e.target.value } : 
                        null
                      )}
                    >
                      <option value="">Choisissez une police</option>
                      {policyOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-12 col-md-6 col-lg-3 mb-2">
                    <label className="control-label">Intermédiaire</label>
                    <select
                      className="form-select form-select-sm"
                      value={filtersForSelect.intermediary?.value || ''}
                      onChange={(e) => handleIntermediaryChange(
                        e.target.value ? 
                        { value: e.target.value, label: e.target.value } : 
                        null
                      )}
                      disabled={!selectedPolicy}
                    >
                      <option value="">Choisissez un intermédiaire</option>
                      {intermediaryOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cartes de statistiques */}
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

          {/* Autres cartes... */}
          {/* [Le reste des cartes reste identique] */}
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
      </div>
    </div>
  );
};

export default Dashboard;