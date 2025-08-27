import React, { useState, useEffect } from 'react';

const FinanceDash = () => {
  const [isMediaQueryActive, setIsMediaQueryActive] = useState(false);
  const [selectedCode, setSelectedCode] = useState('');
  const [selectedAssure, setSelectedAssure] = useState('');
  const [selectedPolice, setSelectedPolice] = useState('');
  const [filteredAssures, setFilteredAssures] = useState([]);
  const [filteredPolices, setFilteredPolices] = useState([]);

  // Données simulées avec hiérarchie
  const fakeData = {
    codesIntermediaires: [
      { 
        id: '12345', 
        name: '12345',
        assures: [
          {
            id: '11111',
            name: '11111',
            polices: ['44444', '55555'],
            emissions: [
              { date: '02-04-2020', police: 44444, avenant: 112233, prime: 1000 },
              { date: '05-04-2020', police: 55555, avenant: 7754565, prime: 1700 }
            ],
            encaissements: [
              { date: '01/01/2023', nature: 'Paiement client', reference: 'Ref-04555', montant: 200 },
              { date: '02/01/2023', nature: 'Règlement facture', reference: 'Ref-04556', montant: 300 }
            ],
            solde: { ancien: 20800000, nouveau: 24580000000, total: 58000000000 }
          }
        ]
      },
      { 
        id: '67890', 
        name: '67890',
        assures: [
          {
            id: '22222',
            name: '22222',
            polices: ['66666', '77777'],
            emissions: [
              { date: '10-05-2020', police: 66666, avenant: 445566, prime: 2500 },
              { date: '15-05-2020', police: 77777, avenant: 778899, prime: 3200 }
            ],
            encaissements: [
              { date: '10/02/2023', nature: 'Virement bancaire', reference: 'Ref-04560', montant: 500 },
              { date: '15/02/2023', nature: 'Chèque', reference: 'Ref-04561', montant: 400 }
            ],
            solde: { ancien: 15600000, nouveau: 18950000000, total: 42000000000 }
          }
        ]
      },
      { 
        id: '24680', 
        name: '24680',
        assures: [
          {
            id: '33333',
            name: '33333',
            polices: ['88888', '99999'],
            emissions: [
              { date: '20-06-2020', police: 88888, avenant: 334455, prime: 1800 },
              { date: '25-06-2020', police: 99999, avenant: 667788, prime: 2100 }
            ],
            encaissements: [
              { date: '20/03/2023', nature: 'Espèces', reference: 'Ref-04565', montant: 350 },
              { date: '25/03/2023', nature: 'Carte bancaire', reference: 'Ref-04566', montant: 450 }
            ],
            solde: { ancien: 18500000, nouveau: 22130000000, total: 51000000000 }
          }
        ]
      }
    ],
    // Données par défaut (quand rien n'est sélectionné)
    defaultData: {
      emissions: [
        { date: '02-04-2020', police: 67890, avenant: 112233, prime: 1000 },
        { date: '03-04-2020', police: 78445, avenant: 7754565, prime: 1700 },
        { date: '08-12-2023', police: 788665, avenant: 784562, prime: 1900 }
      ],
      encaissements: [
        { date: '01/01/2023', nature: 'Paiement client', reference: 'Ref-04555', montant: 200 },
        { date: '02/01/2023', nature: 'Règlement facture', reference: 'Ref-04556', montant: 300 },
        { date: '03/01/2023', nature: 'Virement bancaire', reference: 'Ref-04557', montant: 150 }
      ],
      solde: { ancien: 20800000, nouveau: 24580000000, total: 58000000000 }
    }
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    const handleMediaQueryChange = (event) => {
      setIsMediaQueryActive(event.matches);
    };
    mediaQuery.addEventListener('change', handleMediaQueryChange);
    handleMediaQueryChange(mediaQuery);
    
    return () => {
      mediaQuery.removeEventListener('change', handleMediaQueryChange);
    };
  }, []);

  // Fonction pour formater les nombres avec séparateurs de milliers
  const formatNumber = (number) => {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  // Fonction pour gérer le changement de sélection du code intermédiaire
  const handleCodeChange = (e) => {
    const codeId = e.target.value;
    setSelectedCode(codeId);
    setSelectedAssure('');
    setSelectedPolice('');
    
    if (codeId) {
      const code = fakeData.codesIntermediaires.find(c => c.id === codeId);
      setFilteredAssures(code ? code.assures : []);
      setFilteredPolices([]);
    } else {
      setFilteredAssures([]);
      setFilteredPolices([]);
    }
  };

  // Fonction pour gérer le changement de sélection du numéro assuré
  const handleAssureChange = (e) => {
    const assureId = e.target.value;
    setSelectedAssure(assureId);
    setSelectedPolice('');
    
    if (assureId && selectedCode) {
      const code = fakeData.codesIntermediaires.find(c => c.id === selectedCode);
      if (code) {
        const assure = code.assures.find(a => a.id === assureId);
        setFilteredPolices(assure ? assure.polices : []);
      }
    } else {
      setFilteredPolices([]);
    }
  };

  // Fonction pour gérer le changement de sélection du numéro de police
  const handlePoliceChange = (e) => {
    setSelectedPolice(e.target.value);
  };

  // Déterminer quelle donnée afficher en fonction de la sélection
  const getCurrentData = () => {
    if (selectedPolice && selectedAssure && selectedCode) {
      const code = fakeData.codesIntermediaires.find(c => c.id === selectedCode);
      if (code) {
        const assure = code.assures.find(a => a.id === selectedAssure);
        if (assure) {
          // Pour simplifier, on retourne les données de l'assuré même si une police spécifique est sélectionnée
          return {
            emissions: assure.emissions.filter(e => e.police.toString() === selectedPolice),
            encaissements: assure.encaissements,
            solde: assure.solde
          };
        }
      }
    } else if (selectedAssure && selectedCode) {
      const code = fakeData.codesIntermediaires.find(c => c.id === selectedCode);
      if (code) {
        const assure = code.assures.find(a => a.id === selectedAssure);
        if (assure) {
          return {
            emissions: assure.emissions,
            encaissements: assure.encaissements,
            solde: assure.solde
          };
        }
      }
    } else if (selectedCode) {
      const code = fakeData.codesIntermediaires.find(c => c.id === selectedCode);
      if (code) {
        // Fusionner les données de tous les assurés de ce code
        const allEmissions = code.assures.flatMap(a => a.emissions);
        const allEncaissements = code.assures.flatMap(a => a.encaissements);
        const totalAncien = code.assures.reduce((sum, a) => sum + a.solde.ancien, 0);
        const totalNouveau = code.assures.reduce((sum, a) => sum + a.solde.nouveau, 0);
        const totalTotal = code.assures.reduce((sum, a) => sum + a.solde.total, 0);
        
        return {
          emissions: allEmissions,
          encaissements: allEncaissements,
          solde: { ancien: totalAncien, nouveau: totalNouveau, total: totalTotal }
        };
      }
    }
    
    // Données par défaut
    return fakeData.defaultData;
  };

  const currentData = getCurrentData();

  return (
    <>
      <style>
        {`
          .finance-dashboard {
            padding: 20px;
            font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #f5f7ff 0%, #f0f4ff 100%);
            min-height: 100vh;
          }
          
          .dashboard-header {
            margin-bottom: 30px;
            padding: 25px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 16px;
            color: white;
            box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
            text-align: center;
          }
          
          .dashboard-header h2 {
            margin: 0;
            font-weight: 700;
            font-size: 2.2rem;
            letter-spacing: 0.5px;
          }
          
          .dashboard-header p {
            margin: 12px 0 0;
            opacity: 0.9;
            font-size: 1.1rem;
            font-weight: 300;
          }
          
          .dashboard-card {
            background: white;
            border-radius: 16px;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
            overflow: hidden;
            backdrop-filter: blur(10px);
          }
          
          .filters-section {
            padding: 28px;
            border-bottom: 1px solid #eaeef2;
            background: linear-gradient(to right, #fafbff, #f6f9ff);
          }
          
          .filters-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
            gap: 24px;
            align-items: end;
          }
          
          .filter-group {
            display: flex;
            flex-direction: column;
          }
          
          .filter-group label {
            font-weight: 600;
            margin-bottom: 10px;
            color: #4a5568;
            font-size: 0.95rem;
            display: flex;
            align-items: center;
          }
          
          .filter-group label:before {
            content: "•";
            color: #667eea;
            margin-right: 8px;
            font-size: 1.2rem;
          }
          
          .form-select, .form-control {
            padding: 14px 16px;
            border: 1px solid #dce1e6;
            border-radius: 10px;
            font-size: 0.95rem;
            transition: all 0.3s ease;
            background-color: white;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
          }
          
          .form-select:focus, .form-control:focus {
            outline: none;
            border-color: #667eea;
            box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.15);
            transform: translateY(-2px);
          }
          
          .button-group {
            display: flex;
            justify-content: flex-start;
          }
          
          .btn-icon {
            font-weight: bold;
            transition: transform 0.3s ease;
          }
          
          .btn:hover .btn-icon {
            transform: translateX(4px);
          }
          
          .solde-section {
            padding: 24px 28px;
            display: flex;
            flex-wrap: wrap;
            gap: 24px;
            background: linear-gradient(to right, #f8faff, #f5f9ff);
            border-bottom: 1px solid #eaeef2;
          }
          
          .solde-card {
            display: flex;
            align-items: center;
            gap: 16px;
            padding: 20px 24px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
            flex: 1;
            min-width: 250px;
            border-left: 4px solid #667eea;
            transition: all 0.3s ease;
          }
          
          .solde-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
          }
          
          .solde-card.total {
            background: linear-gradient(135deg, #f8faff 0%, #edf2ff 100%);
            border-left: 4px solid #764ba2;
          }
          
          .solde-label {
            font-weight: 700;
            color: #4a5568;
            font-size: 1rem;
          }
          
          .solde-arrow {
            color: #a0aec0;
            font-weight: bold;
            font-size: 1.2rem;
          }
          
          .solde-amount {
            font-weight: 800;
            color: #2d3748;
            font-size: 1.3rem;
            background: linear-gradient(135deg, #2c3e50 0%, #4a6491 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          
          .tables-section {
            padding: 28px;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
            gap: 28px;
            background: white;
          }
          
          .table-container {
            overflow: hidden;
            border-radius: 12px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
            transition: all 0.3s ease;
          }
          
          .table-container:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
          }
          
          .table-card {
            background: white;
            border-radius: 12px;
            overflow: hidden;
            height: 100%;
          }
          
          .table-card h3 {
            margin: 0;
            padding: 20px 24px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            font-size: 1.2rem;
            font-weight: 600;
            letter-spacing: 0.5px;
          }
          
          .table-responsive {
            overflow-x: auto;
          }
          
          .data-table {
            width: 100%;
            border-collapse: collapse;
          }
          
          .data-table th {
            background-color: #f8fafc;
            padding: 16px 20px;
            text-align: center;
            font-weight: 700;
            color: #4a5568;
            font-size: 0.95rem;
            border-bottom: 2px solid #e2e8f0;
          }
          
          .data-table td {
            padding: 14px 20px;
            border-bottom: 1px solid #e2e8f0;
            color: #4a5568;
            text-align: center;
            transition: all 0.2s ease;
          }

          .data-table td:first-child,
          .data-table th:first-child {
            text-align: left;
            padding-left: 24px;
          }

          .data-table td:last-child,
          .data-table th:last-child {
            font-family: 'Courier New', monospace;
            font-weight: 600;
            color: #2d3748;
          }
          
          .data-table tr {
            transition: all 0.2s ease;
          }
          
          .data-table tr:hover {
            background-color: #f6f9ff;
          }
          
          .data-table tr:hover td {
            transform: translateY(1px);
          }
          
          /* Responsive adjustments */
          @media (max-width: 1024px) {
            .dashboard-header h2 {
              font-size: 1.9rem;
            }
            
            .tables-section {
              grid-template-columns: 1fr;
            }
          }
          
          @media (max-width: 768px) {
            .finance-dashboard {
              padding: 15px;
            }
            
            .dashboard-header {
              padding: 20px;
              margin-bottom: 20px;
            }
            
            .dashboard-header h2 {
              font-size: 1.7rem;
            }
            
            .dashboard-header p {
              font-size: 1rem;
            }
            
            .filters-grid {
              grid-template-columns: 1fr;
              gap: 18px;
            }
            
            .filters-section,
            .tables-section,
            .solde-section {
              padding: 20px;
            }
            
            .solde-section {
              flex-direction: column;
            }
            
            .solde-card {
              min-width: 100%;
            }
            
            .data-table th,
            .data-table td {
              padding: 12px 14px;
              font-size: 0.85rem;
            }
            
            .btn {
              width: 100%;
              justify-content: center;
            }
          }
          
          @media (max-width: 480px) {
            .dashboard-header h2 {
              font-size: 1.5rem;
            }
            
            .filters-section,
            .tables-section,
            .solde-section {
              padding: 16px;
            }
            
            .data-table {
              font-size: 0.8rem;
            }
            
            .data-table th,
            .data-table td {
              padding: 10px 8px;
            }
            
            .data-table td:first-child,
            .data-table th:first-child {
              padding-left: 12px;
            }
            
            .solde-card {
              flex-direction: column;
              text-align: center;
              gap: 10px;
            }
            
            .solde-arrow {
              transform: rotate(90deg);
            }
          }

          /* Animation for elements */
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          .dashboard-card > * {
            animation: fadeIn 0.5s ease-out;
          }
          
          .table-container:nth-child(1) {
            animation-delay: 0.1s;
          }
          
          .table-container:nth-child(2) {
            animation-delay: 0.2s;
          }
          
          .solde-card:nth-child(1) {
            animation-delay: 0.3s;
          }
          
          .solde-card:nth-child(2) {
            animation-delay: 0.4s;
          }
        `}
      </style>

      <div className="finance-dashboard">
        <div className="dashboard-card">
          <div className="filters-section">
            <div className="filters-grid">
              <div className="filter-group">
                <label htmlFor="code">Code Intermédiaire</label>
                <select 
                  name="code" 
                  id="code" 
                  className="form-select"
                  value={selectedCode}
                  onChange={handleCodeChange}
                >
                  <option value="">-- Sélectionner --</option>
                  {fakeData.codesIntermediaires.map(code => (
                    <option key={code.id} value={code.id}>{formatNumber(code.name)}</option>
                  ))}
                </select>
              </div>
              
              <div className="filter-group">
                <label htmlFor="assure">N° Assuré</label>
                <select 
                  name="assure" 
                  id="assure" 
                  className="form-select"
                  value={selectedAssure}
                  onChange={handleAssureChange}
                  disabled={!selectedCode}
                >
                  <option value="">-- Sélectionner --</option>
                  {filteredAssures.map(assure => (
                    <option key={assure.id} value={assure.id}>{formatNumber(assure.name)}</option>
                  ))}
                </select>
              </div>
              
              <div className="filter-group">
                <label htmlFor="police">N° Police</label>
                <select 
                  name="police" 
                  id="police" 
                  className="form-select"
                  value={selectedPolice}
                  onChange={handlePoliceChange}
                  disabled={!selectedAssure}
                >
                  <option value="">-- Sélectionner --</option>
                  {filteredPolices.map(police => (
                    <option key={police} value={police}>{formatNumber(police)}</option>
                  ))}
                </select>
              </div>
              
              <div className="filter-group">
                <label htmlFor="debut-inventaire">Début Inventaire</label>
                <input 
                  type="date" 
                  className="form-control"
                  id="debut-inventaire"
                  name="debut-inventaire"
                />
              </div>
            </div>
          </div>
          
          <div className="solde-section">
            <div className="solde-card">
              <span className="solde-label">Solde Ancien</span>
              <span className="solde-arrow">→</span>
              <span className="solde-amount">{formatNumber(currentData.solde.ancien)} FCFA</span>
            </div>
          </div>
          
          <div className="tables-section">
            <div className="table-container">
              <div className="table-card">
                <h3>Émissions de polices</h3>
                <div className="table-responsive">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>DATE EMISSION</th>
                        <th>N° POLICE</th>
                        <th>N° AVENANT</th>
                        <th>PRIME TTC</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentData.emissions.map((emission, index) => (
                        <tr key={index}>
                          <td>{emission.date}</td>
                          <td>{formatNumber(emission.police)}</td>
                          <td>{formatNumber(emission.avenant)}</td>
                          <td>{formatNumber(emission.prime)} FCFA</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            
            <div className="table-container">
              <div className="table-card">
                <h3>Encaissements</h3>
                <div className="table-responsive">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>DATE ENCAISS</th>
                        <th>NATURE ENCAISS</th>
                        <th>RÉFÉRENCE</th>
                        <th>MONTANT</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentData.encaissements.map((encaissement, index) => (
                        <tr key={index}>
                          <td>{encaissement.date}</td>
                          <td>{encaissement.nature}</td>
                          <td>{encaissement.reference}</td>
                          <td>{formatNumber(encaissement.montant)} FCFA</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          
          <div className="solde-section">
            <div className="solde-card">
              <span className="solde-label">Solde Nouveau</span>
              <span className="solde-arrow">→</span>
              <span className="solde-amount">{formatNumber(currentData.solde.nouveau)} FCFA</span>
            </div>
            
            <div className="solde-card total">
              <span className="solde-label">Total Solde</span>
              <span className="solde-arrow">→</span>
              <span className="solde-amount">{formatNumber(currentData.solde.total)} FCFA</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FinanceDash;