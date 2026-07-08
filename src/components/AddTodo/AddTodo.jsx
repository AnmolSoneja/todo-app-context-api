import { useContext, useState } from "react";
import "./AddTodo.css";
import TodoContext from "../../context/TodoContext";

function AddTodo() {
    const {todos, setTodos} = useContext(TodoContext);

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
                const nextId = todos.length +1;
                setTodos([...todos, {id: nextId, text:todoText, isFinished:false}])
                setTodoText("");
            }}>Submit</button>
        </div>
    )
}

export default AddTodo;