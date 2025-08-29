import React from 'react';

const Pagination = ({ totalItems, itemsPerPage, currentPage, onPageChange }) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  
  // Correction: Afficher la pagination même si totalPages <= 1
  // pour permettre la navigation quand on revient de résultats filtrés
  if (totalItems === 0) return null; // Seulement si aucun résultat

  const pageNumbers = getDisplayedPages(currentPage, totalPages);

  return (
    <div className="pagination-wrapper mt-3 text-center">
      <nav>
        <ul className="pagination justify-content-center flex-wrap">
          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
            <button 
              className="page-link" 
              onClick={() => onPageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
            >
              &laquo;
            </button>
          </li>

          {pageNumbers.map((page, i) => (
            <li
              key={i}
              className={`page-item ${page === currentPage ? 'active' : ''} ${page === '...' ? 'disabled' : ''}`}
            >
              {page === '...' ? (
                <span className="page-link">...</span>
              ) : (
                <button 
                  className="page-link" 
                  onClick={() => onPageChange(page)}
                  disabled={page === currentPage}
                >
                  {page}
                </button>
              )}
            </li>
          ))}

          <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
            <button 
              className="page-link" 
              onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
            >
              &raquo;
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

function getDisplayedPages(current, total) {
  const pages = [];

  if (total <= 7) {
    // Affiche tout si peu de pages
    for (let i = 1; i <= total; i++) pages.push(i);
    return pages;
  }

  const addPage = (p) => !pages.includes(p) && pages.push(p);

  addPage(1);
  if (current > 3) addPage('...');
  for (let i = current - 1; i <= current + 1; i++) {
    if (i > 1 && i < total) addPage(i);
  }
  if (current < total - 2) addPage('...');
  addPage(total);

  return pages;
}

export default Pagination;
