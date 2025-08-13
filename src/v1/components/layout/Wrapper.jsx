import React from 'react'
import '../../../assets/css/wrapper.css';

const Wrapper = ({ children, className = '', fluid = true }) => {
  return (
    <div className={`${fluid ? 'container-fluid' : 'container'} px-0 px-md-3`}>
      <div className={`card border-0 shadow-sm rounded-3 overflow-hidden ${className}`}>
        
        {/* Contenu principal */}
        <div className="card-body p-3 p-md-4">
          {children}
        </div>
        
        {/* Footer optionnel - peut être utilisé via children si besoin */}
      </div>
    </div>
  )
}

export default Wrapper