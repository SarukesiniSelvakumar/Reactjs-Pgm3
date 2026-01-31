import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'
import "./Box.css";


function App() {
    const [color,setColor]=useState("gray")
  return (
    <>
     <h1>Color Picker In React</h1>
       <div style={{
        height:"200px",
        width:"200px",border:" 2px solid black",
        background:color
       }}></div>
       <br />
       <button onClick={()=> setColor("red")}>Red</button>
       <button onClick={()=> setColor("blue")}>Blue</button>

    </>
  )
}
export default App
