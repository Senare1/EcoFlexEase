import React from 'react';
//Importing boostrap icons
import 'bootstrap-icons/font/bootstrap-icons.css';

const LoadingSpinner = ({ text = 'Chargement...', fullPage = true }) => {
  const spinner = (
    <div className="text-center">
      <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
        <span className="visually-hidden">Loadding...</span>
      </div>
      {text && <p className="mt-2 mb-0">{text}</p>}
    </div>
  );

  return fullPage ? (
    <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
      {spinner}
    </div>
  ) : (
    spinner
  );
};

export default LoadingSpinner;