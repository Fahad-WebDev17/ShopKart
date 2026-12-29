import React from 'react'

function Multiply( { a, b, name } ) {

    // let a = props.a;

    // let b = props.b;

    // let name = props.name;

    // let { a, b, name } = props;

    let mult = a*b; 

  return (

    <div>

        <h1> The Multiplication Of { a } And { b } is { mult } </h1>

        <h2> Hello { name } !!!</h2>    
      
    </div>

  )
}

export default Multiply  
