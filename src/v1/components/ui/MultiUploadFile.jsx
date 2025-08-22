import React, { useRef, useState } from 'react';
import { FaFilePdf, FaImage, FaTimes, FaPlus } from 'react-icons/fa';

const MultipleUploadFile = ({ label, onFilesChange, acceptTypes = '.jpg,.jpeg,.png,.gif,.pdf' }) => {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const acceptedMimeTypes = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'application/pdf',
  ];

  const maxSize = 5 * 1024 * 1024; // 5MB

  const handleFileUpload = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setError('');
    
    // Validation des fichiers
    const invalidFiles = selectedFiles.filter(file => 
      !acceptedMimeTypes.includes(file.type) || file.size > maxSize
    );

    if (invalidFiles.length > 0) {
      setError(
        invalidFiles.some(f => f.size > maxSize) 
          ? 'Certains fichiers dépassent la taille maximale de 5MB'
          : 'Seuls les fichiers JPEG, PNG, GIF et PDF sont autorisés'
      );
      return;
    }

    // Création des objets fichier avec prévisualisation
    const filesWithPreview = selectedFiles.map(file => ({
      id: Date.now() + Math.random(),
      file,
      preview: file.type.includes('image') ? URL.createObjectURL(file) : null,
      type: file.type.includes('image') ? 'image' : 'pdf'
    }));

    const updatedFiles = [...files, ...filesWithPreview];
    setFiles(updatedFiles);
    if (onFilesChange) onFilesChange(updatedFiles);
    e.target.value = ''; // Réinitialise l'input
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const openFileModal = (file) => {
    setSelectedFile(file);
  };

  const closeFileModal = () => {
    setSelectedFile(null);
  };

  const removeFile = (id, e) => {
    e.stopPropagation();
    // Libère la mémoire des URLs créées
    const fileToRemove = files.find(f => f.id === id);
    if (fileToRemove?.preview) URL.revokeObjectURL(fileToRemove.preview);
    
    const updatedFiles = files.filter(file => file.id !== id);
    setFiles(updatedFiles);
    if (onFilesChange) onFilesChange(updatedFiles);
  };

  return (
    <div className="container">
      <label className="form-label">{label ?? "Upload de fichiers"}</label>
      <div className="file-upload-container">
        {files.map(file => (
          <div 
            key={file.id} 
            className="file-upload-item"
            onClick={() => openFileModal(file)}
          >
            {file.type === 'image' ? (
              <img src={file.preview} alt="Preview" className="file-preview" />
            ) : (
              <div className="pdf-preview">
                <FaFilePdf className="pdf-icon" />
                <span className="pdf-filename">{file.file.name}</span>
              </div>
            )}
            <div className="file-actions">
              <button 
                className="btn btn-danger btn-sm-circle"
                onClick={(e) => removeFile(file.id, e)}
              >
                <FaTimes />
              </button>
            </div>
          </div>
        ))}
        
        <div 
          title='Types autorisés : JPG, PNG, GIF, PDF (max 5MB)'
          className="file-upload-item add-file"
          onClick={triggerFileInput}
        >
          <FaPlus className="add-icon" />
          <span>Ajouter</span>
        </div>
        
        <input
          type="file"
          ref={fileInputRef}
          className="file-upload-input"
          onChange={handleFileUpload}
          accept={acceptTypes}
          multiple
        />
      </div>
      
      {error && <div className="text-danger small mt-2">{error}</div>}
      

      {/* Modal pour afficher le fichier en grand */}
      {selectedFile && (
        <div className="modal fade show" style={{ display: 'block' }}>
          <div className="modal-dialog modal-xl">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title fs-5 fw-bold text-white">
                  {selectedFile.type === 'image' ? 'Visualisation' : 'Document PDF'}
                </h5>
                <button type="button" className="btn-close btn-close-white" onClick={closeFileModal}>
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
                  className="btn btn-outline-secondary" 
                  onClick={closeFileModal}
                >
                  <i className="bi bi-x-lg me-2"></i>
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {selectedFile && (
        <div className="modal-backdrop fade show"></div>
      )}

      <style jsx>{`
        .file-upload-container {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
        }
        
        .file-upload-item {
          width: 120px;
          height: 120px;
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
        
        .file-upload-item.add-file {
          flex-direction: column;
          color: #6c757d;
        }
        
        .file-upload-item.add-file:hover {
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

export default MultipleUploadFile;