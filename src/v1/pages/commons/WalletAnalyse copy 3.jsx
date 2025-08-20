import React from "react";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../../assets/css/home.css";
import { useNavigate } from "react-router-dom";

const WalletAnalyse = () => {
  const [activeCards, setActiveCards] = useState({
    production: null,
    sinistres: null,
  });
  const navigate = useNavigate();

  const productionItems = [
    {
      title: "Véhicules assurés",
      icon: "_bi bi-car-front",
      color: "success",
      description: "Vue d'ensemble des véhicules assurés",
      url: "/gesflo/wallet-analyse/vehicules-assures",
      total: 42,
    },
    {
      title: "Véhicules non assurés",
      icon: "_bi bi-car-front",
      color: "danger",
      description: "Vue d'ensemble des véhicules non assurés",
      url: "/gesflo/wallet-analyse/vehicules-non-assures",
      total: 8,
    },
    {
      title: "Véhicules non renouvelés",
      icon: "_bi bi-car-front",
      color: "warning",
      description: "Vue d'ensemble des véhicules non renouvelés",
      url: "/gesflo/wallet-analyse/vehicules-non-renouveles",
      total: 15,
    },
  ];

  const sinistresItems = [
    {
      title: "Sinistres en cours",
      icon: "_bi bi-exclamation-triangle",
      color: "primary",
      description: "Bilan complet sur les sinistres en cours",
      url: "/gesflo/wallet-analyse/sinistres-en-cours",
      total: 7,
    },
    {
      title: "Sinistres par véhicule",
      icon: "_bi bi-car-front-fill",
      color: "info",
      description: "Bilan complet sur les sinistres par véhicule",
      url: "/gesflo/wallet-analyse/sinistres-par-vehicule",
      total: 23,
    },
    {
      title: "Sinistres par conducteur",
      icon: "_bi bi-person-badge",
      color: "secondary",
      description: "Bilan complet sur les sinistres par conducteur",
      url: "/gesflo/wallet-analyse/sinistres-par-conducteur",
      total: 12,
    },
  ];

  const renderCardSection = (section, title, items) => (
    <div className="col-lg-12 mb-1">
      <div className="card section-card h-100">
        <div className="card-header bg-transparent border-bottom-0">
          <h2 className="h4 fw-bold mb-0">
            <i className={`bi ${section === "production" ? "bi-clipboard-data text-success" : "bi-exclamation-octagon text-danger"} me-2`}></i>
            {title}
          </h2>
        </div>
        <div className="card-body p-0 d-flex flex-column">
          <div className="row gx-3 flex-grow-1 px-3 py-1">
            {items.map((item, index) => (
              <div key={index} className="col-md-4 col-6" >
                <div
                  className={`card square-card elegant-border hover-scale transition-all m-1 ${
                    activeCards[section] === index ? "active-card" : ""
                  }`}
                  onMouseEnter={() =>
                    setActiveCards({ ...activeCards, [section]: index })
                  }
                  onMouseLeave={() =>
                    setActiveCards({ ...activeCards, [section]: null })
                  }
                  onClick={() => navigate(item.url)}
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  title={item.description}
                  style={{maxHeight:"200px",minWidth:"300px"}}
                >
                  <div className="card-body text-center d-flex flex-column p-0 h-100">
                    <div className="flex-grow-1 d-flex flex-column justify-content-center">
                      <div
                        className={`icon-circle bg-${item.color}-subtle mx-auto rounded-circle d-flex align-items-center justify-content-center`}
                      >
                        <i
                          className={`bi ${item.icon} display-4 text-${item.color}`}
                        ></i>
                      </div>
                    </div>
                    <div className="pb-1">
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
      </div>
    </div>
  );

  return (
    <div className="container-fluid py-1">
      {/* Header */}
      <div className="row mb-2">
        <div className="col-12 text-center">
          <h1 className="display-5 fw-bold text-primary mb-1">
            Analyse du portefeuille
          </h1>
        </div>
      </div>

      <div className="row justify-content-center">
        {/* Production Section */}
        <div className="col-12 col-lg-8 col-xl-8 mb-1">
          <div className="row justify-content-center">
            {renderCardSection("production", "Production", productionItems)}
          </div>
        </div>
        
        {/* Sinistres Section */}
        <div className="col-12 col-lg-8 col-xl-8">
          <div className="row justify-content-center">
            {renderCardSection("sinistres", "Sinistres", sinistresItems)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletAnalyse;