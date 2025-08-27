import React from "react";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../../assets/css/home.css";
import { useNavigate } from "react-router-dom";

const Correspondance = () => {
  const [activeCards, setActiveCards] = useState({ production: null, sinistres: null });
  const navigate = useNavigate();

  const productionItems = [
    {
      title: "Incorporations",
      icon: "_bi bi-truck",
      color: "primary",
      description: "Vue d'ensemble sur les incorporations de véhicule",
      url: "/gesflo/correspondance/incorporation",
      total: 42,
    },
    {
      title: "Retraits",
      icon: "_bi bi-box-arrow-right",
      color: "success",
      description: "Vue d'ensemble sur les retraits de véhicule",
      url: "/gesflo/correspondance/retrait",
      total: 18,
    },
    {
      title: "Renouvellements",
      icon: "_bi bi-arrow-repeat",
      color: "info",
      description: "Vue d'ensemble sur les renouvellements d'assurance",
      url: "/gesflo/correspondance/renouvellement",
      total: 7,
    }
  ];

  const sinistresItems = [
    {
      title: "Déclaration de sinistre",
      icon: "_bi bi-exclamation-octagon",
      color: "danger",
      description: "Bilan sur les sinistres déclarés",
      url:"/gesflo/correspondance/declaration-sinistre"
    },
    {
      title: "Transmission de courriers",
      icon: "_bi bi-envelope-paper",
      color: "warning",
      description: "Bilan complet sur les courriers",
      url: "/gesflo/correspondance/transmission-de-courriers",
      total: 23,
    },

  ];

  const renderCardSection = (section, title, items, icon, accentColor) => (
    <div className="col-lg-6 col-md-12 mb-4">
      <div className="card section-card h-100">
        <div className="card-header bg-transparent border-bottom-0">
          <h2 className="h4 fw-bold mb-0">
            <i className={`bi ${icon} me-2 text-${accentColor}`}></i>
            {title}
          </h2>
        </div>
        <div className="card-body p-0 d-flex flex-column">
          <div className="row g-2 flex-grow-1 p-2 justify-content-center">
            {items.map((item, index) => (
              <div key={index} className="col-xl-4 col-lg-6 col-md-6 col-sm-6">
                <div
                  className={`card square-card elegant-border hover-scale transition-all h-100 ${
                    activeCards[section] === index ? "active-card" : ""
                  }`}
                  onMouseEnter={() => setActiveCards({ ...activeCards, [section]: index })}
                  onMouseLeave={() => setActiveCards({ ...activeCards, [section]: null })}
                  onClick={() => navigate(item.url)}
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  title={item.description}
                  style={{maxHeight: "300px"}}
                >
                  <div className="card-body text-center d-flex flex-column p-0 h-100">
                    <div className="flex-grow-1 d-flex flex-column justify-content-center">
                      <div className={`icon-circle bg-${item.color}-subtle mx-auto rounded-circle d-flex align-items-center justify-content-center` }>
                        <i className={`bi ${item.icon} display-1 text-${item.color}`}></i>
                      </div>
                    </div>
                    <div className="pb-3">
                      <h3 className="h6 fw-bold mb-1">{item.title}</h3>
                      <div className={`total-badge bg-${item.color}-subtle text-${item.color} rounded-pill px-2 py-1 d-inline-block`}>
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
    <div className="container-fluid py-2 row d-flex align-items-center justify-content-center mt-5">
      <div className="row justify-content-cented-flex align-items-center justify-content-center mt-5">
        {/* Production Section */}
        {renderCardSection(
          "production",
          "Production",
          productionItems,
          "bi-gear",
          "primary"
        )}

        {/* Sinistres Section */}
        {renderCardSection(
          "sinistres",
          "Sinistres",
          sinistresItems,
          "bi-exclamation-triangle",
          "danger"
        )}
      </div>
    </div>
  );
};

export default Correspondance;