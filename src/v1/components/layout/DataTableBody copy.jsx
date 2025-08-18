import React from 'react';
import LoadingSpinner from '../ui/LoadingSpinner';

const DataTableBody = ({
  columns = [],
  rows = [],
  elementKeys = [],
  actionOptions = [],
  onActionSelect = () => {},
  customActionButtons = [],
  loading = false, // Nouveau prop pour l'état de chargement
  emptyMessage = "Aucune donnée disponible", // Message personnalisable
}) => {
  const hasDropdown = actionOptions.length > 0;
  const hasButtons = customActionButtons.length > 0;
  const hasBoth = hasDropdown && hasButtons;

  // État de chargement
  if (loading) {
    return (
      <div className="text-center py-5">
        <LoadingSpinner />
        <p>Chargement des données...</p>
      </div>
    );
  }

  // Aucune donnée disponible
  if (rows.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="fas fa-database fa-3x text-muted mb-3"></i>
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
              <th key={i} className="text-center bg-secondary">{col}</th>
            ))}
            {(hasDropdown || hasButtons) && (
              <th className="text-center bg-secondary">Actions</th>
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
                        className="btn btn-sm"
                        title={btn.title}
                        data-toggle={btn.modalId ? 'modal' : undefined}
                        data-target={btn.modalId ? `#${btn.modalId}` : undefined}
                        onClick={() => btn.onClick(row)}
                        disabled={loading} // Désactive pendant le chargement
                      >
                        <i className={btn.icon}></i>
                      </button>
                    ))}

                    {hasDropdown && (
                      <div className="dropdown">
                        <button
                          className="btn btn-sm btn-none dropdown"
                          type="button"
                          data-toggle="dropdown"
                          aria-expanded="false"
                          title="Plus d'actions"
                          disabled={loading}
                        >
                          <i className="fas fa-ellipsis-h text-gray"></i>
                        </button>
                        <ul className="dropdown-menu dropdown-menu-right">
                          {actionOptions.map((opt, idx) => (
                            <li key={idx}>
                              <button
                                className="dropdown-item"
                                onClick={() => !loading && onActionSelect(row, opt.value)}
                                disabled={loading}
                              >
                                {opt.label}
                              </button>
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