import React, { useState, useEffect } from 'react';
import ElementCard from './ElementCard';

const ListAllElement = ({ 
  elements = [], 
  onSelect, 
  selectedValue, 
  keysLabels = [], 
  noOptionsMessage = "Aucun élément disponible" 
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [resetWidth, setResetWidth] = useState('150px');
  const [loading, setLoading] = useState(false);
//   const elementKeys = [keysLabels.first_value,elements.second_vlue,elementKeys.last_value]
  const elementKeys = ["inventory_session_name","inventory_date",'observation']

//   const [elementKeys,setElementKeys] = useState(null)
  // Filtrage des données
  const filteredData = elements.filter((item) =>
    elementKeys.some((key) =>
      item[key]?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Reset à la page 1 quand les éléments ou le terme de recherche changent
  useEffect(() => {
    setCurrentPage(1);
  }, [elements, searchTerm]);

  // Gestion du chargement (exemple)
  useEffect(() => {
    if (elements.length === 0) {
      setLoading(true);
      // Simuler un chargement
      const timer = setTimeout(() => setLoading(false), 500);
      return () => clearTimeout(timer);
    }
  }, [elements]);

  return (
    <div className='row my-2'>
      {loading ? (
        <div className="text-center">
          <i className="fas fa-spinner fa-spin fa-3x"></i>
          <p>Chargement en cours...</p>
        </div>
      ) : elements.length === 0 ? (
        <div className="text-center">
          <p className='text-center my-2'>{noOptionsMessage}</p>
        </div>
      ) : (
        <>
          <div className="mb-3 d-flex justify-content-end">
            <input 
              type="text"
              onClick={() => setResetWidth('100%')}
              className="form-control rounded-pill"
              placeholder="Rechercher..."
              style={{ width: resetWidth, transition: 'width 0.3s ease' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className='row my-2'>
            {currentItems.map((element) => (
              <ElementCard 
                key={element.id} 
                element={element} 
                onSelect={onSelect} 
                selectedValue={selectedValue} 
                keysLabels={keysLabels}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination-wrapper text-center">
              <ul className="pagination">
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                  <button 
                    onClick={() => paginate(currentPage - 1)} 
                    className="page-link"
                    disabled={currentPage === 1}
                  >
                    &laquo;
                  </button>
                </li>

                {Array.from({ length: totalPages }, (_, index) => (
                  <li
                    key={index}
                    className={`page-item ${currentPage === index + 1 ? "active" : ""}`}
                  >
                    <button
                      onClick={() => paginate(index + 1)}
                      className="page-link"
                    >
                      {index + 1}
                    </button>
                  </li>
                ))}

                <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                  <button 
                    onClick={() => paginate(currentPage + 1)} 
                    className="page-link"
                    disabled={currentPage === totalPages}
                  >
                    &raquo;
                  </button>
                </li>
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ListAllElement;