import React from 'react'
import { Link } from 'react-router-dom';

const SearchAdd = ({route}) => {
  return <div className="card-header">
            <h3 className="card-title">Tous les Materiels enregistres</h3>
            <div className="card-tools">
                <div className="row float-right mr-2">
                    <div className="input-group input-group-sm" style={{width: 20}}>
                        <input type="text" name="table_search" className="form-control" placeholder="Search" />
                        <div className="input-group-append">
                            <button type="submit" className="btn btn-default">
                                <i className="fas fa-search" />
                            </button>
                        </div>
                    </div>
                    <div className="input-group input-group-sm" style={{width: 50}}>
                        <Link to={`/grant/${route}`} className="btn btn-primary" style={{borderRadius:"50%"}}>
                            <i className="fas fa-plus" />
                        </Link>
                    </div>
                </div>
        </div>
    </div>
}

export default SearchAdd;
