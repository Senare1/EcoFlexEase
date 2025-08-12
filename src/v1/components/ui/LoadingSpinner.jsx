import React from 'react'

const LoadingSpinner = () => (
  <div className="d-flex justify-content-center align-items-center" style={{height: "100vh"}}>
    <div className="text-center">
      <i className="fas fa-spinner fa-spin fa-3x"></i>
      <p>Chargement...</p>
    </div>
  </div>
);

export default LoadingSpinner