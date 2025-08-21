import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import UserAvatar from "../../components/ui/UserAvatar";
import logo192 from "../../../assets/images/logo192.png";
import { useAuth } from "../../components/contexts/AuthContext";

const NavBar = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const {logout} = useAuth();
  
  const toggleMenu = (menu) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // Fonction pour vérifier si la route est active
  const isActive = (path, exact = false) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  const user = { unom: "John", uprenom: "Doe" };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid px-3 px-md-4">
        {/* Logo avec texte visible */}
        <Link
          className={`navbar-brand d-flex align-items-center me-4 ${isActive("/gesflo/home", true) ? "active" : ""
            }`}
          to="/gesflo/home"
          style={{ minWidth: "160px" }}
        >
          <img
            src={logo192}
            alt="Logo GesFlo"
            width="40"
            height="40"
            className="d-inline-block align-top rounded-circle me-2 border border-2 border-white"
          />
          <span className="font-weight-bold d-none d-sm-inline">GesFlo</span>
        </Link>

        {/* Bouton toggle mobile amélioré */}
        <button
          className="navbar-toggler border-0 py-2"
          type="button"
          onClick={toggleMobileMenu}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Contenu principal de la navbar */}
        <div
          className={`collapse navbar-collapse ${mobileMenuOpen ? "show" : ""}`}
          id="navbarContent"
        >
          <ul className="navbar-nav me-auto">
            {/* Items de menu avec icônes appropriées */}
            <li
              className="nav-item"
              onMouseEnter={() => toggleMenu("accueil")}
              onMouseLeave={() => toggleMenu(null)}
            >
              <Link
                className={`nav-link ${isActive("/gesflo/home") ? "active" : ""}`}
                to="/gesflo/home"
              >
                <i className="bi bi-house me-2"></i>Accueil
              </Link>
            </li>

            <li className="nav-item mx-1">
              <Link
                className={`nav-link d-flex align-items-center py-2 px-3 ${isActive("/gesflo/wallet-analyse") ? "active" : ""
                  }`}
                to="/gesflo/wallet-analyse"
              >
                <i
                  className="bi bi-pie-chart me-2"
                  style={{ fontSize: "1.1rem" }}
                ></i>
                <span>Analyse du portefeuille</span>
              </Link>
            </li>

            <li className="nav-item mx-1">
              <Link
                className={`nav-link d-flex align-items-center py-2 px-3 ${isActive("/gesflo/situation-financiere") ? "active" : ""
                  }`}
                to="/gesflo/situation-financiere"
              >
                <i
                  className="bi bi-cash-coin me-2"
                  style={{ fontSize: "1.1rem" }}
                ></i>
                <span>Situation financière</span>
              </Link>
            </li>

            <li className="nav-item mx-1">
              <Link
                className={`nav-link d-flex align-items-center py-2 px-3 ${isActive("/gesflo/correspondance") ? "active" : ""
                  }`}
                to="/gesflo/correspondance"
              >
                <i
                  className="bi bi-envelope me-2"
                  style={{ fontSize: "1.1rem" }}
                ></i>
                <span>Correspondance</span>
              </Link>
            </li>

            <li className="nav-item mx-1">
              <Link
                className={`nav-link d-flex align-items-center py-2 px-3 ${isActive("/gesflo/statistics") ? "active" : ""
                  }`}
                to="/gesflo/statistics"
              >
                <i
                  className="bi bi-bar-chart me-2"
                  style={{ fontSize: "1.1rem" }}
                ></i>
                <span>Statistiques</span>
              </Link>
            </li>
          </ul>

          {/* ... reste du code inchangé ... */}
          {/* Section utilisateur et notifications */}
          <div className="d-flex align-items-center ms-lg-3 mt-3 mt-lg-0">
            {/* Notifications */}
            <div className="dropdown me-2 me-lg-3">
              <button
                className="btn btn-link text-white position-relative p-2"
                id="alarmDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="bi bi-bell" style={{ fontSize: "1.3rem" }}></i>
                <span className="position-absolute top-50 start-80 translate-middle badge rounded-pill bg-danger">
                  3<span className="visually-hidden">Notifications</span>
                </span>
              </button>
              <ul
                className="dropdown-menu dropdown-menu-end border-0 shadow"
                aria-labelledby="alarmDropdown"
                style={{ minWidth: "280px" }}
              >
                <li>
                  <h6 className="dropdown-header d-flex justify-content-between">
                    <span>Notifications</span>
                    <small className="text-primary">3 nouvelles</small>
                  </h6>
                </li>
                <li>
                  <Link className="dropdown-item py-2" to="#">
                    <div className="d-flex">
                      <i className="bi bi-chat-text-fill text-primary me-2"></i>
                      <div>
                        <div>Nouveau message</div>
                        <small className="text-muted">Il y a 5 min</small>
                      </div>
                    </div>
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item py-2" to="#">
                    <div className="d-flex">
                      <i className="bi bi-download text-primary me-2"></i>
                      <div>
                        <div>Mise à jour disponible</div>
                        <small className="text-muted">Il y a 1 heure</small>
                      </div>
                    </div>
                  </Link>
                </li>
                <li>
                  <hr className="dropdown-divider my-1" />
                </li>
                <li>
                  <Link
                    className="dropdown-item text-center text-primary py-2"
                    to="#"
                  >
                    Voir toutes
                  </Link>
                </li>
              </ul>
            </div>

            {/* Profil utilisateur */}
            <div className="dropdown">
              <button
                className="btn btn-link text-white d-flex align-items-center p-0"
                id="profileDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                {logo192 ? <div className="position-relative me-2">
                  <img
                    src={logo192}
                    alt="Profile"
                    width="40"
                    height="40"
                    className="rounded-circle border border-2 border-white"
                  />
                  <span className="position-absolute bottom-0 end-0 p-1 bg-success border border-2 border-white rounded-circle"></span>
                </div> :
                  <UserAvatar user={user} />}
              </button>
              <ul
                className="dropdown-menu dropdown-menu-end border-0 shadow mt-2"
                aria-labelledby="profileDropdown"
                style={{ minWidth: "220px" }}
              >
                <li>
                  <Link to="/profile" className="dropdown-item py-2">
                    <i className="bi bi-person me-2"></i>
                    Mon profil
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item py-2" to="/about">
                    <i className="bi bi-info-circle me-2"></i>À propos
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item py-2" to="/support">
                    <i className="bi bi-question-circle me-2 text-success"></i>Aide
                  </Link>
                </li>
                <li>
                  <hr className="dropdown-divider my-1" />
                </li>
                <li>
                  <Link
                    className="dropdown-item py-2 text-danger"
                    onClick={logout}
                  >
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Déconnexion
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Styles CSS pour améliorer l'apparence */}
      <style>{`
  .navbar {
    background-color: #2c3e50 !important;
    padding: 0.5rem 0;
  }
  
  .navbar-brand {
    font-size: 1.25rem;
  }
  
  .nav-link {
    color: rgba(255, 255, 255, 0.85) !important;
    font-weight: 500;
    transition: all 0.2s ease;
    border-radius: 4px;
  }
  
  .nav-link:hover, .nav-link:focus {
    color: white !important;
    background-color: rgba(0, 123, 255, 0.5) !important;
  }
  
  .nav-link.active {
    color: white !important;
    background-color: #007bff !important; /* Bleu vif pour l'état actif */
    box-shadow: 0 2px 4px rgba(0, 123, 255, 0.4);
  }
  
  .navbar-brand.active {
    color: white !important;
  }
  
  .dropdown-menu {
    border-radius: 8px;
  }
  
  .dropdown-item {
    padding: 0.5rem 1rem;
    transition: all 0.2s ease;
  }
  
  .dropdown-item:hover, .dropdown-item:focus {
    background-color: #f8f9fa !important;
  }
  
  @media (max-width: 991.98px) {
    .navbar-collapse {
      padding: 1rem;
      background-color: #2c3e50;
      border-radius: 0 0 8px 8px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    
    .nav-item {
      margin-bottom: 0.5rem;
    }
    
    .nav-link {
      padding: 0.75rem 1rem !important;
    }
    
    .nav-link.active {
      background-color: #007bff !important;
    }
  }
`}</style>
    </nav>
  );
};

export default NavBar;