import React, { useState } from 'react'
import WithoutQrCode from './WithoutQrCode_se';
import WithQrCode from './WithQrCode';



const AddInventory = () => {
  const [isWithoutQrCode,setIsWithoutCode] = useState(false)
  const [isWithQrCode,setIsWithQrCode] = useState(false)
  const [isThePage,setIsThePage] = useState(true)
  const [code_immobilisation,setCodeImmobilisation] = useState('')

  return (
    <>
    {isThePage &&(
      <section className="content">
          <div className="container-fluid">
              <div className="row mt-3">
                  <div className="col">
                      <div className="card card-primary">
                          <div className="card-header">
                              <h3 className="card-title">Enregistrement d'un nouvel inventaire</h3>
                          </div>
                            <div className="row m-3 ">
                              <div className="col-lg-10 col-12">
                                <label htmlFor="code_immobilisation">Code immobilisation</label>
                                <input
                                  className='form-control p-2 border rounded'
                                  type="text"
                                  id='code_immobilisation'
                                  name='code_immobilisation'
                                  onChange={(e)=>setCodeImmobilisation(e.target.value)} 
                                  placeholder='Cherchez par code immobilisation'
                                />
                              </div>
                              <div className="col">
                                <button className='rounded-pill p-3'><i className='fas fa-scan'></i></button>
                              </div>
                            </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>
  )}
      {isWithQrCode && (
        <WithQrCode />
      )}
        {isWithoutQrCode && (
        <WithoutQrCode />
      )}
    </>
  );
};

export default React.memo(AddInventory);
