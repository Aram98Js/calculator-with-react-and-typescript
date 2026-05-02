import { Fragment, useState } from 'react'

import './App.scss'
import Button from './components/Button'

function App() {
const [inputVal,setInputVal] = useState<string>("")
const [result,setResult] = useState<string>("")

const handleClick  =(value:string)=>{
  setInputVal((prev)=>prev + value)
}
const handleHavasar = ()=>{
  const res = Function(`return ${inputVal}`)()
  setResult(res.toString())
  setInputVal("")
}

const clear = ()=>{
  setInputVal("")
  setResult("")
}
const deleted = ()=>{
  setInputVal((prev)=>prev.slice(0,-1))
}
const buttons: string[] = [
  "7","8","9","/",
  "4","5","6","*",
  "1","2","3","-",
  "0",".", "+","=",
  
]
  return (
    <Fragment>
      <div className="calculator">
        <div className="inputBlock">
          <input type="text" value={inputVal} readOnly/>
          <input type="text" value={result} readOnly/>
          
        </div>

          <div className="buttongroup">
     {buttons.map((btn)=>{
          return(
            <Button key={btn} className='btn' onClick={()=>(btn ==="="?handleHavasar(): handleClick(btn))}>{btn}</Button>
          )
        })}
          </div>
       <div className="buttongroupTwo">
 <Button className='clear' onClick={clear}>C</Button>
        <Button className='delete' onClick={deleted}>delete</Button>
        </div>
        
      </div>
    </Fragment>
  )
}

export default App
