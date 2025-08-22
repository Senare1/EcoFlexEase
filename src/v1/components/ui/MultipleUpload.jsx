import React, { useRef, useState } from 'react';
import { FaFilePdf, FaImage, FaPlus, FaTimes } from 'react-icons/fa';
import { Modal, Button } from 'react-bootstrap';

const MultipleUploadLimited = ({ 
  maxFiles = 5, 
  onFilesChange,
  acceptTypes = '.jpg,.jpeg,.png,.gif,.pdf',
  columns = 2
}) => {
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
    
    if (files.length + selectedFiles.length > maxFiles) {
      setError(`Vous ne pouvez pas ajouter plus de ${maxFiles} fichiers`);
      return;
    }

    const validFiles = [];
    const errors = [];

    selectedFiles.forEach(file => {
      if (!acceptedMimeTypes.includes(file.type)) {
        errors.push(`${file.name}: Type de fichier non supporté`);
        return;
      }

      if (file.size > maxSize) {
        errors.push(`${file.name}: Le fichier dépasse la taille maximale de 5MB`);
        return;
      }

      const fileWithPreview = {
        id: Date.now() + Math.random(),
        file: file,
        preview: file.type.includes('image') 
          ? URL.createObjectURL(file) 
          : null,
        type: file.type.includes('image') ? 'image' : 'pdf',
        name: file.name
      };

      validFiles.push(fileWithPreview);
    });

    if (errors.length > 0) {
      setError(errors.join(', '));
    }

    if (validFiles.length > 0) {
      const updatedFiles = [...files, ...validFiles];
      setFiles(updatedFiles);
      if (onFilesChange) onFilesChange(updatedFiles);
    }
    
    e.target.value = '';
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

  const removeFile = (fileId, e) => {
    e.stopPropagation();
    
    const fileToRemove = files.find(f => f.id === fileId);
    if (fileToRemove?.preview) {
      URL.revokeObjectURL(fileToRemove.preview);
    }
    
    const updatedFiles = files.filter(f => f.id !== fileId);
    setFiles(updatedFiles);
    if (onFilesChange) onFilesChange(updatedFiles);
  };

  const organizeInColumns = () => {
    const result = [];
    const itemsPerColumn = Math.ceil(files.length / columns);
    
    for (let i = 0; i < columns; i++) {
      result.push(
        files.slice(i * itemsPerColumn, (i + 1) * itemsPerColumn)
      );
    }
    
    return result;
  };

  return (
    <div className="container-fluid px-0">
      {error && <div className="alert alert-danger mb-3">{error}</div>}
      
      <div className="row g-3">
        {organizeInColumns().map((columnFiles, colIndex) => (
          <div key={colIndex} className={`col-md-${12 / columns}`}>
            {columnFiles.map((file) => (
              <div key={file.id} className="mb-3">
                <div 
                  className="position-relative border rounded-3 p-2 bg-light"
                  style={{ 
                    height: '150px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    overflow: 'hidden'
                  }}
                  onClick={() => openFileModal(file)}
                >
                  {file.type === 'image' ? (
                    <img 
                      src={file.preview} 
                      alt="Preview" 
                      className="w-100 h-100 object-fit-cover" 
                    />
                  ) : (
                    <div className="d-flex flex-column align-items-center justify-content-center h-100">
                      <FaFilePdf className="text-danger fs-1 mb-2" />
                      <span className="small text-center text-truncate w-100 px-2">
                        {file.name}
                      </span>
                    </div>
                  )}
                  <div 
                    className="position-absolute top-0 end-0 p-1"
                    style={{ opacity: 0, transition: 'opacity 0.3s' }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = 0}
                  >
                    <Button 
                      variant="danger" 
                      size="sm" 
                      className="rounded-circle p-0 d-flex align-items-center justify-content-center"
                      style={{ width: '24px', height: '24px' }}
                      onClick={(e) => removeFile(file.id, e)}
                    >
                      <FaTimes size={12} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
        
        {/* Bouton d'ajout si on n'a pas atteint la limite */}
        {files.length < maxFiles && (
          <div className={`col-md-${12 / columns}`}>
            <div 
              className="border rounded-3 p-2 bg-light d-flex align-items-center justify-content-center"
              style={{ 
                height: '150px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onClick={triggerFileInput}
            >
              <div className="d-flex flex-column align-items-center justify-content-center text-muted">
                <FaPlus className="fs-3 mb-2" />
                <span className="small text-center">Ajouter un fichier</span>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <input
        type="file"
        ref={fileInputRef}
        className="d-none"
        onChange={handleFileUpload}
        accept={acceptTypes}
        multiple
      />
      
      {/* Modal Bootstrap pour afficher le fichier */}
      <Modal show={!!selectedFile} onHide={closeFileModal} size="lg" centered>
        <Modal.Header closeButton className='bg-primary text-white btn-close-white'>
          <Modal.Title className='fs-5 fw-bold'>
            {selectedFile?.type === 'image' ? 'Visualisation' : 'Document PDF'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          {selectedFile?.type === 'image' ? (
            <img 
              src={selectedFile.preview} 
              alt="Aperçu" 
              className="img-fluid"
              style={{ maxHeight: '70vh' }}
            />
          ) : (
            <div className="py-4">
              <FaFilePdf className="text-danger mb-3" size={80} />
              <p className="mb-4">{selectedFile?.name}</p>
              <Button 
                variant="primary" 
                href={selectedFile ? URL.createObjectURL(selectedFile.file) : '#'} 
                target="_blank" 
                rel="noopener noreferrer"
              >
                Ouvrir le PDF
              </Button>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button className='btn-outline-secondary' variant="white" onClick={closeFileModal}>
            <i className="bi bi-x-lg me-2"></i>
            Fermer
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default MultipleUploadLimited;