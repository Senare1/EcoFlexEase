import React from 'react'

const AgentCard =  ({agent,onSelect,selectedValue}) => {
  return (
          <>
          {agent ?  (
          <div key={agent.id} className='col col-md-4 m-2'>
              <div className={`card ${selectedValue === agent.id ? 'border-primary border-2' :""} shadow border rounded-1`} style={{width:'18rem'}} 
                onClick={onSelect}
            >
                  {agent.image && (<img className='card-img-top'/> )}
                  <div className="card-body text-center my-1">
                      <div className="row">
                        <div className="col"><p className='card-title text-center'>{agent.name ?? agent.number}</p></div>
                        <div className="col"><p className='card-title text-center'>Matériels disponibles : 500</p></div>
                      </div>
                  </div>
                  <div className="card-footer">
                      {(agent?.email) ? (<p>{agent?.email}</p>):(<p>{agent?.phone}</p>)}
              </div>
            </div>
          </div>
          ) : (<p className='text-center my-2'>Aucun enregistrement disponible</p>)}
    </>
  )
}

export default AgentCard
