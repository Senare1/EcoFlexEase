import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import "bootstrap-icons/font/bootstrap-icons.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import '../../assets/css/navfooter.css';

const NavbarFooter = () => {
  const [activeMenu, setActiveMenu] = useState(null);

  const toggleMenu = (menu) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div className="container-fluid">
          {/* Logo à gauche */}
          <Link className="navbar-brand me-5" to="/">
            <img 
              src="images/logo192.png" 
              alt="App Logo" 
              width="40" 
              height="40" 
              className="d-inline-block align-top rounded-circle"
            />
            <span className="ms-2 d-none d-md-inline">GesFlo</span>
          </Link>

          {/* Bouton toggle pour mobile */}
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarContent"
            aria-controls="navbarContent" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Contenu de la navbar */}
          <div className="collapse navbar-collapse" id="navbarContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {/* Menu principal avec sous-menus */}
              <li 
                className={`nav-item dropdown ${activeMenu === 'products' ? 'show' : ''}`}
                onMouseEnter={() => toggleMenu('products')}
                onMouseLeave={() => toggleMenu(null)}
              >
                <Link 
                  className="nav-link dropdown-toggle" 
                  to="/products" 
                  id="productsDropdown"
                  role="button" 
                  data-bs-toggle="dropdown" 
                  aria-expanded={activeMenu === 'products'}
                >
                  Produits
                </Link>
                <ul 
                  className={`dropdown-menu ${activeMenu === 'products' ? 'show' : ''}`} 
                  aria-labelledby="productsDropdown"
                >
                  <li>
                    <Link className="dropdown-item" to="/products/electronics">
                      Électronique
                    </Link>
                  </li>
                  <li>
                    <div className="dropdown-submenu">
                      <Link 
                        className="dropdown-item dropdown-toggle" 
                        to="/products/clothing"
                      >
                        Vêtements
                      </Link>
                      <ul className="dropdown-menu">
                        <li>
                          <Link className="dropdown-item" to="/products/clothing/men">
                            Hommes
                          </Link>
                        </li>
                        <li>
                          <Link className="dropdown-item" to="/products/clothing/women">
                            Femmes
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </li>
                </ul>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/services">
                  Services
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/contact">
                  Contact
                </Link>
              </li>
            </ul>

            {/* Partie droite de la navbar */}
            <div className="d-flex align-items-center">
              {/* Icône d'alarme avec dropdown */}
              <div className="dropdown me-3">
                <button 
                  className="btn btn-light position-relative" 
                  id="alarmDropdown" 
                  data-bs-toggle="dropdown" 
                  aria-expanded="false"
                >
                  <i className="bi bi-bell-fill"></i>
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    3
                  </span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="alarmDropdown">
                  <li><h6 className="dropdown-header">Notifications</h6></li>
                  <li><Link className="dropdown-item" to="#">Nouveau message</Link></li>
                  <li><Link className="dropdown-item" to="#">Mise à jour disponible</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><Link className="dropdown-item" to="#">Voir toutes</Link></li>
                </ul>
              </div>

              {/* Profil avec dropdown */}
              <div className="dropdown">
                <button 
                  className="btn btn-light dropdown-toggle d-flex align-items-center" 
                  id="profileDropdown" 
                  data-bs-toggle="dropdown" 
                  aria-expanded="false"
                >
                  <img 
                    src="images/logo192.png" 
                    alt="Profile" 
                    width="32" 
                    height="32" 
                    className="rounded-circle me-2"
                  />
                  <span className="d-none d-md-inline">John Doe</span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="profileDropdown">
                  <li><Link className="dropdown-item" to="/profile">Mon profil</Link></li>
                  <li><Link className="dropdown-item" to="/settings">Paramètres</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><Link className="dropdown-item" to="/logout">Déconnexion</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Contenu principal */}
      <main className="flex-grow-1 p-4">
        {/* Le contenu de votre page ira ici */}
        <div className="container">
          <h1>Contenu principal</h1>
          <p>Votre contenu va ici...</p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-dark text-white py-4 mt-auto">
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-4 mb-md-0">
              <h5>À propos</h5>
              <p>Notre application offre les meilleures solutions pour vos besoins.</p>
            </div>
            <div className="col-md-2 mb-4 mb-md-0">
              <h5>Liens</h5>
              <ul className="list-unstyled">
                <li><Link to="/" className="text-white">Accueil</Link></li>
                <li><Link to="/products" className="text-white">Produits</Link></li>
                <li><Link to="/services" className="text-white">Services</Link></li>
                <li><Link to="/contact" className="text-white">Contact</Link></li>
              </ul>
            </div>
            <div className="col-md-3 mb-4 mb-md-0">
              <h5>Contact</h5>
              <address>
                <p>123 Rue Exemple<br />Ville, Pays</p>
                <p>Email: contact@example.com<br />Tél: +123 456 789</p>
              </address>
            </div>
            <div className="col-md-3">
              <h5>Réseaux sociaux</h5>
              <div className="d-flex gap-3">
                <a href="#" className="text-white"><i className="bi bi-facebook"></i></a>
                <a href="#" className="text-white"><i className="bi bi-twitter"></i></a>
                <a href="#" className="text-white"><i className="bi bi-instagram"></i></a>
                <a href="#" className="text-white"><i className="bi bi-linkedin"></i></a>
              </div>
            </div>
          </div>
          <hr className="my-4" />
          <div className="row">
            <div className="col-md-6 text-center text-md-start">
              <p className="mb-0">&copy; 2023 Mon Application. Tous droits réservés.</p>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <p className="mb-0">
                <Link to="/privacy" className="text-white me-3">Confidentialité</Link>
                <Link to="/terms" className="text-white">Conditions</Link>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default NavbarFooter;