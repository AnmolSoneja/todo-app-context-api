import { useState } from "react";
import "./Todo.css";

function Todo({ finishTodo, editTodo, deleteTodo, text, isFinished }) {

    const [isEditing, setIsEditing] = useState(false);
    const [todoText, setTodoText] = useState(text);

    return (
        <div className="todo">
            <input type="checkbox" checked={isFinished} onChange={()=> finishTodo(!isFinished)}/>
            {isEditing? <input value={todoText} onChange={(e) => setTodoText(e.target.value)}/> : <span className={isFinished ? "finished" : ""}>{todoText}</span>}
            <button onClick={()=> {
                setIsEditing(!isEditing);
                editTodo(todoText);
            }}>{ isEditing? 'Save' : 'Edit' }</button>
            <button onClick={deleteTodo}>Delete</button>
        </div>
    );

}
export default Todo;