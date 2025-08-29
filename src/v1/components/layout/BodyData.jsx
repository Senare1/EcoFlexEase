import React from 'react'
import { Pagination } from 'react-bootstrap'
import DataTableBody from './DataTableBody'

const BodyData = ({
    loading=false,
    error=null,
    columns=[],
    currentItems=[],
    elementKeys=[],
    actionOptions=[],
    customActionButtons=[],
    handleActionSelect=() => {},
    handleOnItemsPerPage= () => {},
    pagination={},
    setPagination=()=>{}
}) => {
  return (
    <>
    {loading && <LoadingSpinner fullPage={false} />}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && (
          <>
            <DataTableBody
              columns={columns}
              rows={currentItems}
              elementKeys={elementKeys}
              actionOptions={actionOptions}
              customActionButtons={customActionButtons}
              onActionSelect={handleActionSelect}
            />

            {currentItems.length > 0 && (
              <Pagination
                totalItems={pagination.totalItems}
                itemsPerPage={pagination.itemsPerPage}
                currentPage={pagination.currentPage}
                onPageChange={(newPage) => setPagination({ currentPage: newPage })}
                onItemsPerPageChange={handleOnItemsPerPage}
              />
            )}
          </>
        )}
    </>
  )
}

export default BodyData