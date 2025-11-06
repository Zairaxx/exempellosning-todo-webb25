const Todo = ({todo, deleteTodo, index}) => {
    return(
        <li style={{border:"2px solid white"}}>
            <strong className={todo.completed ? "completed" : undefined}>{todo.title} Index: {index}</strong>
            {!todo.completed && <p>{todo.description}</p>}
            <button onClick={() => { deleteTodo(index)}}>Delete</button>
        </li>
    )
}

export default Todo