import { QRCodeSVG } from 'qrcode.react'
import React from 'react'

const GenerateQrCode = ({materialId}) => {

    const handlePrint = () => {

    }

  

  return <div className='wraper-content'>
            <div className="row">
                <h1>QrCode du materiel</h1>
                <div className="row text-center">
                    <QRCodeSVG
                        value={materialId}
                        size={256}
                        bgColor={"#ffffff"}
                        fgColor={"#000000"}
                        level={"L"}
                    />
                </div>
                <div className="row">
                    <div className="col form-control">
                        <button onClick={handlePrint}>Imprimer</button>
                    </div>
                </div>
            </div>
    </div>
}

export default GenerateQrCode
