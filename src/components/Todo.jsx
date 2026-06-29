import { useSelector, useDispatch } from "react-redux";
import { deleteTodo, markAsDone } from "../features/todo/todoSlice";
import AddForm from "./AddForm";

export default function Todo() {
    const todos = useSelector((state) => state.todos.todos);
    const dispatch = useDispatch();

    return (
        <>
            <AddForm />
            <h2>Todo List</h2>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id} style={{ textDecoration: todo.isDone ? "line-through" : "none" }}>
                        {todo.task}
                        <button onClick={() => dispatch(markAsDone(todo.id))}>Mark as Done</button>
                        <button onClick={() => dispatch(deleteTodo(todo.id))}>Delete</button>
                    </li>
                ))}
            </ul>
        </>
    );
}
