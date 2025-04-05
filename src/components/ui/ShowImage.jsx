import React from "react";

const ShowImage = ({ image_url, onClose }) => {
  return (
    <div className="modal fade show d-block" tabIndex="-1" role="dialog">
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Aperçu de l'image</h5>
            <button type="button" className="close" onClick={onClose}>
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div className="modal-body text-center">
            {image_url ? <img
              className="border-success border-2 rounded img-fluid"
              src={`http://127.0.0.1:8000/storage/${image_url}`}
              alt="Aperçu"
              style={{minHeight:"250px",maxHeight:"400px"}}
            /> : <p className="mx-auto text-danger">Image non définie</p>}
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
  );
};

export default ShowImage;
