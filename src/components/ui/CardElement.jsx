import React, { useEffect, useState } from 'react'
import api from '../../services/api';

const CardElement = ({
  route, 
  onSelect,
  onSelectOptions, 
  selectedValue, 
}) => {
  const [options, setOptions] = useState([]);

  useEffect(() => {
    const fetchOptions = async () => {
      const response = await api.get(`/${route}`);

      if (response.data.status) {
        setOptions(response.data[route]);
        if(onSelectOptions) onSelectOptions(response.data[route])
      }
    };
    fetchOptions();
  }, [route]);

  const handleChange = (selectedId) => {
    if (onSelect) {
      onSelect(selectedId);
    }
  };

  return (
    <>
          {options.length > 0 ? (options.map((element) => (
          <div key={element.id} className='col col-md-4 m-2'>
              <div className={`card ${selectedValue === element.id ? 'border-primary border-2' :""} shadow border rounded-1`} onClick={()=>{handleChange(element.id)}}>
                  {element.image && (<img className='card-img-top'/> )}
                  <div className="card-body text-center my-1">
                      <div className="row">
                        <div className="col"><p className='card-title text-center'>{element.name ?? element.number}</p></div>
                        <div className="col"><p className='card-title text-center'>Matériels disponibles : 500</p></div>
                      </div>
                  </div>
                  <div className="card-footer">
                      {(element?.email) ? (<p>{element?.email}</p>):(<p>{element?.phone}</p>)}
              </div>
            </div>
          </div>
          ))) : (<p className='text-center my-2'>Aucun enregistrement disponible</p>)}
    </>
  );
};

export default CardElement;
