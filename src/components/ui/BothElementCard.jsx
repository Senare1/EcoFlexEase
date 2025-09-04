/**
 * L'objectif de ce card c'est de recevoir l'id d'un lieu ou se portera l'inventaire
 * Faire une requête api puis recuperer les infos de ce lieu
 * Afficher d'abord les matériels octroyés proprement au dit lieu qui ne sont pas encore inventoriés 
 * Afficher aussi les départements, les bureaux, les emplployés correspondant à ce lieu
 * 
 */

import React, { useEffect, useState } from 'react'
import api from '../../services/api';

const BothElementCard = ({locationId,locationType}) => {
    const [detailLocationsOptions,setDetailLocationsOptions] = useState([]);

    useEffect(() => {
        const fetchOptions = async () => {
          const response = await api.get(`${locationType}/${locationId}`);
    
          if (response.data.status) {
            setDetailLocationsOptions(response.data);
            console.log(detailLocationsOptions)
          }
        };
        fetchOptions();
      }, [locationType,locationId]);

  return (
    <div>
      
    </div>
  )
}

export default BothElementCard
