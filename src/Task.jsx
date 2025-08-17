import './todolist.css'

const Task = (props)=>{
    const {title , description,completed} =props
    return(
        <main>
            <li >
                <dev>
                    <h3>{title}</h3>
                    <p>{description}</p>
                </dev>
                {completed ? <button>Done</button> : <button>In Progress</button> }
            </li>
        </main>
    )
}
export default Task