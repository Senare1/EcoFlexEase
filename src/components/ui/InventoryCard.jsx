import React from 'react';
import { Link } from 'react-router-dom';


const CARD_STYLES = {
  backgroundColor: "mintcream",
  display: "flex",
  flexDirection: "row",
  flexDirection: 'row',
  backgroundColor: "#696969",
  border: 0,
  boxShadow: "0 7px 7px rgba(0, 0, 0, 0.18)",
  margin: "3em auto",
  cursor: 'pointer'
}


const CARD_BODY_STYLES = {
    display: "flex",
    justifyContent: "space-between"
}

const TEXT_SECTION_STYLES = {
    maxWidth: "60%",   
}

const CTA_SECTION_STYLES = {
    maxWidth: "40%",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    justifyContent: "space-between"
}

const IMG_STYLES = {
    maxWidth: "100px",
    margin: "auto",
    padding: "0.5em",
    borderRadius: "0.7em",
}

const CTA_SECTION_BTN_STYLES = {
    padding: "0.2em 0.5em",
    fontSize: "1em",
    color: "#fff",
}

const CARD_TEXT_STYLES = {
    letterSpacing: "0.1em",
}

const InventoryCard = ({ inventory, onSelect, selectedValue }) => {
    const imageSrc = inventory.material_image_top || inventory.material_image_down || inventory.material_image_left || inventory.material_image_right || "";
    const imageAlt = inventory.observation || "Inventory Image";
   
    return (
        <div 
            style={CARD_STYLES}
            className={`col-12 col-lg-5 bg-info-subtle m-1 ${selectedValue === inventory.id ? 'card border-primary border-2' : ""} bg-primary-subtle  shadow-lg border rounded-1`} 
        >
            {imageSrc && <img style={IMG_STYLES} src={`http://127.0.0.1:8000/storage/${imageSrc}`} alt={imageAlt} className='card-img-top' />}
            <div className="card-body" style={CARD_BODY_STYLES}>
                <div className="text-section" style={TEXT_SECTION_STYLES}>
                    <h5 className="card-title fw-bold">Etat : {inventory.material_state}</h5>
                    <p style={CARD_TEXT_STYLES} className="card-text char-truncate fw-bold"> Satut : {inventory.material_status}</p>
                </div>
                <div className="cta-section" style={CTA_SECTION_STYLES}>
                    <div className='text-end text-nowrap'>{inventory.inventory_date}</div>
                    <Link 
                        style={CTA_SECTION_BTN_STYLES} 
                        className='btn btn-secondary'
                        onClick={() => onSelect(inventory)}
                    >Consulter</Link>
                </div>
            </div>
        </div>
    );
};

export default InventoryCard;
