import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import $ from 'jquery'; // Importer jQuery

const Test = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true); // Indicateur de chargement

  // Fonction de chargement des données (simulée ici)
  useEffect(() => {
    setTimeout(() => {
      setData([
        { engine: 'Misc', browser: 'NetFront 3.4', platform: 'Embedded devices', version: '-', grade: 'A' },
        { engine: 'Misc', browser: 'Dillo 0.8', platform: 'Embedded devices', version: '-', grade: 'X' },
        { engine: 'Misc', browser: 'Links', platform: 'Text only', version: '-', grade: 'X' },
        { engine: 'Misc', browser: 'Lynx', platform: 'Text only', version: '-', grade: 'X' },
        { engine: 'Misc', browser: 'IE Mobile', platform: 'Windows Mobile 6', version: '-', grade: 'C' },
        { engine: 'Misc', browser: 'PSP browser', platform: 'PSP', version: '-', grade: 'C' },
        { engine: 'Other browsers', browser: 'All others', platform: '-', version: '-', grade: 'U' },
      ]);
      setLoading(false); // Fin du chargement
    }, 1000); // Simuler un délai pour récupérer les données
  }, []);

  // Initialiser DataTable après le rendu des données
  useEffect(() => {
    if (!loading && data.length > 0) {
      $(document).ready(function () {
        $('#withColVis').DataTable({
          responsive: true,
          lengthChange: false,
          autoWidth: false,
          buttons: ['copy', 'csv', 'excel', 'pdf', 'print', 'colvis'],
        }).buttons().container().appendTo('#withColVis_wrapper .col-md-6:eq(0)');
      });
    }
  }, [loading, data]); // Se déclenche après le chargement et l'ajout de données

  return (
    <section className="content">
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header row">
                <div className="col-11">
                  <h3 className="card-title">Tous les Navigateurs</h3>
                </div>
                <div className="col">
                  <Link
                    to=""
                    className="btn btn-primary"
                    style={{ borderRadius: '50%' }}
                  >
                    <i className="fas fa-plus" />
                  </Link>
                </div>
              </div>
              <div className="card-body table-responsive">
                {loading ? (
                  <div className="text-center">
                    <i className="fas fa-spinner fa-spin fa-3x"></i>
                    <p>Chargement en cours...</p>
                  </div>
                ) : data.length === 0 ? (
                  <div className="text-center">Aucune donnée disponible.</div>
                ) : (
                  <table id="withColVis" className="table table-bordered table-hover text-nowrap">
                    <thead>
                      <tr>
                        <th>Rendering engine</th>
                        <th>Browser</th>
                        <th>Platform(s)</th>
                        <th>Engine version</th>
                        <th>CSS grade</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.map((row, index) => (
                        <tr key={index}>
                          <td>{row.engine}</td>
                          <td>{row.browser}</td>
                          <td>{row.platform}</td>
                          <td>{row.version}</td>
                          <td>{row.grade}</td>
                          <td className="text-center">
                            <button className="btn btn-secondary mx-2">
                              <i className="fa-regular fa-pen-to-square"></i>
                            </button>
                            <button className="btn btn-primary mx-2">
                              <i className="fa-regular fa-eye"></i>
                            </button>
                            <button className="btn btn-danger mx-2">
                              <i className="fas fa-trash"></i>
                            </button>
                            <button className="btn btn-success">Octroyer</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr>
                        <th>Rendering engine</th>
                        <th>Browser</th>
                        <th>Platform(s)</th>
                        <th>Engine version</th>
                        <th>CSS grade</th>
                        <th>Actions</th>
                      </tr>
                    </tfoot>
                  </table>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Test;
