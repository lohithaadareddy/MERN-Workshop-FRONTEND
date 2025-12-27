import { useState } from "react"

function App() {
  const [count, setCount]=useState(0)

  return (
   <> 
   <h1> Hello World</h1>
   <div> 
    <p className="font-large text-6xl">{count}</p>
    <button
    onClick={() =>{setCount(count-1)}}
    
    className ="px-2 py-1 bg-gray-400 rounded-lg" >Decrement count 
    </button>
    <button
    onClick={() =>{setCount(count+1)}}
    
    className ="px-2 py-1 bg-gray-400 rounded-lg" >Increment count 
    </button>

  
   </div>
   </>
  )
}

export default App
