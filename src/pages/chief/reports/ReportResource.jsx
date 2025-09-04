import React, { useEffect, useState } from 'react';
import api from '../../../services/api';
import Select from 'react-select';
import SessionReportPreview from './SessionReportPreview';

const ReportResource = () => {
  const [reportType,setReportType] = useState('')
  const [error,setError] = useState('')
  const [sessions,setSessions] = useState([])
  const [session,setSession] = useState('')
  const [isPrevieuw,setIsPrevieuw] = useState(false)
  const reports = [
    {
      title: "Rapport d'inventaire",
      description: "Consultez les inventaires réalisés.",
      icon: "fas fa-clipboard-list",
      color: "primary",
      type:"session"
    },
    {
      title: "Rapport par utilisateur",
      description: "Activité des utilisateurs.",
      icon: "fas fa-user",
      color: "warning",
      type:'user'
    },
    {
      title: "Rapport par matériel",
      description: "Historique par équipement.",
      icon: "fas fa-desktop",
      color: "info",
      type:'material'
    },
  ];

  //Recupérer toute les sessions
  useEffect(()=>{
    const fetchSession = async () => {
      try {
        const response = await api.get('/inventory_sessions');
        if (response.data.status) {
        setSessions(response.data.inventory_sessions);
        } else {
        setError("Impossible de récupérer les sessions.");
        }
    } catch (error) {
        setError("Une erreur est survenue. Veuillez réessayer.");
    }
  }
    fetchSession()
  },[])

  const handleClick = (e) => {
    if (e==="user") {
      setReportType(e)
      alert("Par Utilisateur")
    }else if (e==="session"){
      setReportType(e)
    }else if (e==="material"){
      setReportType(e)
      alert("Par Matériel")
    }
  }

  return (
    <>{!isPrevieuw ?
      <div className="container-fluid">
        <div className="row mt-2">
          <div className="col">
            <div className="card card-secondary">

              <div className="card-header">
                <h1 className="card-title mb-4">📊 Génération de Rapports</h1>
              </div>

              <div className="row justify-content-center g-4 my-4">
                {reports.map((report, index) => (
                  <div key={index} className="col-sm-6 col-md-4 col-lg-3">
                    <div className={`card border-${report.color} h-100 shadow`}>
                      <div className={`card-header bg-${report.color} text-white text-center`}>
                        <i className={`${report.icon} fa-2x`}></i>
                      </div>
                      <div className="card-body d-flex flex-column">
                        <h5 className="card-title">{report.title}</h5>
                        <p className="card-text flex-grow-1">{report.description}</p>
                        <button
                          className={`btn btn-${report.color} mt-auto`}
                          onClick={() => handleClick(report.type)}
                        >
                          Générer le rapport
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {reportType === 'session' && (
              <div className='m-2'>
                  <div className='row justify-content-center col-lg-10 col-md-10 col-12'>
                      <label htmlFor="session" className='mr-2 label-control'>La session à générer le rapport</label>
                      <div className="row">
                        <div className="col">
                        <Select 
                          id='session'
                          name='session'
                          options={sessions.map((session) => ({
                            value:session.id,
                            label:session.name
                          }))}
                          value={sessions.map((session) => ({
                            value:session.id,
                            label:session.name
                          })).find(ses => ses.value === session)}
                          onChange={(e) => setSession(e?.value || "")}
                          noOptionsMessage={() => "Auccune session disponible."}
                          classNamePrefix='select'
                        />
                        </div>
                        <div className="col-3">
                        <button
                            className="btn btn-primary"
                            onClick={()=> setIsPrevieuw(true)}
                        >
                            Valider
                        </button>
                        </div>
                    </div>
                  </div>
              </div>
              )}
            </div>
        </div>
      </div>
      </div>
      : <SessionReportPreview session={session}/>
      }
    </>
  );
};

export default ReportResource;
