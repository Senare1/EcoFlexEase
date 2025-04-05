import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const optionsImages = [
  { id: "image_top", label: "Image du haut" },
  { id: "image_down", label: "Image du bas" },
  { id: "image_left", label: "Image de gauche" },
  { id: "image_right", label: "Image de droite" },
];

const MySwal = withReactContent(Swal);

const ImageGallery = ({ resource, images, returnUploadedImages }) => {
  const MAX_FILE_SIZE_MB = 2;

  const handleFileChange = async (e, id) => {
    const file = e.target.files[0];
    if (!file) return;

    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > MAX_FILE_SIZE_MB) {
      MySwal.fire(`L’image est trop grande (${fileSizeMB.toFixed(2)} Mo). Max: ${MAX_FILE_SIZE_MB} Mo`,'','error');
      return;
    }

    if (returnUploadedImages) {
      returnUploadedImages({ id, file });
    }
  };

  return (
    <div className="row">
      <div className="row clearfix">
        {optionsImages.map(({ id, label }) => (
          <div className="col" key={id}>
            <label htmlFor={id}>
              <div className="card border" style={{ width: "12rem" }}>
                <div className="card-img-top">
                  {resource?.[id] ? (
                    <img
                      src={`http://127.0.0.1:8000/storage/${resource[id]}`}
                      alt="logo"
                      style={{ width: "12rem", height: "12rem" }}
                    />
                  ) : images?.[id] ? (
                    <img
                      src={images[id]}
                      alt="logo"
                      style={{ width: "12rem", height: "12rem" }}
                    />
                  ) : (
                    <i className="fas fa-image mx-1" style={{ fontSize: "11rem", color: "gray" }}></i>
                  )}
                  <input
                    hidden
                    name={id}
                    type="file"
                    accept="image/*"
                    id={id}
                    onChange={(e) => handleFileChange(e, id)}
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
  );
};

export default ImageGallery;
