import React from 'react';

const ImageCard = ({ image_url, id, label, onSelect }) => {
  const handleClick = () => {
    if (onSelect) onSelect(image_url);
  };

  return (
    <div className="col-md-3 col-sm-6" key={id} onClick={handleClick}>
    <div className="card" >
        <div className="card-body text-center p-1">
            <label htmlFor={id} className="d-block cursor-pointer">
                <div className="image-container" style={{
                    height: "100px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "5px",
                    overflow: "hidden",
                }}>
                    {image_url ? (
                        <img
                            src={image_url}
                            alt={label}
                            className="img-fluid"
                            style={{
                                maxHeight: "100%",
                                maxWidth: "100%",
                                objectFit: "contain"
                            }}
                        />
                    ) : (
                        <i className="fas fa-image" style={{ fontSize: "3rem", color: "#6c757d" }}></i>
                    )}
                </div>
                <div className="btn btn-sm btn-outline-primary w-100">
                    {label}
                </div>
            </label>
        </div>
    </div>
</div>
  );
};

export default ImageCard;
