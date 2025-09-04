import { useEffect, useState } from "react";
import api from "../../services/api";

const ForeignElement = ({
  route, 
  onSelect, 
  selectedValue, 
  label, 
  defaultOption=false, 
  valueKey = "id", 
  labelKey = ['designation_name',"name","number","fullName"],
  placeholder = "Sélectionner",
}) => {
  const [options, setOptions] = useState([]);
  
  useEffect(() => {
    const fetchOptions = async () => {
      const response = await api.get(`/${route}`);
      if (response.data.status) {
        setOptions(response.data[route]);
      }
    };
    fetchOptions();
  }, [route]);

  const handleChange = (e) => {
    const selectedId = e.target.value;
    if (onSelect) {
      onSelect(selectedId); // Transmet l'ID de l'élément sélectionné au parent
    }
  };

  return (
    <>
      {label && <label className="pr-3" htmlFor={route}>{label}</label>}
      <select
        value={selectedValue || 'default'}
        onChange={handleChange}
        name={route}
        id={route}
        className="form-control"
      >
        <option value="default" disabled={defaultOption}>{placeholder}</option>
        {options.length > 0 ? (options.map((option) => (
          <option key={option[valueKey]} value={option[valueKey]}>
            {option[labelKey[0]] ? option[labelKey[0]] : (option[labelKey[1]] ?? option[labelKey[2]]??option[labelKey[3]])}
          </option>
        ))) : <option disabled>Auccune donnee disponible</option>}
      </select>
    </>
  );
};

export default ForeignElement;
