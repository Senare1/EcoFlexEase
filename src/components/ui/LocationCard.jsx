import React from 'react'

const LocationCard = ({location,onSelect,selectedValue}) => {
  return (
        <div key={location.id} className='col col-md-4 m-2'>
            <div className={`card ${selectedValue === location.id ? 'border-primary border-2' :""} shadow border rounded-1`} style={{width:'18rem'}} 
            onClick={onSelect}
        >
                {location.image && (<img className='card-img-top'/> )}
                <div className="card-body text-center my-1">
                    <div className="row">
                    <div className="col"><p className='card-title text-center'>{location.name ?? location.number}</p></div>
                    <div className="col"><p className='card-title text-center'>Matériels disponibles : 500</p></div>
                    </div>
                </div>
                <div className="card-footer">
                    {(location?.email) ? (<p>{location?.email}</p>):(<p>{location?.phone}</p>)}
            </div>
        </div>
        </div>
  )
}

export default LocationCard
