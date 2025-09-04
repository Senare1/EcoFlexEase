import React from 'react';
import { Link } from 'react-router-dom';
import { truncateText } from '../../pages/constants/constants';


const CARD_STYLES = {
  backgroundColor: "mintcream",
  display: "flex",
  flexDirection: "row",
  maxWidth:'400px',
  minWidth:'330px',
//   backgroundColor: "#696969",
  border: 0,
  boxShadow: "0 7px 7px rgba(0, 0, 0, 0.18)",
//   margin: "3em auto",
  cursor: 'pointer'
}


const CARD_BODY_STYLES = {
    display: "flex",
    // justifyContent: "space-between"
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

const CTA_SECTION_BTN_STYLES = {
    // padding: "0.2em 0.5em",
    fontSize: "1em",
    color: "#fff",
}

const CARD_TEXT_STYLES = {
    // letterSpacing: "0.1em",
}


const ElementCard = ({ element, onSelect, selectedValue,keysLabels }) => {
    return (
        <div 
            style={CARD_STYLES}
            className={`col-5 m-1 bg-info-subtle ${selectedValue === element.id ? 'card border-primary border-2' : ""} bg-primary-subtle  shadow-lg border rounded-1`} 
        >
            <div className="card-body" style={CARD_BODY_STYLES}>
                <div className="text-section mr-1" style={TEXT_SECTION_STYLES}>
                    <h5 className="card-title"><span className='fw-bold'>{keysLabels.first_label}</span> : <span className='text-info' style={{fontStyle:"oblique"}}>{element[keysLabels.first_value]}</span></h5>
                    <p style={CARD_TEXT_STYLES} className="card-text char-truncate"> <span className='fw-bold'>{keysLabels.second_label}</span>  : {element[keysLabels.second_value]}</p>
                </div>
                <div className="cta-section ml-1" style={CTA_SECTION_STYLES}>
                    <div className='text-end text-nowrap'>{element[keysLabels.last_value] ? truncateText(element[keysLabels.last_value],10) : "--"}</div>
                    <Link 
                        style={CTA_SECTION_BTN_STYLES} 
                        className='btn btn-secondary'
                        onClick={() => onSelect(element)}
                    >Consulter</Link>
                </div>
            </div>
        </div>
    );
};

export default ElementCard;
