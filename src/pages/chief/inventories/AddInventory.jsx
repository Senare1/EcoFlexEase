import React, { useState } from 'react'
// import WithoutQrCode from './WithoutQrCode_se';
import WithQrCode from './WithoutQrCode';
import WithoutQrCode from './WithoutQrCode';



const AddInventory = () => {
  const [isWithoutQrCode,setIsWithoutCode] = useState(false)
  const [isWithQrCode,setIsWithQrCode] = useState(false)
  const [isThePage,setIsThePage] = useState(true)
  const [code_immobilisation,setCodeImmobilisation] = useState('')
  const [openQrCode,setOpenQrCode] = useState(false);

  const handleReader = () => {
    setOpenQrCode(true)
  }
  return (
      <section className="content">
          <div className="container-fluid">
              <div className="row mt-3">
                  <div className="col mt-3">
                      <div className="card card-primary">
                          <div className="card-header">
                              <h3 className="card-title">Enregistrement d'un nouvel inventaire</h3>
                          </div>
                      </div>
                  </div>
              </div>
              {openQrCode && <WithQrCode />}
              <div className="row align-items-center m-2">
                <div className="col-lg-11 col-md-10 col-sm-6">
                  <label htmlFor="code_immobilisation">Code immobilisation</label>
                  <input
                    className='col-3 form-control btn-md p-2 border rounded-3'
                    type="text"
                    id='code_immobilisation'
                    name='code_immobilisation'
                    onChange={(e)=>setCodeImmobilisation(e.target.value)} 
                    placeholder='Par code immobilisation'
                  />
                </div>
                <div className="col-lg-1 col-md-2 col-sm-3 text-end">
                  <button
                    onClick={handleReader}
                    className="btn btn-white"
                    style={{ borderRadius: "30%" ,fontSize:"1.5rem",color:"white",backgroundColor:"gray"}}
                  >
                    <i className="fas fa-qrcode" />
                  </button>
                </div>
              </div>
              <WithoutQrCode />
          </div>
      </section>
  );
};

export default React.memo(AddInventory);
