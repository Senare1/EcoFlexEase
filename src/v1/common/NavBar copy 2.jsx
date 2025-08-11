import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import "bootstrap-icons/font/bootstrap-icons.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import '../../assets/css/navfooter.css';

const NavbarFooter = () => {
  const [activeMenu, setActiveMenu] = useState(null);

  const toggleMenu = (menu) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  const user = { unom: "John", uprenom: "Doe" }; // Example user data, replace with actual user state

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
                  className="nav-link " 
                  to="/gesflo/home" 
                  id="productsDropdown"
                  role="button" 
                  data-bs-toggle="dropdown" 
                  aria-expanded={activeMenu === 'products'}
                >
                  Accueil
                </Link>
                </li>
                <li className="nav-item">
                <Link 
                  className="nav-link " 
                  to="/gesflo/wallet-analyse" 
                  id="productsDropdown"
                  role="button" 
                  data-bs-toggle="dropdown" 
                  aria-expanded={activeMenu === 'products'}
                >
                  Analyse du portefeuille
                </Link>
                </li>
                <li className="nav-item">
                <Link 
                  className="nav-link " 
                  to="/gesflo/situation-financiere" 
                  id="productsDropdown"
                  role="button" 
                  data-bs-toggle="dropdown" 
                  aria-expanded={activeMenu === 'products'}
                >
                  Situation financière
                </Link>
                </li>
                <li className="nav-item">
                <Link 
                  className="nav-link " 
                  to="/gesflo/correspondance" 
                  id="productsDropdown"
                  role="button" 
                  data-bs-toggle="dropdown" 
                  aria-expanded={activeMenu === 'products'}
                >
                  Correspondance
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/gesflo/statistics">
                  Statisitiques
                </Link>
              </li>
            </ul>

            {/* Partie droite de la navbar */}
            <div className="d-flex align-items-center">
              {/* Icône d'alarme avec dropdown */}
              <div className="dropdown me-3">
                <button 
                  className="btn btn-light position-relative border-0" 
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
                <Link to="/profile" className='dropdown-item' >
                  <span style={{ fontWeight: 'bold', color: 'green' }}>
                    <i className="bi bi-person me-2"></i> {user ? `${user.unom} ${user.uprenom}` : "Profil"}
                  </span>
                  </Link>
                  <li><Link className="dropdown-item" to="/settings">              
                    <i className="bi bi-globe me-2"></i> 
                    A propos
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><Link className="dropdown-item text-danger" to="/logout">
                 <i className="bi bi-box-arrow-right me-2 text-danger"></i>
                  Déconnexion</Link></li>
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
            {<Outlet />}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-dark text-white py-4 mt-auto">
        <div className="container">
          <div className="row">
            <div className="text-center">
                <strong>
                    <span className="bigger-120">
                        <span className="text-primary">SANLAM-ALLIANZ</span>
                        &nbsp;Application &copy; 2024 - {new Date().getFullYear()}
                    </span>
                </strong>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default NavbarFooter;