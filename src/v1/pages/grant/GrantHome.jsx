import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const GrantHome = () => {
  const [activeCard, setActiveCard] = useState(null);
  const navigate = useNavigate();


  const menuItems = [
    {
      title: "Tableau de bord",
      icon: "bi bi-speedometer2",
      color: "primary",
      description: "Vue d'ensemble de vos activités et indicateurs clés",
      url: "/flexease/grant/home/dashboard",
      total:""
    },
    {
      title: "Orgainisation",
      icon: "bi bi-diagram-3",
      color: "success",
      description: "Vue globale sur les repartitions",
      url: "/flexease/grant/structures",
      total: "34",
    },
    {
      title: "Matériels",
      icon: "bi bi-pc-display",
      color: "success",
      description: "Vue globale sur les matériels disponibles",
      url: "/flexease/grant/materials",
      total: "34",
    },
    {
      title: "Affectations",
      icon: "bi bi-arrow-left-right",
      color: "info",
      description: "Gérez vos échanges et communications",
      url: "/flexease/grant/affectations",
      total: "5",
    },
    {
      title: "Octrois expirés",
      icon: "bi bi-clock-history",
      color: "warning",
      description: "Bilan complet de votre santé financière",
      url: "/flexease/grant/expired-grants",
      total: "7",
    },
    {
      title: "Déclassements",
      icon: "bi bi-arrow-down-circle",
      color: "danger",
      description: "Données analytiques et tendances",
      url: "/flexease/grant/downgraded",
      total: "3",
    },
  ];

  return (
    <div className="container py-4">
      {/* En-tête */}

      {/* Menu Cards - 3 par ligne */}
      <div className="row justify-content-center g-4">
        {menuItems.map((item, index) => (
          <div key={index} className="col-lg-4 col-md-6 col-sm-10 d-flex">
            <div
              className={`card w-100 shadow-sm hover-card ${activeCard === index ? 'card-active' : ''}`}
              style={{ 
                transition: 'all 0.3s ease',
                border: '1px solid rgba(0,0,0,0.1)',
                borderRadius: '16px'
              }}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
              onClick={() => navigate(item.url)}
            >
              <div className="card-body text-center d-flex flex-column p-4">
                {/* Icône */}
                <div className={`icon-container bg-${item.color}-subtle mx-auto rounded-circle d-flex align-items-center justify-content-center mb-3`}
                  style={{ width: '70px', height: '70px' }}>
                  <i className={`bi ${item.icon} fs-3 text-${item.color}`}></i>
                </div>
                
                {/* Titre */}
                <h3 className="h5 fw-bold mb-2">{item.title}</h3>
                
                {/* Description */}
                <p className="text-muted small mb-3 flex-grow-1">{item.description}</p>
                
                {/* Badge avec total si disponible */}
                {item.total && (
                  <div className="mt-auto">
                    <span className={`badge bg-${item.color} px-3 py-2`}>
                      {item.total}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Styles intégrés pour compléter Bootstrap */}
      <style>{`
        .hover-card {
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .hover-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1) !important;
        }
        .card-active {
          border: 2px solid #0d6efd !important;
        }
        .icon-container {
          transition: transform 0.3s ease;
        }
        .hover-card:hover .icon-container {
          transform: scale(1.1);
        }
        .bg-primary-subtle {
          background-color: #cfe2ff !important;
        }
        .bg-success-subtle {
          background-color: #d1e7dd !important;
        }
        .bg-info-subtle {
          background-color: #cff4fc !important;
        }
        .bg-warning-subtle {
          background-color: #fff3cd !important;
        }
      `}</style>
    </div>
  );
};

export default GrantHome;