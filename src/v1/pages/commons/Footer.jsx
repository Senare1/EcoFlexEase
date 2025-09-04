import React from 'react'

const Footer = () => {
  return (
    <footer className=" text-white py-4 mt-auto" style={{ 
  background: 'linear-gradient(135deg, #2C3E50 0%, #0d1b33 100%)',
  color: 'white',
  borderTop: '1px solid rgba(255,255,255,0.1)'
}}>
        <div className="container">
          <div className="row">
            <div className="text-center">
                <strong>
                    <span className="bigger-120">
                        <span className="text-primary text-uppercase">Ecobank-Burkina</span>
                        &nbsp;  FlexEase &copy; 2024 - {new Date().getFullYear()}
                    </span>
                </strong>
                 <p className="mb-0 small">
                  Tous droits réservés
                </p>
            </div>
          </div>
        </div>
    </footer>
  )
}

export default Footer