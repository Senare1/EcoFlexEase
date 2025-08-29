import React, { useMemo } from 'react'
import useStore from '../../pages/assurés/stores/useStore';

const useGenres = () => {
    const { genreVehicules } = useStore();

    const genres = useMemo(() => {
        if (!genreVehicules) return [];
        
        return genreVehicules.map(genre => ({ 
            value: genre.CODGENAU, 
            label: `${genre.CODGENAU} - ${genre.LIBGENAU}` 
        }));
    }, [genreVehicules]);

    return genres;
}

export default useGenres;