import React from 'react'
import data from '../data.js'
function users() {
  return (
    
    
    <div>{data,map(val=>{
        return(
            <div key={val.id}>
                <h1>{val.name}</h1>
                <p>{val.description}</p>
                <p>{val.email}</p>
                <img src={val.avatar} alt={val.name} />
            </div>
        )
    })}</div>
  )
}

export default users