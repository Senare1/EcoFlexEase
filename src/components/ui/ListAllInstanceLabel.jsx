import React, { useState } from 'react'
import InstanceLabel from './InstanceLabel';
import { useNavigate } from 'react-router-dom';

const ListAllInstanceLabel = ({show_url,elements,keyLabels}) => {
    const navigate = useNavigate()
    const [selectedInstance,setSelectedInstance] = useState(null);
    const handleClick = (id) => {
      setSelectedInstance(id)
    }
    if(selectedInstance) navigate(`${show_url}`,{state:{id:selectedInstance}})
  return (
    <div className='row mx-auto'>
      {elements.length >0 ? elements?.map(
        (element)=>(
        <InstanceLabel
          key={element.id}
          onSelect={()=> handleClick(element.id)}
          keyLabels={keyLabels} 
          element={element}
        />)):<p className='text-center text-center p-2'> Auccun enregistrement disponible</p>}
    </div>
  )
}

export default ListAllInstanceLabel
