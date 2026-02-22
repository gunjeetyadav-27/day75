import React from 'react'

const Card = (value) => {
  return (
    <div>
      <div className='card'>

            <div className="image">
              <img src={value.url} alt="" />
            </div>
            <div className="details">
              <h1>{value.name}</h1>
              <h2>{value.role}</h2>
              <h3>{value.description}</h3>
            </div>

            <button onClick={()=>{value.deleteHandler(value.index)}}>Remove</button>


          </div>
      
    </div>
  )
}

export default Card
