import React from 'react';
import useDebounce from '../hooks/useDebounce';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../../../assets/css/accordion.css';

const AccordionAndSearchBar = ({ children, onSearchChange }) => {
    const [isExpanded, setIsExpanded] = React.useState(false);
    const [searchValue, setSearchValue] = React.useState('');
    const debouncedSearchValue = useDebounce(searchValue, 300);
    const accordionId = React.useId(); // Génère un ID unique pour l'accordéon

    React.useEffect(() => {
        if (onSearchChange) {
            onSearchChange(debouncedSearchValue);
        }
    }, [debouncedSearchValue, onSearchChange]);

    const handleSearchChange = (e) => {
        setSearchValue(e.target.value);
    };

    return (
        <div className="row mb-4">
            <div className="col-12">
                <div className="accordion" id={`accordion-${accordionId}`}>
                    <div className="accordion-item border-0 shadow-sm">
                        <div className="accordion-header">
                            <div className="d-flex justify-content-between align-items-center p-1 bg-white rounded">
                                <button
                                    className="accordion-button bg-white text-decoration-none shadow-none d-flex align-items-center"
                                    type="button"
                                    data-bs-toggle="collapse"
                                    data-bs-target={`#collapse-${accordionId}`}
                                    aria-expanded={isExpanded}
                                    aria-controls={`collapse-${accordionId}`}
                                    onClick={() => setIsExpanded(!isExpanded)}
                                >
                                    <span className="fw-bold text-purple me-2">Filtres</span>
                                </button>

                                <form className="d-flex ms-auto" style={{ maxWidth: '300px' }}>
                                    <div className="input-group">
                                        <input
                                            className="form-control border-end-0"
                                            type="search"
                                            placeholder="Rechercher..."
                                            aria-label="Search"
                                            autoComplete="off"
                                            value={searchValue}
                                            onChange={handleSearchChange}
                                        />
                                        <span className="input-group-text bg-white border-start-0">
                                            <i className="bi bi-search"></i>
                                        </span>
                                    </div>
                                </form>
                            </div>
                        </div>

                        <div
                            id={`collapse-${accordionId}`}
                            className={`accordion-collapse collapse ${isExpanded ? 'show' : ''}`}
                            aria-labelledby={`heading-${accordionId}`}
                            data-bs-parent={`#accordion-${accordionId}`}
                        >
                            <div className="accordion-body p-3">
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