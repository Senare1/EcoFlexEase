import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";


const TestPrint = () => {
  const contentRef = useRef(null);
  const handlePrint = useReactToPrint({
    contentRef,
    documentTitle:"Title"
  });

  return (
    <div>
      <button onClick={()=>handlePrint()}>Print</button>
      <div ref={contentRef} > Print Me </div>
    </div>
  );
};

export default TestPrint;
