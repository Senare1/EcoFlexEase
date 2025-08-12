import React from 'react'

const Wrapper = ({children}) => {
  return (
      <div className="container-fluid">
        <div className="row">
          <div className="card mt-3">
            {children}
        </div>
      </div>
    </div>
  )
}

export default Wrapper