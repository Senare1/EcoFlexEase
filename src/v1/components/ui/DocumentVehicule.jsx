import React, { useRef, useState } from 'react';
import { FaFileInvoice, FaFilePdf, FaImage, FaPlus, FaTimes } from 'react-icons/fa';

const DocumentVehiculeFixed = ({ 
  elements = [], 
  onFilesChange,
  acceptTypes = '.jpg,.jpeg,.png,.gif,.pdf',
  columns = 2
}) => {
  const [files, setFiles] = useState({});
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');
  const fileInputRefs = useRef({});

  const acceptedMimeTypes = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'application/pdf',
  ];

  const maxSize = 5 * 1024 * 1024; // 5MB

  const handleFileUpload = (elementName, e) => {
    const selectedFile = e.target.files[0];
    setError('');
    
    if (!selectedFile) return;

    // Validation du fichier
    if (!acceptedMimeTypes.includes(selectedFile.type)) {
      setError('Seuls les fichiers JPEG, PNG, GIF et PDF sont autorisés');
      return;
    }

    if (selectedFile.size > maxSize) {
      setError('Le fichier dépasse la taille maximale de 5MB');
      return;
    }

    // Création de l'objet fichier avec prévisualisation
    const fileWithPreview = {
      id: Date.now() + Math.random(),
      file: selectedFile,
      preview: selectedFile.type.includes('image') 
        ? URL.createObjectURL(selectedFile) 
        : null,
      type: selectedFile.type.includes('image') ? 'image' : 'pdf'
    };

    const updatedFiles = {
      ...files,
      [elementName]: fileWithPreview
    };

    setFiles(updatedFiles);
    if (onFilesChange) onFilesChange(updatedFiles);
    e.target.value = ''; // Réinitialise l'input
  };

  const triggerFileInput = (elementName) => {
    fileInputRefs.current[elementName].click();
  };

  const openFileModal = (file) => {
    setSelectedFile(file);
  };

  const closeFileModal = () => {
    setSelectedFile(null);
  };

  const removeFile = (elementName, e) => {
    e.stopPropagation();
    // Libère la mémoire des URLs créées
    if (files[elementName]?.preview) {
      URL.revokeObjectURL(files[elementName].preview);
    }
    
    const updatedFiles = { ...files };
    delete updatedFiles[elementName];
    setFiles(updatedFiles);
    if (onFilesChange) onFilesChange(updatedFiles);
  };

  // Organiser les éléments en colonnes
  const organizeInColumns = () => {
    const result = [];
    const itemsPerColumn = Math.ceil(elements.length / columns);
    
    for (let i = 0; i < columns; i++) {
      result.push(
        elements.slice(i * itemsPerColumn, (i + 1) * itemsPerColumn)
      );
    }
    
    return result;
  };

  return (
    <div className="container">
      {error && <div className="text-danger small mb-3">{error}</div>}
      
      <div className="row">
        {organizeInColumns().map((columnElements, colIndex) => (
          <div key={colIndex} className={`col-md-${12 / columns}`}>
            {columnElements.map((element) => (
              <div key={element.elementName} className="mb-4">
                <label className="form-label d-block">
                  {element.label}
                </label>
                
                <div 
                  className="file-upload-item"
                  onClick={() => files[element.elementName] 
                    ? openFileModal(files[element.elementName]) 
                    : triggerFileInput(element.elementName)
                  }
                >
                  {files[element.elementName] ? (
                    <>
                      {files[element.elementName].type === 'image' ? (
                        <img 
                          src={files[element.elementName].preview} 
                          alt="Preview" 
                          className="file-preview" 
                        />
                      ) : (
                        <div className="pdf-preview">
                          <FaFilePdf className="pdf-icon" />
                          <span className="pdf-filename">
                            {files[element.elementName].file.name}
                          </span>
                        </div>
                      )}
                      <div className="file-actions">
                        <button 
                          className="btn btn-danger btn-sm-circle"
                          onClick={(e) => removeFile(element.elementName, e)}
                        >
                          <FaTimes />
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="file-upload-placeholder">
                      {element.icon}
                      <span>{element.label}</span>
                    </div>
                  )}
                  
                  <input
                    type="file"
                    ref={(el) => fileInputRefs.current[element.elementName] = el}
                    className="file-upload-input"
                    onChange={(e) => handleFileUpload(element.elementName, e)}
                    accept={acceptTypes}
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      
      {/* Modal pour afficher le fichier en grand */}
      {selectedFile && (
        <div className="modal fade show" style={{ display: 'block' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {selectedFile.type === 'image' ? 'Visualisation' : 'Document PDF'}
                </h5>
                <button type="button" className="close" onClick={closeFileModal}>
                  <span>&times;</span>
                </button>
              </div>
              <div className="modal-body text-center">
                {selectedFile.type === 'image' ? (
                  <img 
                    src={selectedFile.preview} 
                    alt="Aperçu" 
                    className="modal-preview-image"
                  />
                ) : (
                  <div className="pdf-modal-content">
                    <FaFilePdf className="pdf-modal-icon" />
                    <p>{selectedFile.file.name}</p>
                    <a 
                      href={URL.createObjectURL(selectedFile.file)} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      Ouvrir le PDF
                    </a>
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={closeFileModal}
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {selectedFile && <div className="modal-backdrop fade show"></div>}

      <style jsx>{`
        .file-upload-item {
          width: 100%;
          height: 150px;
          border-radius: 8px;
          overflow: hidden;
          position: relative;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 2px dashed #ddd;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #f8f9fa;
        }
        
        .file-upload-item:hover {
          border-color: #007bff;
        }
        
        .file-upload-placeholder {
          display: flex;
          flex-direction: column;
          align-items: center;
          color: #6c757d;
        }
        
        .file-upload-placeholder:hover {
          color: #007bff;
        }
        
        .file-preview {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .pdf-preview {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 10px;
          text-align: center;
          width: 100%;
          height: 100%;
        }
        
        .pdf-icon {
          font-size: 2rem;
          color: #e74c3c;
          margin-bottom: 5px;
        }
        
        .pdf-filename {
          font-size: 0.7rem;
          word-break: break-all;
        }
        
        .file-upload-input {
          display: none;
        }
        
        .add-icon {
          font-size: 24px;
          margin-bottom: 5px;
        }
        
        .modal-preview-image {
          max-width: 100%;
          max-height: 70vh;
        }
        
        .pdf-modal-content {
          padding: 20px;
        }
        
        .pdf-modal-icon {
          font-size: 5rem;
          color: #e74c3c;
          margin-bottom: 20px;
        }
        
        .file-actions {
          position: absolute;
          top: 5px;
          right: 5px;
          opacity: 0;
          transition: opacity 0.3s;
        }
        
        .file-upload-item:hover .file-actions {
          opacity: 1;
        }
        
        .btn-sm-circle {
          width: 24px;
          height: 24px;
          padding: 0;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>
    </div>
  );
};

export default DocumentVehiculeFixed;