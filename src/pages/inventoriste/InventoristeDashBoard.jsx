import React, { useEffect, useReducer } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

const formReducer = (state, action) => {
  switch (action.type) {
    case "UPDATE_FIELD":
      return { ...state, [action.field]: action.value };
    case "RESET":
      return initialState;
    default:
      return state;
  }
};

const initialState = {
  total_sessions: 0,
  total_inventory: 0,
  total_closed_sessions: 0,
  total_running_sessions: 0,
  new_sessions: [],
  new_inventories: [],
};

const InventoristeDashBoard = () => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get("/getInventorInfo");
        
        if (response.data.status) {
          const total = response.data.total;
          const inventor = response.data.inventor;
          console.log(response.data)
          dispatch({ type: "UPDATE_FIELD", field: "total_sessions", value: total.participated_sessions });
          dispatch({ type: "UPDATE_FIELD", field: "total_inventory", value: total.inventoried_material });
          dispatch({ type: "UPDATE_FIELD", field: "total_closed_sessions", value: total.closed_inventory_session });
          dispatch({ type: "UPDATE_FIELD", field: "total_running_sessions", value: total.running_sessions });
          dispatch({ type: "UPDATE_FIELD", field: "new_sessions", value: total.new_inventory_sessions });
          dispatch({ type: "UPDATE_FIELD", field: "new_inventories", value: total.new_inventories });
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <div className="content-header">
        <div className="container-fluid">
          {/* <div className="row mb-2">
            <div className="col-sm-6">
              <h1 className="m-0">Dashboard</h1>
            </div>
          </div> */}
        </div>
      </div>
      <section className="content">
        <div className="container-fluid">

          <div className="row">
            <div className="col-lg-3 col-6">
              <div className="small-box bg-info">
                <div className="inner">
                  <h3>{state.total_sessions}</h3>
                  <p>Sessions participées</p>
                </div>
                <div className="icon">
                  <i className="far fa-folder-open" />
                </div>
                <Link to="/inventor/all_sessions" className="small-box-footer">
                  More info <i className="fas fa-arrow-circle-right" />
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-6">
              <div className="small-box bg-success">
                <div className="inner">
                  <h3>{state.total_inventory}</h3>
                  <p>Matériels inventoriés</p>
                </div>
                <div className="icon">
                  <i className="fas fa-boxes" />
                </div>
                <Link to="/inventor/all_inventories" className="small-box-footer">
                  More info <i className="fas fa-arrow-circle-right" />
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-6">
              <div className="small-box bg-danger">
                <div className="inner">
                  <h3>{state.total_closed_sessions}</h3>
                  <p>Sessions fermées</p>
                </div>
                <div className="icon">
                  <i className="fas fa-archive" />
                </div>
                <Link to="#" className="small-box-footer">
                  More info <i className="fas fa-arrow-circle-right" />
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-6">
              <div className="small-box bg-warning">
                <div className="inner">
                  <h3>{state.total_running_sessions}</h3>
                  <p>Sessions en cours</p>
                </div>
                <div className="icon">
                  <i className="fa fa-spinner" />
                </div>
                <Link to="#" className="small-box-footer">
                  More info <i className="fas fa-arrow-circle-right" />
                </Link>
              </div>
            </div>
          </div>

          <div className="row">
            {/* Tableau des nouveaux inventaires */}
            <div className="col-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Nouveaux inventaires</h3>
                </div>
                <div className="card-body">
                  <table className="table table-bordered table-responsive table-striped text-nowrap">
                    <thead>
                      <tr>
                        <th>Date de réalisation</th>
                        <th>Matériel</th>
                        <th>Inventoriste</th>
                        <th>Statut</th>
                        <th>État</th>
                        <th>Type Occupant</th>
                        <th>Occupant</th>
                        <th>Observations</th>
                        <th>Localisation</th>
                      </tr>
                    </thead>
                    <tbody>
                      {state.new_inventories.length > 0 ? (
                        
                        state.new_inventories.map((inventory) => (
                          <tr key={inventory.id}>
                            <td>{inventory.inventory_date}</td>
                            <td>{inventory.material_designation_name}</td>
                            <td>{inventory.inventor}</td>
                            <td>{inventory.material_status}</td>
                            <td>{inventory.material_state}</td>
                            <td>{inventory.occupantType}</td>
                            <td>{inventory.occupant}</td>
                            <td>{inventory.observation}</td>
                            <td>{inventory.material_localisation}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="6" className="text-center">Aucun nouvel inventaire</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default InventoristeDashBoard;
