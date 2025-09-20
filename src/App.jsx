import { useState } from "react"

export default function App(){

  const colors=JSON.parse(localStorage.getItem('color'));
  const [r,setR]=useState(colors && colors.r ? colors.r: 0);
  const [g,setG]=useState(colors && colors.g ? colors.g: 0);
  const [b,setB]=useState(colors && colors.b ? colors.b: 0);


  const save=()=>{
    localStorage.setItem("color",JSON.stringify({r,g,b}))
  }

  return(
    <div>
    <div style={{backgroundColor:'rgb('+r+','+g+','+b+')', width:'200px', height:'200px' }} >

    </div>

    <label>RED</label>
    <input type="range" min={0} max={255} 
    value={r}
    onChange={(event)=>setR(event.target.value)} />
    <br /><br />
    <label>GREEN</label>
    <input type="range" min={0} max={255}
    value={g} 
    onChange={(event)=>setG(event.target.value)} />
    <br /><br />
    <label>BLUE</label>
    <input type="range" min={0} max={255} 
    value={b}
    onChange={(event)=>setB(event.target.value)} />
    <br /><br />

    <button onClick={save}>save color</button>

    </div>
  )
}