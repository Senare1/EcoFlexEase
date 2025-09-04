import React from 'react'
import LocationCard from './LocationCard'

const ListAllLocation = ({locations,onSelect,selectedValue}) => {
  return (
    <>
      {locations.length >0 ? (
        locations.map((location) => <LocationCard key={location.id} location={location} onSelect={onSelect} selectedValue={selectedValue}/>)
      ): (<p className='text-center my-2'>Aucun enregistrement disponible</p>)}
    </>
  )
}

export default ListAllLocation
