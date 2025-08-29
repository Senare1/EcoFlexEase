import React from "react";

const PreviewModal = ({ 
  title = "Prévisualisation", 
  data = [], 
  columnLabels = [], 
  elementKeys = [], 
  onConfirm, 
  onBack 
}) => {
  return (
    <div
      className="modal fade show d-block"
      tabIndex={-1}
      role="dialog"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content border-0 shadow-lg">
          {/* Header */}
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title fw-bold">{title}</h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onBack}
            />
          </div>

          {/* Body */}
          <div className="modal-body">
            {data.length === 0 ? (
              <p className="text-center text-muted">Aucune donnée sélectionnée</p>
            ) : (
              <div className="table-responsive rounded border">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      {columnLabels.map((col, i) => (
                        <th key={i}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((row, idx) => (
                      <tr key={idx}>
                        {elementKeys.map((key, i) => (
                          <td key={i}>{row[key] || "-"}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="modal-footer bg-light">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={onBack}
            >
              <i className="bi bi-arrow-left me-2"></i>
              Retour
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onConfirm}
              disabled={data.length === 0}
            >
              <i className="bi bi-check-circle me-2"></i>
              Confirmer et envoyer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewModal;
