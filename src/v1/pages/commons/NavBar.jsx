import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const NavBar = () => {
    const [activeMenu, setActiveMenu] = useState(null);

    const toggleMenu = (menu) => {
        setActiveMenu(activeMenu === menu ? null : menu);
    };

    const user = { unom: "John", uprenom: "Doe" }; // Example user data, replace with actual user state

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
            <div className="container-fluid">
                {/* Logo à gauche */}
                <Link className="navbar-brand me-5" to="/gesflo/home">
                    <img
                        src="images/vehicule_assure.jpeg"
                        alt="Ap"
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
                            className="nav-item "
                            onMouseEnter={() => toggleMenu('accueil')}
                            onMouseLeave={() => toggleMenu(null)}
                        >
                            <Link
                                className="nav-link "
                                to="/gesflo/home"
                            >
                                <i class="bi bi-house me-2"></i>Accueil
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                className="nav-link "
                                to="/gesflo/wallet-analyse"
                            >
                                <i class="bi bi-graph-up-arrow me-2"></i>Analyse du portefeuille
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                className="nav-link "
                                to="/gesflo/situation-financiere"
                            >
                                <i class="bi bi-graph-up-arrow me-2"></i>Situation financière
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                className="nav-link "
                                to="/gesflo/correspondance"
                            >
                                <i class="bi bi-graph-up-arrow me-2"></i>Correspondance
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/gesflo/statistics">
                                <i class="bi bi-graph-up-arrow me-2"></i> Statisitiques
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
                                    src="images/vehicule_assure.jpeg"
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
                                <li><Link className="dropdown-item" to="/about">
                                    <i className="bi bi-globe me-2"></i>
                                    A propos
                                </Link>
                                </li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><Link className="dropdown-item text-danger" onClick={() => {}}>
                                    <i className="bi bi-box-arrow-right me-2 text-danger"></i>
                                    Déconnexion</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default NavBar