import React, { useContext, useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import useBodyClass from '../../hooks/useBodyClass';
import AuthContext from '../../contexts/AuthContext';

const LayoutPage = ({ tabs }) => {
    const [activeTab, setActiveTab] = useState(null);
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext);

    useBodyClass("hold-transition");
    useBodyClass("sidebar-mini");
    useBodyClass("layout-fixed");

    // Sauvegarde et récupération du chemin actuel
    useEffect(() => {
        localStorage.setItem("currentUrl", pathname);
    }, [pathname]);

    useEffect(() => {
        const savedUrl = localStorage.getItem("currentUrl") || "/dash";
        if (pathname === "/") {
            navigate(savedUrl);
        }
    }, [navigate, pathname]);

    // Sauvegarde et récupération de l'onglet actif
    useEffect(() => {
        const savedTab = localStorage.getItem("activeTab");
        if (savedTab) {
            setActiveTab(savedTab);
        }
    }, []);

    const toggleTab = (tabName) => {
        const newTab = activeTab === tabName ? null : tabName;
        setActiveTab(newTab);
        localStorage.setItem("activeTab", newTab);
    };

    return (
        <div className="wrapper">
            {/* Navbar */}
            <nav className="main-header navbar navbar-expand navbar-white navbar-light">
                <ul className="navbar-nav">
                    <li className="nav-item">
                        <a className="nav-link" data-widget="pushmenu" href="#" role="button">
                            <i className="fas fa-bars"></i>
                        </a>
                    </li>
                </ul>
                <ul className="navbar-nav ml-auto">
                    <li className="nav-item dropdown">
                        <a className="nav-link" data-toggle="dropdown" href="#">
                            <img
                                src="/images/logo_ecobank.png"
                                alt="User Image"
                                width={25}
                                className="rounded-circle"
                                style={{ opacity: 0.9 }}
                            />
                        </a>
                        <div className="dropdown-menu dropdown-menu-md dropdown-menu-right">
                            <span className="dropdown-item" style={{ fontWeight: 'bold', color: 'green' }}>
                                <i className="fas fa-user mr-2"></i> {user?.fullName ?? "Compte"}
                            </span>
                            <Link to="/logout" className="dropdown-item" onClick={logout} style={{ color: 'red' }}>
                                <i className="fa fa-toggle-off mr-2"></i> Déconnexion
                            </Link>
                        </div>
                    </li>
                </ul>
            </nav>

            {/* Sidebar */}
            <aside className="main-sidebar sidebar-dark-primary elevation-4">
                <a href="#" className="brand-link">
                    <img
                        src="/images/logo_ecobank.png"
                        alt="Ecobank Logo"
                        className="brand-image img-circle elevation-3"
                        style={{ opacity: 0.9 }}
                    />
                    <span className="brand-text font-weight-light">FlexEase</span>
                </a>
                <div className="sidebar">
                    <nav className="mt-2">
                        <ul className="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu" data-accordion="false">
                            {tabs.map((tab, index) => {
                                const isTabActive = activeTab === tab.name;
                                const hasChildren = tab.children && tab.children.length > 0;
                                return (
                                    <li key={index} className={`nav-item ${isTabActive ? 'menu-open' : ''}`}>
                                        {tab.link ? (
                                            <Link to={tab.link} className={`nav-link ${pathname === tab.link ? 'active' : ''}`}>
                                                <i className={`nav-icon ${tab.icon}`}></i>
                                                <p>{tab.label}</p>
                                            </Link>
                                        ) : (
                                            <div className={`nav-link ${isTabActive ? 'active' : ''}`} onClick={() => toggleTab(tab.name)}>
                                                <i className={`nav-icon ${tab.icon}`}></i>
                                                <p>
                                                    {tab.label}
                                                    {hasChildren && (
                                                        <i className={`right fas ${isTabActive ? 'fa-angle-left' : 'fa-angle-right'}`}></i>
                                                    )}
                                                </p>
                                            </div>
                                        )}
                                        {hasChildren && (
                                            <ul className={`nav nav-treeview ${isTabActive ? '' : 'd-none'}`}>
                                                {tab.children.map((child, childIndex) => (
                                                    <li key={childIndex} className="nav-item">
                                                        <Link to={child.link} className={`nav-link ${pathname === child.link ? 'active' : ''}`}>
                                                            <i className={`nav-icon ${child.icon}`}></i>
                                                            <p>{child.label}</p>
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                </div>
            </aside>

            {/* Content Wrapper */}
            <div className="content-wrapper">
                <Outlet />
            </div>

            {/* Footer */}
            <footer className="main-footer fixed">
                <strong>
                    Copyright © {2024} - {new Date().getFullYear()}
                    {"  "}
                    <a style={{ color: 'blue' }} href="https://www.ecobank.com/">Ecobank Burkina - ETI</a>.
                </strong>
                Tous droits réservés.
                <div className="float-right d-none d-sm-inline-block">
                    <b>Version</b> 1.0.0
                </div>
            </footer>
        </div>
    );
};

export default LayoutPage;
