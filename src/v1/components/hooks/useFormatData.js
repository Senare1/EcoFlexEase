import { useMemo } from "react";

const useFormatData = ({ 
  data = [], 
  elementKeys = [], 
  formatOptions = {},
  options = {} 
}) => {
  const {
    truncateLength = 25,
    dateFormat = 'fr-FR',
    booleanValues = { true: 'Oui', false: 'Non' },
    nullPlaceholder = 'N/A'
  } = options;

  const formattedData = useMemo(() => {
    if (!Array.isArray(data) || data.length === 0) return [];

    return data.map(item => {
      if (typeof item !== 'object' || item === null) return item;

      const formattedItem = { ...item };
      
      elementKeys.forEach(key => {
        if (hasOwnProperty(item, key)) {
          const value = item[key];
          const formatType = formatOptions[key];
          
          // Appliquer le formatage seulement si spécifié dans formatOptions
          switch (formatType) {
            case 'date':
              if (value instanceof Date) {
                formattedItem[key] = value.toLocaleDateString(dateFormat);
              } else if (typeof value === 'string' && value) {
                // Essayer de parser les strings en dates
                try {
                  const date = new Date(value);
                  if (!isNaN(date)) {
                    formattedItem[key] = date.toLocaleDateString(dateFormat);
                  }
                } catch (e) {
                    console.log(e)
                  // Laisser la valeur originale si le parsing échoue
                }
              }
              break;
              
            case 'number':
              if (typeof value === 'number') {
                formattedItem[key] = new Intl.NumberFormat('fr-FR').format(value);
              }
              break;
              
            case 'boolean':
              if (typeof value === 'boolean') {
                formattedItem[key] = value ? booleanValues.true : booleanValues.false;
              }
              break;
              
            case 'truncate':
              if (typeof value === 'string' && value.length > truncateLength) {
                formattedItem[key] = `${value.substring(0, truncateLength)}...`;
              }
              break;
              
            default:
              // Pour les colonnes non spécifiées, seulement gérer les null/undefined
              if (value === null || value === undefined) {
                formattedItem[key] = nullPlaceholder;
              }
              break;
          }
        }
      });
      
      return formattedItem;
    });
  }, [data, elementKeys, formatOptions, truncateLength, dateFormat, booleanValues, nullPlaceholder]);

  return formattedData;
};

export default useFormatData;