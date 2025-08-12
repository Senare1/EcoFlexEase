import React from 'react'

const ShowModal = ({element,label,targetButton,columnLabels,columnValues,}) => {
  if (!element) {
    return null; // Ne pas afficher le modal si l'élément n'est pas défini
  }
  return (
        <div className="modal fade" id={`${targetButton}`} tabIndex="-1" role="dialog" aria-labelledby={`${targetButton}ModalLabel`} aria-hidden="true">
      <div className="modal-dialog modal-lg" role="document">
        <div className="modal-content">
          
          <div className="modal-header">
            <h5 className="modal-title" id="showelementModalLabel">
              {label || "Détails de l'élément"}
            </h5>
            <button type="button" className="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>

          <div className="modal-body">
            <div className="row g-3">
              {columnLabels && columnValues ? (
                columnLabels.map((label, index) => (
                  <DetailItem
                    key={index}
                    label={label}
                    value={element[columnValues[index]]}
                  />
                ))
              ) : (
                Object.entries(element).map(([key, value], index) => (
                  <DetailItem
                    key={index}
                    label={key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                    value={value}
                  />
                ))
              )}
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" data-dismiss="modal">
              Fermer
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

const DetailItem = ({ label, value }) => (
  <div className="col-12 col-md-6 my-2">
    <div className="border rounded p-3 bg-light">
      <strong>{label} :</strong>
      <span className="mb-0">{value || '—'}</span>
    </div>
  </div>
);

export default ShowModal