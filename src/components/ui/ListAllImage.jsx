import React, { useState } from "react";
import ImageCard from "./ImageCard";
import ShowImage from "./ShowImage";

const ListAllImage = ({ image_top, image_down, image_left, image_right, label }) => {
  const [selectedImage, setSelectedImage] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleSelect = (imageUrl) => {
    setSelectedImage(imageUrl);
    setShowModal(true);
  };

  return (
    <>
      <div className="row mx-1 border-2 border-info rounded">
        <p className="text-center text-info" style={{ fontStyle: "italic", fontWeight: "bolder", fontSize: "1.8rem" }}>
          {label}
        </p>
        <div className="row mx-3">
          <ImageCard image_url={image_top} id="image_top" label="Image du haut" onSelect={handleSelect} />
          <ImageCard image_url={image_down} id="image_down" label="Image du bas" onSelect={handleSelect} />
          <ImageCard image_url={image_left} id="image_left" label="Image de gauche" onSelect={handleSelect} />
          <ImageCard image_url={image_right} id="image_right" label="Image de droite" onSelect={handleSelect} />
        </div>
      </div>

      {showModal && <ShowImage image_url={selectedImage} onClose={() => setShowModal(false)} />}
    </>
  );
};

export default ListAllImage;
