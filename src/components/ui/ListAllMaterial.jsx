import React from 'react';
import MaterialCard from './MaterialCard';

const ListAllMaterial = ({ materials, onSelect, selectedValue }) => {
    return (
        <div className='row mx-1 my-2'>
            {materials.length > 0 ? (
                materials.map((material) => (
                    <MaterialCard 
                        key={material.id} 
                        material={material} 
                        onSelect={onSelect} 
                        selectedValue={selectedValue} 
                    />
                ))
            ) : (
                <p className='text-center my-2'>Aucun enregistrement disponible</p>
            )}
        </div>
    );
};

export default ListAllMaterial;
