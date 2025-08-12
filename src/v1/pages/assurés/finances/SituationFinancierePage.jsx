import React from 'react'

const SituationFinancierePage = () => {
  /**Gerer la taille  */
  const [isMediaQueryActive, setIsMediaQueryActive] = React.useState(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    const handleMediaQueryChange = (event) => {
      setIsMediaQueryActive(event.matches);
    };
    mediaQuery.addEventListener('change', handleMediaQueryChange);
    handleMediaQueryChange(mediaQuery); // Initial check
    return () => {
      mediaQuery.removeEventListener('change', handleMediaQueryChange);
    };
  }, []);

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-12">
          <div className="card mt-3">
            <div className="card-header">
              <h3 className="card-title">Situation Financière</h3>
            </div>
            <div className="card-body">
              {/* Content for Situation Financière goes here */}
              <div className="row my-3">
                  <div className="col-11">
                    <div className="row">
                      <div className="col-12 col-md-6 col-lg-3">
                        <label htmlFor="form-label fw-bold">Code Intermédiaire</label>
                        <select name="code" className='form-control' id="code">
                          <option value="">-- Sélectionner --</option>
                          <option value="12345">12345</option>
                          <option value="67890">67890</option>
                        </select>
                      </div>
                      <div className="col-12 col-md-6 col-lg-3">
                        <label htmlFor="form-label fw-bold">N° Assuré</label>
                        <select name="code" className='form-control' id="code">
                          <option value="">-- Sélectionner --</option>
                          <option value="12345">12345</option>
                          <option value="67890">67890</option>
                        </select>
                      </div>
                      <div className="col-12 col-md-6 col-lg-3">
                        <label htmlFor="form-label fw-bold">N° Police</label>
                        <select name="code" className='form-control' id="code">
                          <option value="">-- Sélectionner --</option>
                          <option value="12345">12345</option>
                          <option value="67890">67890</option>
                        </select>
                      </div>
                      <div className="col-12 col-md-6 col-lg-3">
                        <label htmlFor="form-label fw-bold">DEBUT INVENTAIRE</label>
                        <input 
                          type="date" 
                          className='form-control'
                          id="debut-inventaire"
                          name="debut-inventaire"
                        />
                      </div>
                    </div>
                   
                  </div>
                   <div className="col mt-3">
                      <button
                        className="btn btn-primary mt-3"
                      >Valider</button>
                    </div>
              </div>
              <p className='font-weight-bolder'><span className='text-purple'>Solde Ancien</span> {"-------->"}<span>20800000 €</span></p>
              <div className="row">
                {/*Deux tableaux */}
                <div className="col-12 col-md-6 col-lg-6">
                  <table className="table table-bordered">
                    <thead>
                      <tr>
                        <th>DATE EMISSION</th>
                        <th>N° POLICE</th>
                        <th>N° AVENANT</th>
                        <th>PRIME TTC</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>02-04-2020</td>
                        <td>67890</td>
                        <td>112233</td>
                        <td>1000 €</td>
                      </tr>
                      <tr>
                        <td>03-04-2020</td>
                        <td>78445</td>
                        <td>7754565</td>
                        <td>1700 €</td>
                      </tr>
                      <tr>
                        <td>08-12-2023</td>
                        <td>788665</td>
                        <td>784562</td>
                        <td>1900 €</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="col-12 col-md-6 col-lg-6">
                  <table className={"table table-bordered" + (isMediaQueryActive ? " table-responsive" : "")}>
                    <thead>
                      <tr>
                        <th details="DATE ENCAISSEMENT">DATE ENCAISS</th>
                        <th>NATURE ENCAISS</th>
                        <th>REFERENCE</th>
                        <th>MONTANT</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>01/01/2023</td>
                        <td>Exemple de transaction</td>
                        <td>Ref-04555</td>
                        <td>200 €</td>
                      </tr>
                      <tr>
                        <td>02/01/2023</td>
                        <td>Autre transaction</td>
                        <td>Ref-04556</td>
                        <td>300 €</td>
                      </tr>
                      <tr>
                        <td>03/01/2023</td>
                        <td>Encore une autre</td>
                        <td>Ref-04557</td>
                        <td>150 €</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className='font-weight-bolder'><span className='text-purple'>Solde Nouveau</span> {"-------->"}<span>24580000000 €</span></p>
              <p className='font-weight-bolder'><span className='text-purple'>Total Solde</span> {"-------->"}<span>58000000000 €</span></p>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SituationFinancierePage