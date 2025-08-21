import React from "react";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../../assets/css/home.css";
import { useNavigate } from "react-router-dom";
import NewVehicule from "../assurés/vehicules/NewVehicule";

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
    },
    {
      title: "Sinistres par conducteur",
      icon: "_bi bi-person-badge",
      color: "secondary",
      description: "Bilan complet sur les sinistres par conducteur",
      url: "/gesflo/wallet-analyse/sinistres-par-conducteur",
    },
  ];

  const renderCardSection = (section, title, items) => (
    <div className="col-12 col-lg-6 col-xl-6 mb-4">
      <div className="card section-card h-100">
        <div className="card-header bg-transparent border-bottom-0 d-flex flex-wrap align-items-center justify-content-between">
          <h2 className="h4 fw-bold mb-0">
            <i className={`bi ${section === "production" ? "bi-clipboard-data text-success" : "bi-exclamation-octagon text-danger"} me-2`}></i>
            {title}
          </h2>
          {section === "production" && (
            <button
            className="btn btn-outline-primary btn-sm d-flex align-items-center fw-bold"
            data-bs-toggle="modal"
            data-bs-target={`#${section}-add-modal`}
            title={section === "production" ? "Ajouter un véhicule" : "Ajouter un sinistre"}
            type="button"
          >
            <i className="bi bi-plus me-2" />
            Nouveau
          </button>
          )}

        </div>
        <div className="card-body p-0 d-flex flex-column">
          <div className="row g-2 flex-grow-1 p-2">
            {items.map((item, index) => (
              <div key={index} className="col-md-4 col-6">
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
      </div>
    </div>
  );

  return (
    <div className="container-fluid pt-5">
      <div className="row mt-5">
        {/* Production Section */}
            {renderCardSection("production", "Production", productionItems)}

            {renderCardSection("sinistres", "Sinistres", sinistresItems)}
      </div>
      <NewVehicule 
        targetButton="production-add-modal"
      />
    </div>
  );
};

export default WalletAnalyse;