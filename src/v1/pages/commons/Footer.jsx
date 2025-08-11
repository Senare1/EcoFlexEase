import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-auto">
        <div className="container">
          <div className="row">
            <div className="text-center">
                <strong>
                    <span className="bigger-120">
                        <span className="text-primary">SANLAM-ALLIANZ</span>
                        &nbsp;Application &copy; 2024 - {new Date().getFullYear()}
                    </span>
                </strong>
            </div>
          </div>
        </div>
    </footer>
  )
}

export default Footer