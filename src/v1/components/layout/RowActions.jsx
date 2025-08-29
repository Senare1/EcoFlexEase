const RowActions = ({ row, customButtons, dropdownOptions, onActionSelect }) => (
    
  <div className="d-flex align-items-center justify-content-center gap-2 flex-wrap">
    {customButtons.map((btn, idx) => (
      <button
        key={idx}
        type="button"
        className={`btn btn-sm border-0 ${btn.className || 'btn-outline-secondary'}`}
        title={btn.title}
        aria-label={btn.title}
        onClick={() => btn.onClick(row)}
      >
        <i className={btn.icon || "bi bi-eye-fill"}></i>
      </button>
    ))}

    {dropdownOptions.length > 0 && (
      <div className="dropdown">
        <button
          className="btn border-0 btn-sm btn-outline-secondary"
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
          title="Plus d'actions"
        >
          <i className="bi bi-three-dots"></i>
        </button>
        <ul className="dropdown-menu dropdown-menu-end">
          {dropdownOptions.map((opt, idx) => (
            <li key={idx}>
              <button
                type="button"
                className="dropdown-item border-0"
                onClick={() => onActionSelect(row, opt)}
              >
                {opt.icon && <i className={`${opt.icon} me-2`}></i>}
                {opt.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    )}
  </div>
);

export default RowActions;