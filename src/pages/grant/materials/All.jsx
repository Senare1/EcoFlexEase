import React from 'react'

const truncateText = (text, maxLength) => {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };
  
  const All = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);
    const [resetWidth,setResetWidth] = useState('150px');
  
    const tableRef = useRef(null);
    const divRef = useRef(null);
  
    useEffect(() => {
    
  
      const fetchData = async () => {
        setLoading(true);
        try {
          const response = await api.get(`/${route}`);
          if (response.data.status) {
            setData(response.data[routeKeys]);
          }
        } catch (error) {
          console.error("Erreur lors de la récupération des données :", error);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
  
    }, [route, routeKeys]);
  
  
    const filteredData = data.filter((item) =>
      elementKeys.some((key) =>
        item[key]?.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  
    const paginate = (pageNumber) => setCurrentPage(pageNumber);
  
    const navigate = useNavigate();
  
    const handleEdit = (id) => {
      navigate(`${editUrl}`, { state: { id } });
    };
  
    const handleView = (id) => {
      navigate(`${viewUrl}`, { state: { id } });
    };
  
    const handleDelete = async (id) => {
      const confirmed = await RemoveItem(route, id);
      if (confirmed) {
        setData((prevData) => prevData.filter((item) => item.id !== id));
      }
    };
  
    return (
      <section className="content">
        <div className="container-fluid">
          <div className="row">  
              <div className="card table-responsive">
                <div className="card-header row align-items-center">
                  <div className="col-lg-11 col-md-10 col-sm-9">
                    <h3 className="card-title">Tous les {label}</h3>
                  </div>
                  <div className="col-lg-1 col-md-2 col-sm-3 text-end">
                    <Link
                      to={`/${routeAddElement}`}
                      className="btn btn-primary"
                      style={{ borderRadius: "50%" }}
                    >
                      <i className="fas fa-plus" />
                    </Link>
                  </div>
                </div>
                <div className={`card-body`}>
                  {loading ? (
                    <div className="text-center">
                      <i className="fas fa-spinner fa-spin fa-3x"></i>
                      <p>Chargement en cours...</p>
                    </div>
                  ) :(!data || data.length === 0) ? (
                    <div className="text-center">Aucune donnée disponible.</div>
                  ) : (
                    <>
                      <div className="mb-3 d-flex justify-content-end" ref={divRef}>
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
                      <table ref={tableRef}
                          className={`table table-bordered table-hover text-nowrap mx-auto ${isResponsive && "table-responsive"}`}>
                        <thead>
                          <tr>
                          <th className="text-center bg-secondary bg-opacity-50">Actions</th>
                            {columns.map((column, index) => (
                              <th className="text-center bg-secondary bg-opacity-50" key={index} >{column}</th>
                            ))}
                            
                          </tr>
                        </thead>
                        <tbody className="mx-auto tex-center">
                          {currentItems.map((row) => (
                            <tr key={row.id}>
                              <td className="text-center">
                                <button
                                  onClick={() => handleEdit(row.id)}
                                  className="btn btn-secondary mx-2"
                                >
                                  <i className="fa-regular fa-pen-to-square" style={{fontSize:"1rem"}}></i>
                                </button>
                                <button
                                  onClick={() => handleView(row.id)}
                                  className="btn btn-primary mx-2" 
                                >
                                  <i className="fa-regular fa-eye" style={{fontSize:"1rem"}}></i>
                                </button>
                                <button
                                  onClick={() => handleDelete(row.id)}
                                  className="btn btn-danger mx-2"
                                >
                                  <i className="fas fa-trash" style={{fontSize:"1rem"}}></i>
                                </button>
                              </td>
                              {elementKeys.map((key, index) => (
                                <td key={index}>
                                  {key === "description" || key ==="goals" || key==="designation_name" || key==="localisation" || key==="material" || key === "granting_motive" ? truncateText(row[key], 10)
                                    : row[key]}
                                </td>
                              ))}
  
                            </tr>
                          ))}
                        </tbody>
                      </table>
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
                </div>
              </div>
          </div>
        </div>
      </section>
    );
  };

export default All
