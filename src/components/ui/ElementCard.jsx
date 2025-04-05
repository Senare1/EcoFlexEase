import React from 'react'

const ElementCard = ({image_url,element}) => {
    return (
        <div className="card" style="width: 18rem;">
            <img src={`http://127.0.0.1:8000/storage/${image_url}`}className="card-img-top" alt="..." />
                <div className="card-body">
                    <h5 className="card-title">{element.designation_name}</h5>
                    <p className="card-text">{element.locaclisation}</p>
                    <a href="#" className="btn btn-primary">Voir</a>
                </div>
        </div>
    )
}

export default ElementCard
