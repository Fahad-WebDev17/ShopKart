import React, { useEffect, useState } from 'react'

function Count() { 

    const [ count , setCount ] = useState( 0 );

    useEffect( () => {

        console.log( ' Side Effect Code ' ); 
        
    }, []);

  return (

    <div>

        <h1> Count : { count } </h1>

        <button onClick = { ( ) => setCount ( count + 1 ) } > Increment </button>
      
    </div> 

  )

}

export default Count 
