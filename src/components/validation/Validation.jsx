import React from 'react'

const Validation = ({onClose,errors}) => {
  return (
    <div className="modal fade show d-block" tabIndex="-1" role="dialog" style={{overflow:'scroll'}}>
    <div className="modal-dialog modal-dialog-centered" role="document">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Aperçu de l'image</h5>
          <button type="button" className="close" onClick={onClose}>
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <div className="modal-body text-center">
            {errors.length > 0 ? errors.map((error,index) => (<div key={index} className='row'>
                <p className="text-start">{error.key}</p>
            </div>)):null}
        </div>
        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Fermer
          </button>
        </div>
      </div>
    </div>
    {/* Fond sombre pour fermer en cliquant à l'extérieur */}
    {/* <div className="modal-backdrop fade show" onClick={onClose}></div> */}
    <div className="fade show" onClick={onClose}></div>
  </div>
  )
}

export default Validation
