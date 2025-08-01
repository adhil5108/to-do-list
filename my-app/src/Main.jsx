import React from 'react'
import { useState } from 'react'
import './Main.css'
function Main() {

let [text,setText]=useState("")
let [task,setTask]=useState([])

const task1=()=>{
    if(text.trim()===""){return;}
    setTask(t=>[...t,text])
    setText("")
}
 
function input1(e){
setText(e.target.value);
}

function task2(i){
const utask=task.filter((_,i2)=>i2!==i)
setTask(utask);
}
 return (
    <div id='main'>
        <div id='btn'> 
        <input type="text" value={text} placeholder='add a task' onChange={input1} 
        onKeyDown={(e)=>{if(e.key==="Enter"){task1()}}}/>
        <button id='button' onClick={task1}>add task</button>
        </div>

         <div id='task'>
            <ul style={{listStyleType:"none"}}>
                   {task.map((e,i)=>{
               return  <li key={i}>
                            <span className='h'>{e}</span>
                            <button className='dlt' onClick={()=>task2(i)}><i class="fa-solid fa-trash"></i></button>
                       </li>
              })}
            </ul>
            
         </div>
    </div>
  )
}

export default Main