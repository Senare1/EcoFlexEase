import React from 'react'
import LabelCard from './LabelCard'

const ListAllLabel = ({keyLabelOptions,element}) => {
  return (
    <> {(element && keyLabelOptions ) ? 
        <div className='row m-3 p-2'>
            {keyLabelOptions.map(
                (option,index) => (<LabelCard key={index} keyLabel={option.label} label={element[option.key]}/>)
            )}
        </div> :('')}
    </>
  )
}

export default ListAllLabel
