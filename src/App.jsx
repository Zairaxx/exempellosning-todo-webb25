import { useState } from 'react'
import Todo from './component/Todo';
import NewTodo from './component/NewTodo';
import './App.css'

function App() {
  const [todos,setTodos] = useState([
    {
      title:"Todo #1",
      description:"lorem ipsum",
      completed:true
    },
    {
      title:"Todo #2",
      description:"lorem ipsum",
      completed:true
    },
    {
      title:"Todo #3",
      description:"lorem ipsum",
      completed:false
    },
    {
      title:"Todo #4",
      description:"lorem ipsum",
      completed:false
    },
    {
      title:"Todo #5",
      description:"lorem ipsum",
      completed:false
    },

  ])

  const addTodo = (title,desc) => {
      
    let newTodo = {
        title: title,
        description: desc,
        completed:false
      }
      // todos.push(newTodo) //Får vi inte göra med state! MUTERAR
      setTodos([...todos, newTodo])
    }

  const deleteTodo = (index) => {
    setTodos(todos.filter((todo,i) =>  i !== index ));
  }

  return (
    <>
     <h1>Todo-list - WEBB25</h1>
     <NewTodo addTodo={addTodo}/>
     <ul>
        {todos.map((todo,index) => <Todo todo={todo} index={index} deleteTodo={deleteTodo}/>)}
     </ul>
    </>
  )
}

export default App
