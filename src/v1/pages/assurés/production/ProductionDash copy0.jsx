import React from 'react';
import { Link } from 'react-router-dom';

const ProductionDash = () => {
  const dashboardItems = [
    {
      title: "Véhicules assurés",
      link: "/assures/vehicules/vehicules-assures",
      icon: "fas fa-car text-white",
      bgColor: "rgba(0, 123, 255, 0.7)",
      image: "/images/vehicule_assure.jpeg"
    },
    {
      title: "Véhicules non assurés",
      link: "/assures/vehicules/vehicules-non-assures",
      icon: "fas fa-car-crash text-white",
      bgColor: "rgba(220, 53, 69, 0.7)",
      image: "/images/vehicule_non_assure.jpeg"
    },
    {
      title: "Véhicules non renouvelés",
      link: "/assures/vehicules/vehicules-non-renouveles",
      icon: "fas fa-history text-white",
      bgColor: "rgba(255, 193, 7, 0.7)",
      image: "/images/vehicule_non_renouvele.jpeg"
    },
    {
      title: "Nouveau véhicule",
      link: "/assures/vehicules/vehicule-new",
      icon: "fas fa-plus-circle text-white",
      bgColor: "rgba(40, 167, 69, 0.7)",
      image: "/images/vehicule_new.jpeg"
    },
    {
      title: "Demandes en cours",
      link: "/assures/avenants/demandes-en-cours",
      icon: "fas fa-tasks text-white",
      bgColor: "rgba(23, 162, 184, 0.7)",
      image: "/images/vehicule_new.jpeg"
    }
  ];
  return (
    <div className="container-fluid py-4">
      <div className="row">
        {dashboardItems.map((item, index) => (
          <div key={index} className="col-md-4 col-sm-6 mb-4">
            <Link 
              to={item.link} 
              className="card dashboard-card h-100 text-decoration-none position-relative"
              style={{ minHeight: '200px' }}
            >
              {/* Conteneur d'image optimisé */}
              <div 
                className="card-img-background"
                style={{
                  backgroundImage: `url(${item.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  height: '100%',
                  width: '100%',
                  position: 'absolute',
                  zIndex: 0,
                  imageRendering: 'optimizeQuality'
                }}
              />
              
              {/* Overlay de contenu */}
              <div 
                className="card-body d-flex flex-column justify-content-center align-items-center"
                style={{
                  position: 'relative',
                  zIndex: 1,
                  color: 'white'
                }}
              >
                {!item.image && <i className={`${item.icon} fa-3x mb-3`}></i>}
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductionDash;