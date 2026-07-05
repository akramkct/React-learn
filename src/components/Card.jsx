import React from 'react'

function Card(props){

    console.log(props);
  return(
    <div className='card'>
      <h1>Hey {props.user}</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio autem, dolorem expedita quos reiciendis ad nihil voluptate fugit harum possimus officiis modi corrupti beatae accusamus enim, pariatur iure impedit maiores.</p>
      <button>Click Here</button>
    </div>
  )
}

export default Card;