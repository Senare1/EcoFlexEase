import React from 'react';
import ReactDOM from 'react-dom';
import {
  MODAL_STYLES,
  OVERLAY_STYLES,
  CLOSE_BUTTON_STYLES,
} from '../constants/constants';

const ModaleBody = ({ children, onClose }) => {
  const modalContent = (
    <>
      <div
        style={OVERLAY_STYLES}
        onClick={onClose}
        role="dialog"
        className="custom_modal-overlay"
      />
      <div
        style={MODAL_STYLES}
        role="dialog"
        aria-modal="true"
        className="custom_modal-modal"
      >
        <button
          style={CLOSE_BUTTON_STYLES}
          onClick={onClose}
          aria-label="Fermer la modal"
          onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
          onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <span
            id="close_button"
            style={{ fontWeight: 'bolder', fontSize: '2rem', color: 'gray' }}
          >
            ×
          </span>
        </button>
        <section>{children}</section>
      </div>
    </>
  );

  return ReactDOM.createPortal(modalContent, document.getElementById('portal'));
};

export default ModaleBody;
