import React from 'react';

const SectionHeader = ({
  label,
  hasAdd = false,
  addButtonTarget = '',
  addButtonTitle = 'Ajouter',
  icon = 'fas fa-plus',
  className = '',
  children, // Pour permettre d'ajouter d'autres boutons ou actions
  handleDowload
}) => {
  return (
    <div className={`card-header row align-items-center ${className}`}>
      <div className="col">
        <h3 className="card-title text-uppercase font-weight-bold border-left pl-3 mb-0" style={{ borderColor: '#6f42c1', color: '#343a40', borderWidth: '4px', fontWeight: "bolder", fontSize: '1.5rem' }}>
          {label}
        </h3>

      </div>

      {children && (
        <div className="col-auto d-flex gap-2 align-items-center">{children}</div>
      )}

      <div className="col-auto dropdown">
        <button
          className="dropdown btn btn-none border border-primary border-4 font-weight-bolder btn-sm d-inline-flex align-items-center"
          type="button"
          data-toggle="dropdown"
          aria-expanded="false"
          title="Exporter le contenu"
        >
          <i className='fas fa-download mr-2 text-success'></i>
          Exporter
        </button>
        <ul className="table table-bordered table-hover dropdown-menu dropdown-menu-top-right border-secondary str shadow-lg" style={{backgroundColor : '#CFF4FC'}}>
          <li>
            <button
              className="dropdown-item font-weight-bolder text-uppercase"
            >
              <i className='fas fa-file-csv mr-2 text-info'></i>
              En csv
            </button>
          </li>
          <li>
            <button
              className="dropdown-item font-weight-bolder text-uppercase"
            >
              <i className='fas fa-file-pdf mr-2 text-danger'></i>
              En pdf
            </button>
          </li>
          <li>
            <button
              className="dropdown-item font-weight-bolder text-uppercase"
            >
              <i className='fas fa-file-excel mr-2 text-success'></i>
              En excel
            </button>
          </li>


        </ul>
      </div>

      {hasAdd && (
        <div className="col-auto text-end">
          <button
            className="btn btn-primary"
            data-toggle="modal"
            data-target={`#${addButtonTarget}`}
            title={addButtonTitle}
            type="button"
            style={{ borderRadius: '50%' }}
          >
            <i className={icon} />
          </button>
          
        </div>
       
        
      )}
    </div>
  );
};

export default SectionHeader;
