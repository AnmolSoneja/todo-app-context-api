import { useContext, useState } from "react";
import "./AddTodo.css";
import TodoContext from "../../context/TodoContext";

function AddTodo() {
    const {todos, dispatch} = useContext(TodoContext);
    const [todoText, setTodoText] = useState('');

    function addTodo(todoText) {
        dispatch({type: 'add_todo', payload: {todoText}});
    }
    return (
        <div className="add-todo">
            <input 
                type="text" 
                placeholder="Add your next todo..."
                onChange={(e)=> setTodoText(e.target.value)}
                value={todoText}
            />
            <button onClick={()=> {
                addTodo(todoText);
                setTodoText("");
            }}>Submit</button>
        </div>
    )
}

export default AddTodo;