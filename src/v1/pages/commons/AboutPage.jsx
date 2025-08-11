import React from 'react';

const AboutPage = () => {
  return (
    <section className="content">
      <div className="container py-5">
        <div className="row justify-content-center mb-4">
          <div className="col-lg-8 text-center">
            <h1 className="display-5 fw-bold text-primary mb-3">À propos de GESFLO</h1>
            <p className="lead text-muted">
              GESFLO est une plateforme de gestion de flotte et de contrats d’assurance conçue pour faciliter
              la gestion des véhicules, des polices d’assurance, des sinistres et bien plus.
            </p>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow-sm h-100 border-0">
              <div className="card-body text-center">
                <i className="fas fa-car fa-3x text-primary mb-3"></i>
                <h5 className="card-title fw-bold">Gestion des véhicules</h5>
                <p className="card-text text-muted">
                  Suivez l’état, les informations techniques et les documents de tous les véhicules de votre flotte.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm h-100 border-0">
              <div className="card-body text-center">
                <i className="fas fa-file-contract fa-3x text-success mb-3"></i>
                <h5 className="card-title fw-bold">Polices & Avenants</h5>
                <p className="card-text text-muted">
                  Gérez vos polices d’assurance, leurs échéances, et les avenants associés de façon centralisée.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm h-100 border-0">
              <div className="card-body text-center">
                <i className="fas fa-exclamation-triangle fa-3x text-danger mb-3"></i>
                <h5 className="card-title fw-bold">Gestion des sinistres</h5>
                <p className="card-text text-muted">
                  Déclarez, suivez et analysez les sinistres pour optimiser la prévention et la réactivité.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-5 justify-content-center">
          <div className="col-md-8 text-center">
            <h4 className="fw-bold mb-3">Notre mission</h4>
            <p className="text-muted">
              Simplifier la gestion de la flotte et des contrats d’assurance grâce à une solution intuitive, performante et accessible.
            </p>
            <p className="text-muted">
              Développé dans le cadre d’un projet professionnel, GESFLO s’adapte aux besoins des entreprises et institutions.
            </p>
          </div>
        </div>

        <div className="text-center mt-4">
          <small className="text-muted">© {new Date().getFullYear()} GESFLO - Tous droits réservés.</small>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
