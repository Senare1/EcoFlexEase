import React from 'react';

const ShowModal = ({ element, label, targetButton, columnLabels, columnValues }) => {
  if (!element) {
    return null;
  }

  return (
    <div 
      className="modal fade" 
      id={targetButton} 
      tabIndex="-1" 
      aria-labelledby={`${targetButton}ModalLabel`} 
      aria-hidden="true"
    >
      <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content border-0 shadow-lg">
          
          {/* En-tête du modal */}
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title fs-5 fw-bold" id={`${targetButton}ModalLabel`}>
              {label || "Détails de l'élément"}
            </h5>
            <button 
              type="button" 
              className="btn-close btn-close-white" 
              data-bs-dismiss="modal" 
              aria-label="Close"
            ></button>
          </div>

          {/* Corps du modal */}
          <div className="modal-body p-4">
            <div className="row g-3">
              {columnLabels && columnValues ? (
                columnLabels.map((label, index) => (
                  <DetailItem
                    key={`${label}-${index}`}
                    label={label}
                    value={element[columnValues[index]]}
                  />
                ))
              ) : (
                Object.entries(element).map(([key, value], index) => (
                  <DetailItem
                    key={`${key}-${index}`}
                    label={formatLabel(key)}
                    value={value}
                  />
                ))
              )}
            </div>
          </div>

          {/* Pied de page du modal */}
          <div className="modal-footer bg-light">
            <button 
              type="button" 
              className="btn btn-outline-secondary" 
              data-bs-dismiss="modal"
            >
              <i className="bi bi-x-lg me-2"></i>
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Composant pour afficher chaque détail
const DetailItem = ({ label, value }) => (
  <div className="col-12 col-md-6">
    <div className="border rounded p-3 h-100 bg-white shadow-sm">
      <h6 className="fw-bold text-primary mb-2">{label}</h6>
      <p className="mb-0 text-break">
        {value !== null && value !== undefined ? value.toString() : '—'}
      </p>
    </div>
  </div>
);

// Fonction helper pour formater les labels
const formatLabel = (key) => {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .replace(/_/g, ' ');
};

export default ShowModal;