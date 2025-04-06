const beneficiaryTypeOptions = [
    { key: "offices", label: "Bureau" },
    { key: "agencies", label: "Agence" },
    { key: "partitions", label: "Partition" },
    { key: "users", label: "Employé" },
  ];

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
  };
  
  const OVERLAY_STYLES = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 999
  };

  const CLOSE_BUTTON_STYLES = {
    position: "absolute",
    top: "10px",
    right: "10px",
    background: "none",
    border: "none",
    fontSize: "1.5rem",
    cursor: "pointer",
    color: "#666"
  };

export {beneficiaryTypeOptions,CLOSE_BUTTON_STYLES}
