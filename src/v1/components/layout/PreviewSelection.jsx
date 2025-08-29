const PreviewSelection = ({
  title,
  data = [],
  columnLabels = [],
  elementKeys = [],
  onBack,
  onConfirm
}) => {
  return (
    <div className="modal-content">
      {/* Header */}
      <div className="modal-header bg-primary text-white">
        <h5 className="modal-title fw-bold">
          {title}
        </h5>
        <button
          type="button"
          className="btn-close btn-close-white"
          onClick={onBack}
          aria-label="Close"
        />
      </div>

      {/* Body */}
      <div className="modal-body">
        <h4 className="text-center mb-4">Prévisualisation de vos sélections</h4>

        {data.length === 0 ? (
          <div className="alert alert-info text-center">
            Aucun élément sélectionné
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="table-light">
                <tr>
                  {columnLabels.map((label, index) => (
                    <th key={index}>{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((item, index) => (
                  <tr key={index}>
                    {elementKeys.map((key, keyIndex) => (
                      <td key={keyIndex}>{item[key] || '-'}</td>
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
  );
};

export default PreviewSelection;