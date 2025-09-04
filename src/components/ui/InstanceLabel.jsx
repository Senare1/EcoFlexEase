import React from 'react'

const InstanceLabel = ({id,keyLabels,onSelect,element}) => {
    const handleClick = () => {
        if(onSelect) onSelect(id)
    }
  return (
    <div key={id} className='col-lg-3 mx-1 card border-1 rounded' style={{cursor:"pointer"}} onClick={handleClick}>
        <h3 className="card-title m-1" style={{fontWeight:'bold'}}>{ keyLabels?.[0]?.label}</h3>
        <div className="card-content p-1 text-secondary">
            { element[keyLabels?.[0]?.value] ?? "Non défini"}
        </div>
    </div>
  )
}

export default InstanceLabel
