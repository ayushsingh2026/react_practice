import {useState} from "react";


export default function counter(){
  let [count,setCount] = useState(0);
  let inc = ()=>{ setCount(count+1);}
  return(
    <div>
      <h3>counter = {count}</h3>
      <button onClick ={inc}>Click</button>
    </div>
  )
}