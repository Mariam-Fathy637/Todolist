import { use, useState } from "react"
import Task from "./Task"
import './todolist.css'
const TodoList = () => {
    const [tasks,setTasks]=useState([
        {id:1 , title: "task1", description: "Make this task", completed: false},
        {id:2 , title: "task2", description: "Make this task", completed: false}
    ])
    const addTask =()=>{
        let newTask = {id:1 , title: title , description: description , completed: false}
        setTasks([...tasks , newTask])
    }

    const [title, setTitle]=useState("")
    const addTitle = (e)=>{
        setTitle(e.target.value)
    }
    const [description ,setDescripe]= useState("")
    const addDescripe = (e)=>{
        setDescripe(e.target.value)
    }
    return(
        <>
        
        <div className="todo-container">
            <div className="input-group">
                <input type="text" value={title} onChange={addTitle} className="input" placeholder="add task"/><br/>
                <input type="text" value={description} onChange={addDescripe} className="input" placeholder="add description"/>
            </div>
                <button className="" onClick={addTask}>Add Task</button>
        <ul>

        {tasks.map(task => <Task title={task.title} description={task.description} completed={task.completed}/>)}
        </ul>
        </div>
        </>
    )
}
export default TodoList
