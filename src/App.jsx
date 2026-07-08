import { useReducer, useState } from 'react'
import './App.css'
import TodoList from './components/ToDoList/TodoList'
import AddTodo from './components/AddTodo/AddTodo'
import TodoContext from './context/TodoContext'

function App() {

  const [todos, setTodos] = useState([]);

  return (
    <>
      <TodoContext.Provider value={{todos, setTodos}}>
        <AddTodo/>
        <TodoList/>
      </TodoContext.Provider>
    </>
    
  )
}

export default App
