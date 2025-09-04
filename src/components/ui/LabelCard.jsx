import React from 'react'

const LabelCard = ({keyLabel,label}) => {
  return (
      <div className='col-lg-3 mx-1 card border-1 rounded' style={{maxWidth:"16rem",minHeight:"5rem"}}>
          <h3 className="card-title m-1" style={{fontWeight:'bold'}}>{keyLabel}</h3>
          <div className="card-content p-1 text-secondary">
              {label ?? "Non défini"}
          </div>
      </div>
  )
}

export default LabelCard
