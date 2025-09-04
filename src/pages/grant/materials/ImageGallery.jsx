import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const optionsImages = [
  { id: "image_top", label: "Image du haut" },
  { id: "image_down", label: "Image du bas" },
  { id: "image_left", label: "Image de gauche" },
  { id: "image_right", label: "Image de droite" },
];

const MySwal = withReactContent(Swal);

const ImageGallery = ({ resource = null, returnUploadedImages, baseStorageUrl = "http://127.0.0.1:8000/storage/" }) => {
  const MAX_FILE_SIZE_MB = 2;
  const [previewImages, setPreviewImages] = useState({});

  // Synchroniser les previews quand la resource change
  useEffect(() => {
    const initialPreviews = {};
    optionsImages.forEach(({ id }) => {
      initialPreviews[id] = resource?.[id] ? null : null; // Reset previews
    });
    setPreviewImages(initialPreviews);
  }, [resource]);

  const handleFileChange = (e, id) => {
    const file = e.target.files[0];
    if (!file) return;

    // Vérification du type et taille
    if (!file.type.startsWith("image/")) {
      MySwal.fire("Erreur", "Le fichier doit être une image (JPEG, PNG, etc.)", "error");
      return;
    }

    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > MAX_FILE_SIZE_MB) {
      MySwal.fire(
        "Taille maximale dépassée",
        `L'image est trop grande (${fileSizeMB.toFixed(2)} Mo). Maximum: ${MAX_FILE_SIZE_MB} Mo`,
        "error"
      );
      return;
    }

    // Libérer l'ancienne URL si elle existe
    if (previewImages[id]) {
      URL.revokeObjectURL(previewImages[id]);
    }

    const previewUrl = URL.createObjectURL(file);
    setPreviewImages(prev => ({ ...prev, [id]: previewUrl }));

    if (returnUploadedImages) {
      returnUploadedImages({ id, file });
    }
  };

  const getImageSource = (id) => {
    if (previewImages[id]) return previewImages[id];
    if (resource?.[id]) return `${baseStorageUrl}${resource[id]}`;
    return null;
  };

  // Nettoyage des URLs lors du démontage
  useEffect(() => {
    return () => {
      Object.values(previewImages).forEach(url => {
        if (url) URL.revokeObjectURL(url);
      });
    };
  }, [previewImages]);

  return (
    <div className="container-fluid mt-3">
      <div className="row">
        <div className="col-12">
          <h5 className="text-center mb-4">Galerie du matériel</h5>
        </div>
      </div>
      
      <div className="row justify-content-center">
        {optionsImages.map(({ id, label }) => {
          const imageSrc = getImageSource(id);
          
          return (
            <div className="col-md-3 col-sm-6 mb-1" key={id}>
              <div className="card h-100">
                <div className="card-body text-center p-2">
                  <label htmlFor={id} className="d-block cursor-pointer">
                    <div className="image-container" style={{ 
                      height: "100px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: "#f8f9fa",
                      borderRadius: "5px",
                      overflow: "hidden",
                      // marginBottom: "5px"
                    }}>
                      {imageSrc ? (
                        <img
                          src={imageSrc}
                          alt={label}
                          className="img-fluid"
                          style={{ 
                            maxHeight: "100%",
                            maxWidth: "100%",
                            objectFit: "contain"
                          }}
                        />
                      ) : (
                        <i 
                          className="fas fa-image" 
                          style={{ 
                            fontSize: "3rem", 
                            color: "#6c757d" 
                          }}
                        ></i>
                      )}
                    </div>
                    
                    <div className="btn btn-sm btn-outline-primary w-100 mb-0">
                      {imageSrc ? "Changer" : "Ajouter"} {label}
                    </div>
                    
                    <input
                      type="file"
                      id={id}
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, id)}
                      style={{ display: "none" }}
                    />
                  </label>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="row">
        <div className="col-12 text-center text-muted">
          <small>Taille maximale par image: {MAX_FILE_SIZE_MB} Mo</small>
        </div>
      </div>
    </div>
  );
};

export default ImageGallery;