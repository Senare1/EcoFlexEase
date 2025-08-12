import React from 'react';
import { Link } from 'react-router-dom';

const ProductionDash = () => {
  const dashboardItems = [
    {
      title: "Véhicules assurés",
      link: "/assures/production/vehicules/vehicules-assures",
      icon: "fas fa-car text-primary",
      bgColor: "bg-light-primary"
    },
    {
      title: "Véhicules non assurés",
      link: "/assures/production/vehicules/vehicules-non-assures",
      icon: "fas fa-car-crash text-danger",
      bgColor: "bg-light-danger"
    },
    {
      title: "Véhicules non renouvelés",
      link: "/assures/production/vehicules/vehicules-non-renouveles",
      icon: "fas fa-history text-warning",
      bgColor: "bg-light-warning"
    },
    {
      title: "Nouveau véhicule",
      link: "/assures/production/vehicules/vehicule-new",
      icon: "fas fa-plus-circle text-success",
      bgColor: "bg-light-success"
    },
    {
      title: "Demandes en cours",
      link: "/assures/production/avenants/demandes-en-cours",
      icon: "fas fa-tasks text-info",
      bgColor: "bg-light-info"
    }
  ];

  return (
    <div className="container-fluid py-4">
      <div className="row">
        {dashboardItems.map((item, index) => (
          <div key={index} className="col-md-4 col-sm-6 mb-4">
            <Link 
              to={item.link} 
              className={`card dashboard-card ${item.bgColor} h-100 text-decoration-none`}
            >
              <div className="card-body text-center p-4">
                <div className="icon-wrapper mb-3">
                  <i className={`${item.icon} fa-3x`}></i>
                </div>
                <h5 className="card-title font-weight-bold text-dark">{item.title}</h5>
                <div className="hover-indicator">
                  <i className="fas fa-chevron-right"></i>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
      
      {/* Styles intégrés */}
      <style jsx>{`
        .dashboard-card {
          border-radius: 15px;
          transition: all 0.3s ease;
          border: none;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .dashboard-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
        }
        .icon-wrapper {
          transition: all 0.3s ease;
        }
        .dashboard-card:hover .icon-wrapper {
          transform: scale(1.1);
        }
        .hover-indicator {
          opacity: 0;
          transition: all 0.3s ease;
          color: #6c757d;
        }
        .dashboard-card:hover .hover-indicator {
          opacity: 1;
        }
        .bg-light-primary { background-color: #e3f2fd; }
        .bg-light-danger { background-color: #ffebee; }
        .bg-light-warning { background-color: #fff8e1; }
        .bg-light-success { background-color: #e8f5e9; }
        .bg-light-info { background-color: #e1f5fe; }
      `}</style>
    </div>
  );
};

export default ProductionDash;