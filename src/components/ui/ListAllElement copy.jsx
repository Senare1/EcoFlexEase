import React, { useState } from 'react';
import ElementCard from './ElementCard';

const ListAllElement = ({ elements, onSelect, selectedValue,keysLabels,noOptionsMessages }) => {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);
    const [resetWidth,setResetWidth] = useState('150px');
    const elementKeys = [keysLabels[first_value],elements[second_vlue],elementKeys[last_value]]

    const filteredData = elements.filter((item) =>
        elementKeys.some((key) =>
          item[key]?.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
    const paginate = (pageNumber) => setCurrentPage(pageNumber);


    return (
        <div className='row my-2' >
            {loading ? (
                  <div className="text-center">
                    <i className="fas fa-spinner fa-spin fa-3x"></i>
                    <p>Chargement en cours...</p>
                  </div>
                ) :(!elements || elements.length === 0) ? (
                    <div className="text-center"><p className='text-center my-2'>{noOptionsMessages}</p></div>
                ) : (
            <>
                <div className="mb-3 d-flex justify-content-end">
                <input 
                    type="text"
                    onClick={()=>setResetWidth('')}
                    className="form-control rounded-pill"
                    placeholder="Rechercher..."
                    style={{width:resetWidth}}
                    value={searchTerm}
                    onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                    }}
                />
                </div>
                <div className='row my-2' >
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
                <div className="pagination-wrapper text-center">
                      <ul className="pagination">
                        {Array.from(
                          { length: Math.ceil(filteredData.length / itemsPerPage) },
                          (_, index) => (
                            <li
                              key={index}
                              className={`page-item ${
                                currentPage === index + 1 ? "active" : ""
                              }`}
                            >
                              <button
                                onClick={() => paginate(index + 1)}
                                className="page-link"
                              >
                                {index + 1}
                              </button>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                    </>
                )}
        </div>)
};

export default ListAllElement;
