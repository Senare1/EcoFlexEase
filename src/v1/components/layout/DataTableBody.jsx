import React from 'react';
import LoadingSpinner from '../ui/LoadingSpinner';

const DataTableBody = ({
  columns = [],
  rows = [],
  elementKeys = [],
  actionOptions = [],
  onActionSelect = () => {},
  customActionButtons = [],
  loading = false,
  emptyMessage = "Aucune donnée disponible",
}) => {
  const hasDropdown = actionOptions.length > 0;
  const hasButtons = customActionButtons.length > 0;
  const hasBoth = hasDropdown && hasButtons;

  if (loading) {
    return (
      <div className="text-center py-5">
        <LoadingSpinner />
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-database-fill fs-1 text-muted mb-3"></i>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-bordered table-hover text-nowrap">
        <thead>
          <tr>
            {columns.map((col, i) => (
              <th key={i} className="text-center bg-light">{col}</th>
            ))}
            {(hasDropdown || hasButtons) && (
              <th className="text-center bg-light">Actions</th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {elementKeys.map((key, j) => (
                <td key={j}>
                  {row[key] ?? <span className="text-muted">--</span>}
                </td>
              ))}

              {(hasDropdown || hasButtons) && (
                <td className="text-center" style={hasBoth ? { minWidth: '150px' } : {}}>
                  <div className="d-flex align-items-center justify-content-center gap-2 flex-wrap">
                    {customActionButtons.map((btn, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className={`btn btn-sm border-0 ${btn.className || 'btn-outline-secondary'}`}
                        title={btn.title}
                        data-bs-toggle={btn.modalId ? 'modal' : undefined}
                        data-bs-target={btn.modalId ? `#${btn.modalId}` : undefined}
                        onClick={() => btn.onClick(row)}
                        disabled={loading}
                      >
                        <i className="bi bi-eye-fill"></i>
                      </button>
                    ))}

                    {hasDropdown && (
                      <div className="dropdown">
                        <button
                          className="btn border-0 btn-sm btn-outline-secondary"
                          type="button"
                          id={`dropdownMenuButton-${i}`}
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                          title="Plus d'actions"
                          disabled={loading}
                        >
                          <i className="bi bi-three-dots"></i>
                        </button>
                        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby={`dropdownMenuButton-${i}`}>
                          {actionOptions.map((opt, idx) => (
                            <li key={idx}>
                              <button
                                key={idx}
                                type="button"
                                className={`dropdown-item border-0 ${opt.className || 'btn-outline-secondary'}`}
                                title={opt.title}
                                data-bs-toggle={opt.modalId ? 'modal' : undefined}
                                data-bs-target={opt.modalId ? `#${opt.modalId}` : undefined}
                                onClick={() => !loading && onActionSelect(row, opt.value)}
                                disabled={loading}
                              >
                                {opt.icon && <i className={`${opt.icon} me-2`}></i>}
                                {opt.label}                              
                            </button>
                              {/* <button
                                className="dropdown-item"
                                onClick={() => !loading && onActionSelect(row, opt.value)}
                                disabled={loading}
                              >
                                {opt.icon && <i className={`${opt.icon} me-2`}></i>}
                                {opt.label}
                              </button> */}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTableBody;