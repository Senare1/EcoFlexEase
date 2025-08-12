import React from 'react';
import useDebounce from '../hooks/useDebounce';

const AccordionAndSearchBar = ({children, onSearchChange}) => {
    const [handleAngle, setHandleAngle] = React.useState(true);
    const [searchValue, setSearchValue] = React.useState('');
    const debouncedSearchValue = useDebounce(searchValue, 300);

    // Déclenche onSearchChange uniquement après le délai
    React.useEffect(() => {
        if (onSearchChange) {
            onSearchChange(debouncedSearchValue);
        }
    }, [debouncedSearchValue, onSearchChange]);

    const handleSearchChange = (e) => {
        setSearchValue(e.target.value);
    };

    return (
        
        <div className="row">
            <div className="col-md-12">
                <div id="accordion">
                    <div className="card">
                        <div className="card-header" id="headingOne">
                            <h5 className="mb-0 d-flex justify-content-between">
                                <button
                                    className="btn btn-link font-weight-bold text-purple d-inline-flex align-items-center"
                                    data-toggle="collapse"
                                    data-target="#collapseOne"
                                    aria-expanded="true"
                                    aria-controls="collapseOne"
                                    onClick={() => setHandleAngle(!handleAngle)}
                                >
                                    Filtres
                                    <i className={`fas fa-angle-${handleAngle ? "right" : "down"} ml-2`}></i>
                                </button>

                                <form className="form-inline">
                                    <input
                                        className="form-control mr-sm-2"
                                        type="search"
                                        placeholder="Rechercher ..."
                                        aria-label="Search"
                                        on
                                        autoComplete="off"
                                        value={searchValue}
                                        onChange={handleSearchChange}
                                    />
                                </form>
                            </h5>
                        </div>

                        <div
                            id="collapseOne"
                            className={"collapse"}
                            aria-labelledby="headingOne"
                            data-parent="#accordion"
                        >
                            <div className="card-body">
                                {children}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default AccordionAndSearchBar;
