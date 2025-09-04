import React, { useState } from 'react'
import GrantingForModal from './GrantingForModal'

const BUTTON_WRAPPER_STYLE = { 
  position: "relative",
  zIndex: 1,
}
const OTHER_CONTENT_STYLE = { 
  position: "relative",
  zIndex: 1,
  backgroundColor: "gray",
  padding: "10px",
}

const TestModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
    <div style={BUTTON_WRAPPER_STYLE}>
      <button className="btn btn-primary" onClick={()=>setIsOpen(true)}>Open Modal</button>
      <GrantingForModal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        A modal
      </GrantingForModal>
    </div>
    <div style={OTHER_CONTENT_STYLE}>
      
      Un contenu qui doit être au-dessus du modal
    </div>
  </>
  )
}

export default TestModal
