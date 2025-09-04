import { QRCodeSVG } from 'qrcode.react'
import React, { useRef } from 'react'
import { useNavigate } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';

const GenerateQrCode = ({material_id,onCloseButton}) => {
    const navigate = useNavigate("")
    const componentRef = useRef(null);
    
    const handlePrint = useReactToPrint({
        documentTitle: `QrCode du matériel_${material_id}`,
        onAfterPrint: () => {
            navigate("/grant/all_materials");
            },
        // fonts: CUSTOM_FONTS
    });

    const reactToPrintContent = () => {
        return componentRef.current;
      };

    return (
    <div className="col">
    <div className="card card-primary">
      <div className="card-header">
        <h3 className="card-title">Code QR du matériel</h3>
      </div>
      <div  ref={componentRef}  className="row my-3 d-flex justify-content-center">
        <QRCodeSVG
          value={material_id || "TEST_QRCODE"}
          size={256}
          bgColor={"#ffffff"}
          fgColor={"#000000"}
          level={"L"}
        />
      </div>
      <div className="d-flex justify-content-between my-2">
        <button
          className="btn btn-danger btn-block mx-2"
          onClick={onCloseButton}
        >
          Fermer
        </button>
        <button 
            className="btn btn-success btn-block mx-2" 
            onClick={()=>handlePrint(reactToPrintContent)}>
          Imprimer
        </button>
      </div>
    </div>
  </div>
  )
}

export default GenerateQrCode
