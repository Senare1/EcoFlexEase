import React from 'react';
import GrantingCard from './GrantingCard';

const ListAllGranting = ({ grantings, onSelect, selectedValue }) => {
    return (
        <div className='row mx-2 my-2'>
            {grantings.length > 0 ? (
                grantings.map((granting) => (
                    <GrantingCard
                        key={granting.id} 
                        granting={granting} 
                        onSelect={onSelect} 
                        selectedValue={selectedValue} 
                    />
                ))
            ) : (
                <p className='text-center my-2'>Aucun octroi réalisé</p>
            )}
        </div>
    );
};

export default ListAllGranting;
