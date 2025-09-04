const MODAL_STYLES = {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    backgroundColor: "#FFF",
    padding: "2rem",
    zIndex: 4000,
    width: "60%",
    maxHeight: "80vh",
    borderRadius: "4px",
    overflowY: "auto",
    opacity: 0,
    animation: "custom_modal-show 0.5s forwards"
}

const beneficiaryTypeOptions = [
  { key: "offices", label: "Bureau" },
  { key: "agencies", label: "Agence" },
  { key: "partitions", label: "Départememnt" },
  { key: "users", label: "Employé" },
];

const optionsImages = [
  { id: "image_top", label: "image du haut" },
  { id: "image_down", label: "image du bas" },
  { id: "image_left", label: "image de gauche" },
  { id: "image_right", label: "image de droite" },
];

const OVERLAY_STYLES = { 
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(77, 75, 75, 0.5)",
    zIndex: 3999,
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

const BUTTON_WRAPPER_STYLE = { 
    position: "relative",
    zIndex: 1,
  }
  const OTHER_CONTENT_STYLE = { 
    position: "relative",
    zIndex: 1,
    backgroundColor: "gray",
    padding: "10px",
  }

export {CLOSE_BUTTON_STYLES, OVERLAY_STYLES, MODAL_STYLES, BUTTON_WRAPPER_STYLE, OTHER_CONTENT_STYLE,beneficiaryTypeOptions,optionsImages};