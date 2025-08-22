import { useState } from "react";
import {v4 as uuidv4} from 'uuid';

export default function Todo(){
    let [todos,setTodos] = useState([{task : "sample task", id : uuidv4()}]);
    let [newTodo,setNewTodo] = useState("");
    let addTask = ()=>{
        setTodos([...todos,{task:newTodo,id:uuidv4()}])
        setNewTodo(" ");
    }
    let updateVal = (event)=>{
        setNewTodo(event.target.value);
        
    }
    let deleteTask = (id)=>{
        setTodos(todos.filter((todo)=>todo.id !==id));

    }
    let upperCase =(id)=>{

       let onchange =  todos.map((todo)=>{
             if(todo.id == id)
        {
            return{
                ...todo,
                task: todo.task.toUpperCase(),
            };
        }
        else{
            return todo;
        }
        });

        setTodos(onchange);
        
        
    }

    let upperAll = ()=>{
        let newArr = todos.map((todo)=>{
            return{
                ...todo,
                task: todo.task.toUpperCase(), 
            }
        });
        setTodos(newArr);
    }; 


    return(
        <>
        <div>
            <input placeholder="Add" value={newTodo} onChange={updateVal}></input>
             <br></br>
            <br></br>
            <button onClick={addTask} >Add</button>
        </div>
        <br></br>
        <hr></hr>
        <h2>Todo Task</h2>
        <ul>  
            {
                todos.map((todo)=>(
                    <li key={todo.id}>{todo.task}
                     <button onClick={()=>deleteTask(todo.id)}>Delete</button>
                     <button onClick={()=>upperCase(todo.id)}>Upperone</button></li>
                ) )
            }
        </ul>
        <br></br>
        <button onClick={upperAll}>UppercaseAll</button>
        </>
    )
}