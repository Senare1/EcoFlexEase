import React from 'react';
import { Link } from 'react-router-dom';

const ProductionDash = () => {
  const dashboardItems = [
    {
      title: "Véhicules assurés",
      link: "/assures/production/vehicules/vehicules-assures",
      icon: "fas fa-car",
      bgColor: "bg-primary-card",
      accentColor: "#2563eb"
    },
    {
      title: "Véhicules non assurés",
      link: "/assures/production/vehicules/vehicules-non-assures",
      icon: "fas fa-car-crash",
      bgColor: "bg-danger-card",
      accentColor: "#dc2626"
    },
    {
      title: "Véhicules non renouvelés",
      link: "/assures/production/vehicules/vehicules-non-renouveles",
      icon: "fas fa-history",
      bgColor: "bg-warning-card",
      accentColor: "#d97706"
    },
    {
      title: "Nouveau véhicule",
      link: "/assures/production/vehicules/vehicule-new",
      icon: "fas fa-plus-circle",
      bgColor: "bg-success-card",
      accentColor: "#059669"
    },
    {
      title: "Demandes en cours",
      link: "/assures/production/avenants/demandes-en-cours",
      icon: "fas fa-tasks",
      bgColor: "bg-info-card",
      accentColor: "#0284c7"
    }
  ];

  return (
    <div className="container-fluid px-4" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <div className="row g-4" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
        {dashboardItems.map((item, index) => (
          <div key={index} className="col-xl-4 col-md-6 my-2">
            <Link 
              to={item.link} 
              className={`card dashboard-card ${item.bgColor} h-100 text-decoration-none overflow-hidden position-relative border-0`}
              style={{ '--accent-color': item.accentColor }}
            >
              <div className="card-body d-flex flex-column align-items-center justify-content-center p-2 position-relative z-index-1">
                <div className="icon-container mb-4">
                  <div className="icon-wrapper">
                    <i className={`${item.icon} fa-2x`}></i>
                  </div>
                </div>
                <h5 className="card-title fw-semibold text-center mb-0">{item.title}</h5>
                <div className="hover-indicator mt-3">
                  <span className="indicator-text">Accéder</span>
                  <i className="fas fa-arrow-right ms-2"></i>
                </div>
              </div>
              <div className="card-accent-overlay"></div>
            </Link>
          </div>
        ))}
      </div>
      
      {/* Styles intégrés */}
      <style jsx>{`
        .dashboard-card {
          border-radius: 12px;
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          min-height: 220px;
          background: white;
          border: 1px solid rgba(0, 0, 0, 0.03);
          margin-bottom: 1.5rem; /* Espacement supplémentaire */
        }
        
        .dashboard-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
        }
        
        .icon-container {
          position: relative;
          width: 64px;
          height: 64px;
        }
        
        .icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          border-radius: 16px;
          background-color: var(--accent-color);
          color: white;
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 12px rgba(var(--accent-color-rgb), 0.2);
        }
        
        .dashboard-card:hover .icon-wrapper {
          transform: scale(1.1) rotate(5deg);
          box-shadow: 0 6px 16px rgba(var(--accent-color-rgb), 0.3);
        }
        
        .hover-indicator {
          opacity: 0;
          transition: all 0.35s ease;
          color: var(--accent-color);
          display: flex;
          align-items: center;
          font-size: 0.9rem;
          font-weight: 500;
        }
        
        .dashboard-card:hover .hover-indicator {
          opacity: 1;
          transform: translateY(0);
        }
        
        .card-accent-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background-color: var(--accent-color);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .dashboard-card:hover .card-accent-overlay {
          transform: scaleX(1);
        }
        
        .card-title {
          color: #1f2937;
          font-size: 1.1rem;
          position: relative;
        }
        
        /* Couleurs thématiques */
        .bg-primary-card { --accent-color: #2563eb; --accent-color-rgb: 37, 99, 235; }
        .bg-danger-card { --accent-color: #dc2626; --accent-color-rgb: 220, 38, 38; }
        .bg-warning-card { --accent-color: #d97706; --accent-color-rgb: 217, 119, 6; }
        .bg-success-card { --accent-color: #059669; --accent-color-rgb: 5, 150, 105; }
        .bg-info-card { --accent-color: #0284c7; --accent-color-rgb: 2, 132, 199; }
        
        /* Effet de surbrillance au survol */
        .dashboard-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 100%;
          background: linear-gradient(to bottom, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 100%);
          opacity: 0;
          transition: opacity 0.35s ease;
        }
        
        .dashboard-card:hover::before {
          opacity: 1;
        }
      `}</style>
    </div>
  );
};

export default ProductionDash;