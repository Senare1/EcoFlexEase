import React from 'react';
import { Link } from 'react-router-dom';

const MaterialCard = ({ material, onSelect, selectedValue }) => {
    const imageSrc = material.image_top || material.image_down || material.image_left || material.image_right;
    const imageAlt = material.designation_name || "Material Image";
   
    return (
        <div 
            className={`card bg-primary-subtle ${selectedValue === material.id ? 'border-primary border-2' : ""}`} 
            style={{
                display: "flex",
                flexDirection: "row",
                maxWidth: "23rem",
                border: 0,
                boxShadow: "0 7px 7px rgba(0, 0, 0, 0.18)",
                margin: "1em auto",
                padding: 0,
                overflow: "hidden"
            }}
        >
            {imageSrc && (
                <img 
                    src={`${imageSrc}`} 
                    alt={imageAlt} 
                    style={{
                        width: "25%",
                        objectFit: "cover",
                        padding: "0.5em",
                        borderRadius: "0.7em",
                    }} 
                />
            )}
            <div 
                className="card-body" 
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "1rem",
                    width: "100%"
                }}
            >
                <div style={{ maxWidth: "60%" }}>
                    <h5 className="card-title text-truncate mb-3"> <span className='text-info fw-bold text-wrap'>{material.materialModel}</span></h5>
                    <p className="card-text char-truncate fw-bold"><span className='text-success fw-bold text-wrap'>{material.code_immobilisation}</span></p>
                </div>
                <div style={{ 
                    maxWidth: "40%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    justifyContent: "space-between"
                }}>
                    <div className='text-end ml-1 text-wrap'>{material.state}</div>
                    <Link 
                        onClick={() => onSelect(material)}
                        className="btn btn-primary mt-2"
                    >Inventorier</Link>
                </div>
            </div>
        </div>
    );
};

export default MaterialCard;