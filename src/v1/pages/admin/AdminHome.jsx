import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Home = () => {
  const [activeCard, setActiveCard] = useState(null);
  const navigate = useNavigate();

  const menuItems = [
    {
      title: "Utilisateurs",
      icon: "bi-people-fill",
      color: "primary",
      description: "Gérez les utilisateurs et leurs permissions",
      url: "/admins/users",
    },
    {
      title: "Ressources",
      icon: "bi-collection-fill",
      color: "success",
      description: "Gérez les ressources de l'application",
      url: "/admins/ressources",
    },
    {
      title: "Logs",
      icon: "bi-clipboard-data-fill",
      color: "info",
      description: "Consultez les journaux d'activité du système",
      url: "/admins/logs",
    },
  ];

  return (
    <div className="container-fluid py-4 admin-dashboard">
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
            >
              <div className="card-body text-center d-flex flex-column p-0 h-100">
                <div className="flex-grow-1 d-flex flex-column justify-content-center p-3">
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
                    className={`access-badge bg-${item.color}-subtle text-${item.color} rounded-pill px-3 py-1 d-inline-block mt-1`}
                  >
                    Accéder <i className="bi bi-arrow-right-short ms-1"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .admin-dashboard {
          background: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
          min-height: 100vh;
        }
        
        .square-card {
          aspect-ratio: 1/1;
          border: none;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          cursor: pointer;
          overflow: hidden;
        }
        
        .square-card:hover {
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        }
        
        .hover-scale {
          transition: transform 0.2s ease;
        }
        
        .hover-scale:hover {
          transform: translateY(-5px);
        }
        
        .elegant-border {
          border: 1px solid rgba(0, 0, 0, 0.05);
        }
        
        .active-card {
          transform: translateY(-5px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        }
        
        .icon-circle {
          width: 70px;
          height: 70px;
          transition: all 0.3s ease;
        }
        
        .square-card:hover .icon-circle {
          transform: scale(1.1);
        }
        
        .access-badge {
          font-size: 0.8rem;
          transition: all 0.3s ease;
        }
        
        .square-card:hover .access-badge {
          background-color: var(--bs-primary) !important;
          color: white !important;
        }
        
        .transition-all {
          transition: all 0.3s ease;
        }
        
        /* Responsive adjustments */
        @media (max-width: 576px) {
          .square-card {
            aspect-ratio: 1/1;
          }
          
          .icon-circle {
            width: 60px;
            height: 60px;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;