import React from 'react';
import ElementCard from './ElementCard';

const ListAllElement = ({ elements, onSelect, selectedValue,keysLabels,noOptionsMessages }) => {
    return (
        <div className='row my-2' >
            {elements.length > 0 ? (
                elements.map((element) => (
                    <ElementCard 
                        key={element.id} 
                        element={element} 
                        onSelect={onSelect} 
                        selectedValue={selectedValue} 
                        keysLabels={keysLabels}
                    />
                ))
            ) : (
                <p className='text-center my-2'>{noOptionsMessages}</p>
            )}
        </div>
    );
};

export default ListAllElement;
