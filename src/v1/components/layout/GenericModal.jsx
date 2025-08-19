import React from "react";

const GenericModal = ({ id, title, children, size = "lg" }) => {
  return (
    <div
      className="modal fade"
      id={id}
      tabIndex="-1"
      aria-labelledby={`${id}Label`}
      aria-hidden="true"
    >
      <div
        className={`modal-dialog modal-${size} modal-dialog-centered modal-dialog-scrollable`}
      >
        <div className="modal-content">
          {/* Header */}
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title fw-bold" id={`${id}Label`}>
              {title}
            </h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>

          {/* Body (contenu passé en children) */}
          <div className="modal-body">{children}</div>

          {/* Footer (optionnel, uniquement si tu passes des actions dans children) */}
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

export default GenericModal;
