import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import '../../../src/assets/css/modal_animation.css';

const MODAL_STYLES = {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    backgroundColor: "#FFF",
    padding: "2rem",
    zIndex: 1000,
    width: "80%",
    maxWidth: "1000px",
    maxHeight: "80vh",
    borderRadius: "4px",
    overflowY: "auto",
    opacity: 0,
    animation: "custom_modal-show 0.5s forwards"
}

const OVERLAY_STYLES = { 
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(77, 75, 75, 0.5)",
    zIndex: 999,
    animation: "custom_modal-overlay-show 1s forwards"
}

const CLOSE_BUTTON_STYLES = {
    position: "absolute",
    top: "00px",
    right: "20px",
    background: "none",
    border: "none",
    fontSize: "1.5rem",
    cursor: "pointer",
    color: "#666",
    transition: "transform 0.2s ease",
}

const GrantingForModal = ({ isOpen, onClose }) => {

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            document.body.style.overflow = 'hidden';
            document.addEventListener('keydown', handleEscape);
        }

        return () => {
            document.body.style.overflow = 'unset';
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return ReactDOM.createPortal(
        <>
            <div 
                style={OVERLAY_STYLES} 
                onClick={onClose}
                role="presentation"
                className="custom_modal-overlay"
            />
            <div style={MODAL_STYLES} role="presentation" aria-modal="true" className="custom_modal-modal">
                <button 
                    style={CLOSE_BUTTON_STYLES}
                    onClick={onClose}
                    aria-label="Fermer la modal"
                    onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.1)"}
                    onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
                >
                    <span id='close_button' style={{ fontWeight: "bolder", fontSize: "2rem", color: "gray" }}>×</span>
                </button>
                <div style={{ padding: '1rem' }}>
                  <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quam voluptas dolorem voluptatum deserunt necessitatibus praesentium non maxime perferendis esse velit, tenetur illo deleniti sunt eum repellat reprehenderit quisquam fuga modi!</p>
                </div>
            </div>
        </>,
        document.getElementById('portal')
    );
}

export default GrantingForModal;