import React from 'react';
import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../../../assets/css/home.css';
import { useNavigate } from 'react-router-dom';

const WalletAnalyse = () => {
  const [activeCard, setActiveCard] = useState(null);
  const navigate = useNavigate();
  
  const menuItems = [
    {
      title: "Vehicules assurés",
      icon: "bi-car",
      color: "primary",
      description: "Vue d'ensemble de vos activités et indicateurs clés",
      url:"/gesflo/vehicules-assures"
    },
    {
      title: "Vehicules non assurés",
      icon: "bi-car",
      color: "success",
      description: "Analyse détaillée de vos investissements et actifs",
      url:"/gesflo/vehicules-non-assures"
    },
    {
      title: "Vehiucules non renouvelés",
      icon: "bi-car",
      color: "info",
      description: "Gérez vos échanges et communications",
      url:"/gesflo/vehicules-non-renouveles"
    },
    {
      title: "Sinistres en cours",
      icon: "bi-graph-up",
      color: "warning",
      description: "Bilan complet de votre santé financière",
      url:"/gesflo/sinistres-en-cours"
    },
    {
      title: "Sinistres par vehicule",
      icon: "bi-bar-chart",
      color: "danger",
      description: "Données analytiques et tendances",
      url:"/gesflo/sinistres-par-vehicule"
    },
    {
      title: "Sinistres par conducteur",
      icon: "bi-gear",
      color: "secondary",
      description: "Personnalisez votre expérience utilisateur",
      url:"/gesflo/sinistres-par-conducteur"
    }
  ];

  return (
    <div className="container-fluid py-5">
      {/* Header */}
      <div className="row mb-5">
        <div className="col-12 text-center">
          <h1 className="display-5 fw-bold text-primary mb-3 animate__animated animate__fadeIn">
            Bienvenue sur votre portefeuille
          </h1>
          {/* <p className="lead text-muted">
            Sélectionnez un module pour commencer
          </p> */}
        </div>
      </div>

      {/* Menu Cards */}
      <div className="row g-4 justify-content-center">
        {menuItems.map((item, index) => (
          <div 
            key={index} 
            className="col-xl-4 col-lg-4 col-md-6 col-sm-6"
          >
            <div 
              className={`card h-100 border border-3 shadow-sm hover-scale transition-all ${activeCard === index ? 'border-2 border-primary' : ''}`}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
              onClick={() => navigate(item.url)}
            >
              <div className="card-body text-center p-4">
                <div className={`icon-wrapper bg-${item.color}-subtle mb-4 mx-auto rounded-circle p-3`}>
                  <i className={`bi ${item.icon} fs-2 text-${item.color}`}></i>
                </div>
                <h3 className="h5 fw-bold mb-3">{item.title}</h3>
                <p className="text-muted mb-0">{item.description}</p>
              </div>
              <div className="card-footer bg-transparent border-0 pt-0 pb-3">
                <button 
                  className={`btn btn-sm btn-outline-${item.color} stretched-link`}
                  aria-label={`Accéder à ${item.title}`}
                >
                  Accéder <i className="bi bi-arrow-right ms-1"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats Section (Optional) */}
      <div className="row mt-5 pt-4 animate__animated animate__fadeInUp">
        <div className="col-12">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h2 className="h5 fw-bold mb-4">
                <i className="bi bi-lightning me-2 text-warning"></i>
                Activité récente
              </h2>
              <div className="row text-center">
                <div className="col-md-3 col-6 mb-3 mb-md-0">
                  <div className="h3 text-primary">24</div>
                  <small className="text-muted">Nouvelles notifications</small>
                </div>
                <div className="col-md-3 col-6 mb-3 mb-md-0">
                  <div className="h3 text-success">5</div>
                  <small className="text-muted">Tâches complétées</small>
                </div>
                <div className="col-md-3 col-6">
                  <div className="h3 text-info">12</div>
                  <small className="text-muted">Messages non lus</small>
                </div>
                <div className="col-md-3 col-6">
                  <div className="h3 text-warning">3</div>
                  <small className="text-muted">Alertes importantes</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletAnalyse;