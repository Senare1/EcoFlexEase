import React, { useState } from 'react'

const ShowImages = ({images}) => {
    const [image_top,setImageTop] = useState('');
    const [image_down,setImageDown] = useState('');
    const [image_left,setImageLeft] = useState('');
    const [image_right,setImageRight] = useState('');
    const [image,setImage] = useState(null);

    const optionsImages = [
        { id: "image_top", label: "Image du haut" },
        { id: "image_down", label: "Image du bas" },
        { id: "image_left", label: "Image de gauche" },
        { id: "image_right", label: "Image de droite" },
    ];
    
    
    const handlePhotoSize = (e, field) => {
        const file = e.target.files[0];
      
        if (!file) return;
      
        if (!file.type.startsWith("image/")) {
          setError("Le fichier sélectionné n'est pas une image.");
          return;
        }
      
        const maxSize = 2 * 1024 ** 1024;
        if (file.size > maxSize) {
          setError("L'image est trop lourde.");
          return;
        }
      
        dispatch({ type: "UPDATE_FIELD", field: `${field}_real`, value: file });
        dispatch({ type: "UPDATE_FIELD", field, value: URL.createObjectURL(file) });
      };

  return (
    
    <div className="row mx-1 border-2 border-info rounded">
    <p className="text-center text-info" style={{ fontStyle: "italic", fontWeight: "bolder", fontSize: "1.8rem" }}>
      Galerie du matériel
    </p>
      <div className="row clearfix">
        {optionsImages.map(({ id, label }) => (
          <div className="col" key={id}>
            <label htmlFor={id}>
              <div className="card border" style={{ width: "12rem" }}>
                <div className="card-img-top">
                  {state[id] ? (
                    <img src={state[id]} alt="logo" style={{ width: "12rem", height: "12rem" }} />
                  ) : (
                    <i className="fas fa-image mx-1" style={{ fontSize: "11rem", color: "gray" }}></i>
                  )}
                  <input
                    hidden
                    name={id}
                    type="file"
                    accept="image/*"
                    id={id}
                    onChange={(e) => handlePhotoSize(e, id)}
                  />
                </div>
                <div className="card-footer text-center">
                  <p>{label}</p>
                </div>
              </div>
            </label>
          </div>
        ))}
      </div>
</div>   
)
}

export default ShowImages
