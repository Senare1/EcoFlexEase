import React from "react";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../../assets/css/home.css";
import { useNavigate } from "react-router-dom";

const SituationFinanciere = () => {
  const [activeCard, setActiveCard] = useState(null);
  const navigate = useNavigate();

  const menuItems = [
    {
      title: "Solde compte primes",
      icon: "_bi bi-wallet2",
      color: "primary",
      description: "Vue d'ensemble sur votre solde prime",
      url: "/gesflo/situation-financiere/solde-compte-primes",
      total: 12500, // Exemple de valeur
    },
    {
      title: "Solde par avenant",
      icon: "_bi bi-file-earmark-text",
      color: "success",
      description: "Vue d'ensemble sur votre solde par avenant",
      url: "/gesflo/situation-financiere/solde-par-avenant",
      total: 8, // Exemple de valeur
    },
  ];

  return (
    <div className="container-fluid py-4">
      {/* Header */}
      <div className="row mb-4">
        <div className="col-12 text-center">
          <h1 className="display-5 fw-bold text-primary mb-3">
            Situation financière
          </h1>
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
  );
};

export default SituationFinanciere;
