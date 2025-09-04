import { Html5QrcodeScanner } from "html5-qrcode";
import { useEffect, useState } from "react";

const TestReaderQrCode = () => {
    const [scanResult, setScanResult] = useState(null);

    useEffect(() => {
        const scanner = new Html5QrcodeScanner(
            "reader",
            { fps: 10, qrbox: 250 }
        );

        scanner.render(
            (decodedText) => {
                setScanResult(decodedText);
                scanner.clear(); // Arrête le scan après détection
            },
            (error) => {
                console.log(error);
            }
        );

        return () => scanner.clear(); // Nettoyage du scanner en quittant
    }, []);

    return (
        <div>
            <h2>Scanner un QR Code</h2>
            {!scanResult ? <div id="reader"></div> : <p>Résultat : {scanResult}</p>}
        </div>
    );
};

export default TestReaderQrCode;
