import React, { useEffect, useRef } from 'react';
import { Modal } from 'bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // indispensable

const BootstrapModal = ({ isOpen, onClose, title, children }) => {
  const modalRef = useRef(null);
  const modalInstance = useRef(null);

  useEffect(() => {
    if (modalRef.current && !modalInstance.current) {
      modalInstance.current = new Modal(modalRef.current, {
        backdrop: 'static',
        keyboard: false,
      });

      modalRef.current.addEventListener('hidden.bs.modal', () => {
        if (onClose) onClose();
      });
    }

    if (isOpen && modalInstance.current) {
      modalInstance.current.show();
    } else if (!isOpen && modalInstance.current) {
      modalInstance.current.hide();
    }
  }, [isOpen, onClose]);

  // Dispose seulement au démontage
  useEffect(() => {
    return () => {
      if (modalInstance.current) {
        modalInstance.current.dispose();
        modalInstance.current = null;
      }
    };
  }, []);

  return (
    <div
      className="modal fade"
      tabIndex="-1"
      aria-hidden="true"
      ref={modalRef}
    >
      <div className="modal-dialog modal-xl">
        <div className="modal-content">
          {/* Header */}
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Fermer"></button>
          </div>

          {/* Body */}
          <div className="modal-body">{children}</div>

          {/* Footer */}
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BootstrapModal;
