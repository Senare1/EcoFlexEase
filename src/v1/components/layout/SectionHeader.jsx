import React from 'react';
import '../../../assets/css/sectionHeader.css'; 
// Assuming you have a CSS file for styles
const SectionHeader = ({
  label,
  hasAdd = false,
  addButtonTarget = '',
  addButtonTitle = 'Ajouter',
  icon = 'bi bi-plus-lg',
  className = '',
  children,
  handleDownload
}) => {
  if(handleDownload) {
    console.log("Defini")
  }
  return (
    <div className={`card-header bg-white d-flex flex-wrap align-items-center justify-content-between p-1 ${className}`}>
      {/* Titre */}
      <div className="d-flex align-items-center mb-2 mb-md-0">
        <h3 className="h4 text-uppercase fw-bold mb-0 ps-2 border-start border-4 border-primary" style={{ color: '#343a40' }}>
          {label}
        </h3>
      </div>

      {/* Actions à droite */}
      <div className="d-flex align-items-center gap-2">
        {children && (
          <div className="d-flex gap-2 align-items-center">{children}</div>
        )}

        {/* Dropdown Export */}
        <div className="dropdown">
          <button
            className="btn btn-outline-primary btn-sm d-flex align-items-center fw-bold"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            title="Exporter le contenu"
          >
            <i className="bi bi-download me-2 text-success"></i>
            Exporter
          </button>
          <ul className="dropdown-menu dropdown-menu-end border-0 shadow-sm">
            <li>
              <button className="dropdown-item d-flex align-items-center fw-bold text-uppercase">
                <i className="bi bi-file-earmark-text me-2 text-info"></i>
                En CSV
              </button>
            </li>
            <li>
              <button className="dropdown-item d-flex align-items-center fw-bold text-uppercase">
                <i className="bi bi-file-earmark-pdf me-2 text-danger"></i>
                En PDF
              </button>
            </li>
            <li>
              <button className="dropdown-item d-flex align-items-center fw-bold text-uppercase">
                <i className="bi bi-file-earmark-excel me-2 text-success"></i>
                En Excel
              </button>
            </li>
          </ul>
        </div>

        {/* Bouton Ajouter */}
        {hasAdd && (
          <button
            className="btn btn-primary rounded-circle p-2 d-flex align-items-center justify-content-center"
            data-bs-toggle="modal"
            data-bs-target={`#${addButtonTarget}`}
            title={addButtonTitle}
            type="button"
            style={{ width: '40px', height: '40px' }}
          >
            <i className={icon} />
          </button>
        )}
      </div>
    </div>
  );
};

export default SectionHeader;