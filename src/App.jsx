import { useState } from "react";
import "./App.css";

function App() {
  const [color, setColor] = useState("olive");

  return (
   
    
     <div className="full-bg"  style={{backgroundColor: color}}>
         <div className="bar-positionig">
           <div className="bar-container">
            <button onClick={() => {setColor("#FF0000")}} className="btn" style={{backgroundColor: "#FF0000"}}>Red</button>
            <button onClick={() => {setColor("#FFC0CB")}} className="btn" style={{backgroundColor:"#FFC0CB" }}>Pink</button>
            <button onClick={() => {setColor("#FFFF00")}} className="btn" style={{backgroundColor:"#FFFF00" }}>Yellow</button>
            <button onClick={() => {setColor("#0000FF")}} className="btn" style={{backgroundColor:"#0000FF" }}>Blue</button>
            <button onClick={() => {setColor("#008000")}} className="btn" style={{backgroundColor:"#008000" }}>Green</button>
            <button onClick={() => {setColor("#FFA500")}} className="btn" style={{backgroundColor:"#FFA500" }}>Orange</button>
            <button onClick={() => {setColor("#A52A2A")}} className="btn" style={{backgroundColor: "#A52A2A"}}>Brown</button>
            <button onClick={() => {setColor("#808080")}} className="btn" style={{backgroundColor: "#808080"}}>Gray</button>
            <button onClick={() => {setColor("#800080")}} className="btn" style={{backgroundColor: "#800080"}}>Purple</button>
            <button onClick={() => {setColor("#E6E6FA")}} className="btn" style={{backgroundColor: "#E6E6FA"}}>Lavender</button>
           </div>
         </div>
     </div>
    
  )
}

export default App
