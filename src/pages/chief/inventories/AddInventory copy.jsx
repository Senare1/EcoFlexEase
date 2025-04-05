import React, { useState } from 'react'
import WithoutQrCode from './WithoutQrCode';
import WithQrCode from './WithQrCode';



const AddInventory = () => {
  const [isWithoutQrCode,setIsWithoutCode] = useState(false)
  const [isWithQrCode,setIsWithQrCode] = useState(false)
  const [isThePage,setIsThePage] = useState(true)

  return (
    <>
    {isThePage &&(
      <section className="content">
          <div className="container-fluid">
              <div className="row mt-3">
                  <div className="col">
                      <div className="card card-primary">
                          <div className="card-header">
                              <h3 className="card-title">Enregistrement d'un inventaire</h3>
                          </div>
                            <div className="row m-3 ">
                              <h3 className='text-center my-3'>Bienvenu, les inventaires possibles</h3>
                              <div className="row">
                                <p>Le matériel ne dispose pas d'un code Qr,alors vous pouvez choisir <label htmlFor="with"><span className='text-info'>Inventaire Manuelle</span></label>.
                                  Ce type d'inventaire consiste à parcourir les agences, départements,bureaux, 
                                  pour retrouver le matériel à travers un critère de recherche comme le code d'immobilisation
                                  du matériel, son emplacement et bien d'autres.
                                <button id='with' className='btn btn-sm btn-primary ml-3 mr-1' 
                                onClick={ () => {                                  
                                  setIsWithoutCode(true);
                                  setIsThePage(false)}}>Inventaire Manuelle</button>
                                </p>
                              </div>
                              <div className="row">
                                <p>Sur le matériel est appogé un code Qr , 
                                  alors rien de plus simple, 
                                  il vous suffit de choisir 
                                  l'option <label htmlFor="without"><span className='text-success'>Scaner le QrCode</span></label> et le système se charge de vous fournir le matériel 
                                  correspondant à ce code Qr. 
                                <button id='without' className='btn btn-success btn-sm ml-3 mr-1' onClick={()=>{
                                  setIsWithQrCode(true);
                                  setIsThePage(false)
                                }}>Scaner le QrCode</button>
                                </p>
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
