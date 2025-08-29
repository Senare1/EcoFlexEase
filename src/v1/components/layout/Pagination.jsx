import React from "react";

const Pagination = ({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
  onItemsPerPageChange,
  showInfo = true,
  showPageSizeSelector = true,
  pageSizeOptions = [10, 25, 50, 100],
}) => {
  const totalPages = itemsPerPage > 0 ? Math.ceil(totalItems / itemsPerPage) : 1;

  if (totalItems === 0) return null;

  const pageNumbers = getDisplayedPages(currentPage, totalPages);

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="pagination-wrapper mt-3 d-flex flex-column flex-md-row align-items-center justify-content-between gap-2">
      {/* Infos affichage */}
      {showInfo && (
        <div className="text-muted small">
          Affichage {startItem}–{endItem} sur {totalItems}
        </div>
      )}

      {/* Pagination */}
      <nav>
        <ul className="pagination justify-content-center flex-wrap mb-0">
          {/* Précédent */}
          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
            <button
              className="page-link"
              onClick={() => onPageChange(Math.max(1, currentPage - 1))}
              aria-label="Page précédente"
              disabled={currentPage === 1}
            >
              &laquo;
            </button>
          </li>

          {/* Pages */}
          {pageNumbers.map((page, i) => (
            <li
              key={i}
              className={`page-item ${
                page === currentPage ? "active" : ""
              } ${page === "..." ? "disabled" : ""}`}
            >
              {page === "..." ? (
                <span className="page-link">…</span>
              ) : page === currentPage ? (
                <span className="page-link" aria-current="page">
                  {page}
                </span>
              ) : (
                <button
                  className="page-link"
                  onClick={() => onPageChange(page)}
                  aria-label={`Aller à la page ${page}`}
                >
                  {page}
                </button>
              )}
            </li>
          ))}

          {/* Suivant */}
          <li
            className={`page-item ${
              currentPage === totalPages ? "disabled" : ""
            }`}
          >
            <button
              className="page-link"
              onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
              aria-label="Page suivante"
              disabled={currentPage === totalPages}
            >
              &raquo;
            </button>
          </li>
        </ul>
      </nav>

      {/* Sélecteur du nombre d’items */}
      {showPageSizeSelector && (
        <div className="d-flex align-items-center gap-2">
          <label className="form-label mb-0 small text-muted">
            Éléments par page :
          </label>
          <select
            className="form-select form-select-sm"
            value={itemsPerPage}
            onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
};

function getDisplayedPages(current, total) {
  const pages = [];

  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i);
    return pages;
  }

  const addPage = (p) => !pages.includes(p) && pages.push(p);

  addPage(1);
  if (current > 3) addPage("...");
  for (let i = current - 1; i <= current + 1; i++) {
    if (i > 1 && i < total) addPage(i);
  }
  if (current < total - 2) addPage("...");
  addPage(total);

  return pages;
}

export default Pagination;
