import React from 'react';

const ImageCard = ({ image_url, id, label, onSelect }) => {
  const handleClick = () => {
    if (onSelect) onSelect(image_url);
  };

  return (
    <div className="col-3 card border m-1" style={{maxWidth:"15rem"}} onClick={handleClick}>
      <label htmlFor={id}>
          <div className="card-img-top">
            {image_url ? (
              <img
              className='img-fluid m-1'
                src={`http://127.0.0.1:8000/storage/${image_url}`}
                alt={label}
                style={{ width: '12rem', height: '12rem' ,cursor:"pointer"}}
              />
            ) : (
              <i
                className="fas fa-image mx-1"
                style={{ fontSize: '11rem', color: 'gray' }}
              ></i>
            )}
          </div>
          <div className="card-footer text-center" style={{cursor:"pointer"}}>
            <p>{label}</p>
          </div>
      </label>
    </div>
  );
};

export default ImageCard;
