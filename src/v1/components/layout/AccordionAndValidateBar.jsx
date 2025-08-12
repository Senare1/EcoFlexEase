import React from 'react';

const AccordionAndValidateBar = ({children,onSearchChange}) => {
    const [handleAngle, setHandleAngle] = React.useState(true);
  return (
    <div className="row">
      {/* Accordéon à gauche */}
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
                    Filtres possibles
                    <i className={`fas fa-angle-${handleAngle ? "right" : "down"} ml-2`}></i>
                </button>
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

export default AccordionAndValidateBar;
