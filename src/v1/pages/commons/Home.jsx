import React from "react";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../../assets/css/home.css";
import { Navigate, useNavigate } from "react-router-dom";

const Home = () => {
  const [activeCard, setActiveCard] = useState(null);
  const navigate = useNavigate();

  const menuItems = [
    {
      title: "Tableau de bord",
      icon: "_bi bi-speedometer2",
      color: "primary",
      description: "Vue d'ensemble de vos activités et indicateurs clés",
      url: "/gesflo/dashboard",
    
    },
    {
      title: "Analyse du portefeuille",
      icon: "_bi bi-pie-chart",
      color: "success",
      description: "Analyse détaillée de vos investissements et actifs",
      url: "/gesflo/wallet-analyse",
     
    },
    {
      title: "Correspondance",
      icon: "_bi bi-envelope",
      color: "info",
      description: "Gérez vos échanges et communications",
      url: "/gesflo/correspondance",
      
    },
    {
      title: "Situation financière",
      icon: "_bi bi-graph-up",
      color: "warning",
      description: "Bilan complet de votre santé financière",
      url: "/gesflo/situation-financiere",
      
    },
    {
      title: "Statistiques",
      icon: "_bi bi-bar-chart",
      color: "danger",
      description: "Données analytiques et tendances",
      url: "/gesflo/statistics",
     
    },
    // {
    //   title: "Paramètres",
    //   icon: "_bi bi-gear",
    //   color: "secondary",
    //   description: "Personnalisez votre expérience utilisateur",
    //   url: "/gesflo/settings",
      
    // },
  ];

  return (
    <div className="container-fluid py-4">
      {/* Header */}
      <div className="row mb-4">
        <div className="col-12 text-center">
          <h1 className="display-5 fw-bold text-primary mb-3">
            Bienvenue sur votre espace
          </h1>
          <p className="lead text-muted">
            Sélectionnez un module pour commencer
          </p>
        </div>
      </div>

      {/* Menu Cards */}
      <div className="row g-3 justify-content-center">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className="col-xl-2 col-lg-3 col-md-4 col-sm-6 col-6"
          >
            <div
              className={`card square-card elegant-border hover-scale transition-all ${
                activeCard === index ? "active-card" : ""
              }`}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
              onClick={() => navigate(item.url)}
              data-bs-toggle="tooltip"
              data-bs-placement="top"
              title={item.description}
            >
              <div className="card-body text-center d-flex flex-column p-0 h-100">
                <div className="flex-grow-1 d-flex flex-column justify-content-center">
                  <div
                    className={`icon-circle bg-${item.color}-subtle mx-auto rounded-circle d-flex align-items-center justify-content-center`}
                  >
                    <i
                      className={`bi ${item.icon} fs-2 text-${item.color}`}
                    ></i>
                  </div>
                </div>
                <div className="pb-3">
                  <h3 className="h6 fw-bold mb-1">{item.title}</h3>
                  <div
                    className={`total-badge bg-${item.color}-subtle text-${item.color} rounded-pill px-2 py-1 d-inline-block`}
                  >
                    {item.total}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
