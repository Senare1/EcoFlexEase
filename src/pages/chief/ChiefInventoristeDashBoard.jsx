import React, { useEffect, useReducer } from "react";
import api from "../../services/api";
import { Link } from "react-router-dom";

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

const ChiefInventoristeDashBoard = () => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get("/getChiefInfo");
        if (response.data.status) {
          dispatch({ type: "UPDATE_FIELD", field: "total_sessions", value: response.data.total_inventory_session });
          dispatch({ type: "UPDATE_FIELD", field: "total_inventory", value: response.data.total_material_inventoried });
          dispatch({ type: "UPDATE_FIELD", field: "total_closed_sessions", value: response.data.total_closed_inventory_session });
          dispatch({ type: "UPDATE_FIELD", field: "total_running_sessions", value: response.data.total_running_inventory_sessions });
          dispatch({ type: "UPDATE_FIELD", field: "new_sessions", value: response.data.new_inventory_sessions });
          console.log(state.new_inventories);
          console.log(state.new_sessions);
          dispatch({ type: "UPDATE_FIELD", field: "new_inventories", value: response.data.new_inventories });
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
        {/* <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1 className="m-0">Dashboard</h1>
            </div>
          </div>
        </div> */}
      </div>
      <section className="content">
        <div className="container-fluid">

          <div className="row">
            <div className="col-lg-3 col-6">
              <div className="small-box bg-info">
                <div className="inner">
                  <h3>{state.total_sessions}</h3>
                  <p>Total sessions</p>
                </div>
                <div className="icon">
                  <i className="far fa-folder-open" />
                </div>
                <Link to="/chief/all_sessions" className="small-box-footer">
                  More info <i className="fas fa-arrow-circle-right" />
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-6">
              <div className="small-box bg-success">
                <div className="inner">
                  <h3>{state.total_inventory}</h3>
                  <p>Total materiels inventoriés</p>
                </div>
                <div className="icon">
                  <i className="fas fa-boxes" />
                </div>
                <Link to="/chief/all_inventories" className="small-box-footer">
                  More info <i className="fas fa-arrow-circle-right" />
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-6">
              <div className="small-box bg-warning">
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
              <div className="small-box bg-danger">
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
            {/* Tableau des nouvelles sessions */}
            <div className="col-lg-6 col-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Nouvelles sessions</h3>
                </div>
                <div className="card-body">
                  <table className="table table-bordered table-striped table-responsive text-nowrap">
                    <thead>
                      <tr>
                        <th>Date d'enregistrement</th>
                        <th>Date d'ouverture</th>
                        <th>Date de clôture</th>
                        <th>Chef d'inventaire</th>
                        <th>Missions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {state.new_sessions.length > 0 ? (
                        state.new_sessions.map((session) => (
                          <tr key={session.id}>
                            <td>{session.created_at}</td>
                            <td>{session.start_date}</td>
                            <td>{session.end_date}</td>
                            <td>{session.chief}</td>
                            <td>{session.goals}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="text-center">Aucune nouvelle session programmée</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Tableau des nouveaux inventaires */}
            <div className="col-lg-6 col-12">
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
                        <th>Observations</th>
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
                            <td>{inventory.observation}</td>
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

export default ChiefInventoristeDashBoard;
