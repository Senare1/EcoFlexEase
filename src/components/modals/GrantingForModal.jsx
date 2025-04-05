import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';

const MODAL_STYLES = {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    backgroundColor: "#FFF",
    padding: "2rem",
    zIndex: 1000,
    width: "80%",
    maxWidth: "600px",
    maxHeight: "80vh",
    borderRadius: "8px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
    overflowY: "auto"
}

const OVERLAY_STYLES = { 
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 999
}

const CLOSE_BUTTON_STYLES = {
    position: "absolute",
    top: "10px",
    right: "10px",
    background: "none",
    border: "none",
    fontSize: "1.5rem",
    cursor: "pointer",
    color: "#666"
}

const GrantingForModal = ({ isOpen, onClose }) => {

  //Definitions de mes states
  const [materials, setMaterials] = React.useState([]);
  const [granting_motives, setGrantingMotive] = React.useState([]);
  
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
            />
            <div style={MODAL_STYLES} role="dialog" aria-modal="true">
                <button 
                    style={CLOSE_BUTTON_STYLES}
                    onClick={onClose}
                    aria-label="Fermer la modal"
                >
                    ×
                </button>
                <div style={{ padding: '1rem' }}>
                  <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quam voluptas dolorem voluptatum deserunt necessitatibus praesentium non maxime perferendis esse velit, tenetur illo deleniti sunt eum repellat reprehenderit quisquam fuga modi!</p>
                </div>
            </div>
        </>,
        document.getElementById('root')
    );
}

export default GrantingForModal;