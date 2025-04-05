import { Html5QrcodeScanner } from "html5-qrcode";
import React, { useEffect, useState, useRef } from "react";
import InventoryForm from "./InventoryForm";
import './../../../assets/css/scan_reader.css';

const WithQrCode = () => {
    const [scanResult, setScanResult] = useState(null);
    const [error, setError] = useState("");
    const scannerRef = useRef(null);

    useEffect(() => {
        if (!scannerRef.current) {
            scannerRef.current = new Html5QrcodeScanner("reader", {
                fps: 10,
                qrbox: { width: 250, height: 250 },
                aspectRatio: 1
            });

            scannerRef.current.render(
                (decodedText) => {
                    setScanResult(decodedText);
                    stopScanner(); // 🔹 Arrêter la caméra uniquement après un scan réussi
                },
                (errorMessage) => {
                    console.log(errorMessage);
                    setError("Nous avons rencontré une erreur lors du scan. Veuillez réessayer.");
                }
            );
        }

        return () => {
            // 🔹 S'assurer que la caméra est bien fermée en quittant la page
            if (scannerRef.current) {
                scannerRef.current.clear()
                    .catch(err => console.log("Erreur lors de l'arrêt du scanner", err));
            }
        };
    }, []);

    const stopScanner = () => {
        if (scannerRef.current) {
            scannerRef.current.clear()
                .then(() => { scannerRef.current = null; }) // 🔹 Supprime bien l'instance
                .catch(err => console.log("Erreur lors de la fermeture du scanner", err));
        }
    };

    return (
        <div className="container mx-auto bg-secondary mx-3">
            <h2 className="text-center">Scanner le QR Code du matériel</h2>
            {!scanResult ? <div id="reader" className="row m-2 w-100 mx-auto"></div> : <InventoryForm material_id={scanResult} />}
            {error && <p className="text-danger">{error}</p>}
        </div>
    );
};

export default WithQrCode;
