import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const StructureHome = () => {
  const [activeCard, setActiveCard] = useState(null);
  const navigate = useNavigate();


  const menuItems = [
    {
      title: "Filiales",
      icon: "bi-building-gear",
      color: "primary",
      description: "Vue d'ensemble de vos activités et indicateurs clés",
      url: "/flexease/grant/home/dashboard",
      total: "2"
    },
    {
      title: "Villes",
      icon: "bi-geo-fill",
      color: "info",
      description: "Gestion des différentes villes d'opération",
      url: "/flexease/grant/home/dashboard",
      total: "13"
    },
    {
      title: "Agences",
      icon: "bi-shop-window",
      color: "success",
      description: "Vue globale sur les repartitions",
      url: "/flexease/grant/structures",
      total: "33",
    },
    {
      title: "Départements",
      icon: "bi-diagram-3",
      color: "purple",
      description: "Vue globale sur les matériels disponibles",
      url: "/flexease/grant/materials",
      total: "16",
    },
    {
      title: "Partitions",
      icon: "bi-columns-gap",
      color: "warning",
      description: "Gérez vos échanges et communications",
      url: "/flexease/grant/affectations",
      total: "100",
    },
    {
      title: "Bureaux",
      icon: "bi-door-open",
      color: "indigo",
      description: "Bilan complet de votre santé financière",
      url: "/flexease/grant/expired-grants",
      total: "807",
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
          background-color: rgba(255, 193, 7, 0.1) !important;
        }
        .bg-purple-subtle {
          background-color: rgba(111, 66, 193, 0.1) !important;
        }
        .bg-purple {
          background-color: #6f42c1 !important;
        }
        .text-purple {
          color: #6f42c1 !important;
        }
        .bg-indigo-subtle {
          background-color: rgba(102, 16, 242, 0.1) !important;
        }
        .bg-indigo {
          background-color: #6610f2 !important;
        }
        .text-indigo {
          color: #6610f2 !important;
        }
      `}</style>
    </div>
  );
};

export default StructureHome;