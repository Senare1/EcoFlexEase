import React from 'react';

const MaterialCard = ({ material, onSelect, selectedValue }) => {
    return (
        <div 
            className={`card m-1 ${selectedValue === material.id ? 'border-primary border-2' : ""} shadow-lg border rounded-1`} 
            style={{ width:"18rem",minHeight:"5rem", cursor: 'pointer' }} 
            onClick={() => onSelect({ target: { value: material.id } })}
        >
            {material.image && <img src={material.image} alt={material.designation_name} className='card-img-top' />}
            <div className="card-body my-1">
                <p className='card-content'>Etat : <span className='text-info'>{material.state}</span></p>
                <p className='card-content'>Statut : <span className='text-info'>{material.status}</span></p>
                <p className='card-content'>Emplacement : <span className='text-success'>{material.localisation}</span></p>
            </div>
            <div className="card-footer">
                <p>Code immobilisation : {material.code_immobilisation ?? <span className='text-danger'>Non defini</span>}</p>
                <p>Valeur d'acquisition : {material.acquiry_value ?? <span className='text-danger'>Non defini</span>}</p>
            </div>
        </div>
    );
};

export default MaterialCard;
