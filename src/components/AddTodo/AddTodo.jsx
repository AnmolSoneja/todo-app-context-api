import { useState } from "react";
import "./AddTodo.css";

function AddTodo({addTodos}) {

    const [todoText, setTodoText] = useState('');
    return (
        <div className="add-todo">
            <input 
                type="text" 
                placeholder="Add your next todo..."
                onChange={(e)=> setTodoText(e.target.value)}
                value={todoText}
            />
            <button onClick={()=> {
                addTodos(todoText);
                setTodoText("");
            }}>Submit</button>
        </div>
    )
}

export default AddTodo;