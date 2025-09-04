import React from 'react';
import InventoryCard from './InventoryCard';

const ListAllInventory = ({ inventories, onSelect, selectedValue }) => {
    return (
        <div className='row mx-2 my-2'>
            {inventories.length > 0 ? (
                inventories.map((inventory) => (
                    <InventoryCard 
                        key={inventory.id} 
                        inventory={inventory} 
                        onSelect={onSelect} 
                        selectedValue={selectedValue} 
                    />
                ))
            ) : (
                <p className='text-center my-2'>Aucun inventaire réalisé</p>
            )}
        </div>
    );
};

export default ListAllInventory;
