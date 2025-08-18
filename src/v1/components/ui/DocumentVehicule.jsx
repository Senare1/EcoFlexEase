import React, { useRef, useState } from 'react';
import { FaFilePdf, FaImage, FaPlus, FaTimes } from 'react-icons/fa';
import { Modal, Button } from 'react-bootstrap';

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

    if (!acceptedMimeTypes.includes(selectedFile.type)) {
      setError('Seuls les fichiers JPEG, PNG, GIF et PDF sont autorisés');
      return;
    }

    if (selectedFile.size > maxSize) {
      setError('Le fichier dépasse la taille maximale de 5MB');
      return;
    }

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
    e.target.value = '';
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
    if (files[elementName]?.preview) {
      URL.revokeObjectURL(files[elementName].preview);
    }
    
    const updatedFiles = { ...files };
    delete updatedFiles[elementName];
    setFiles(updatedFiles);
    if (onFilesChange) onFilesChange(updatedFiles);
  };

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
    <div className="container-fluid px-0">
      {error && <div className="alert alert-danger mb-3">{error}</div>}
      
      <div className="row g-3">
        {organizeInColumns().map((columnElements, colIndex) => (
          <div key={colIndex} className={`col-md-${12 / columns}`}>
            {columnElements.map((element) => (
              <div key={element.elementName} className="mb-3">
                <label className="form-label fw-semibold">
                  {element.label}
                </label>
                
                <div 
                  className="position-relative border rounded-3 p-2 bg-light"
                  style={{ 
                    height: '150px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    overflow: 'hidden'
                  }}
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
                          className="w-100 h-100 object-fit-cover" 
                        />
                      ) : (
                        <div className="d-flex flex-column align-items-center justify-content-center h-100">
                          <FaFilePdf className="text-danger fs-1 mb-2" />
                          <span className="small text-center text-truncate w-100 px-2">
                            {files[element.elementName].file.name}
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
                          onClick={(e) => removeFile(element.elementName, e)}
                        >
                          <FaTimes size={12} />
                        </Button>
                      </div>
                    </>
                  ) : (
                    <div className="d-flex flex-column align-items-center justify-content-center h-100 text-muted">
                      {element.icon || <FaPlus className="fs-3 mb-2" />}
                      <span className="small text-center">{element.label}</span>
                    </div>
                  )}
                  
                  <input
                    type="file"
                    ref={(el) => fileInputRefs.current[element.elementName] = el}
                    className="d-none"
                    onChange={(e) => handleFileUpload(element.elementName, e)}
                    accept={acceptTypes}
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      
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
              <p className="mb-4">{selectedFile?.file.name}</p>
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

export default DocumentVehiculeFixed;