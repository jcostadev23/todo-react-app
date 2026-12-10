import React, { useState } from "react";
import {
  ButtonDone,
  ButtonPriority,
  ButtonDelete,
  ButtonEdit,
  ShowTodosDone,
} from "./Button";
import {
  handleTodo,
  deleteTodo,
  handlePriority,
  updateTodoTask,
} from "../helpers/editTodos";
import "./todos.css";
import { format } from "date-fns";

function TodoItem({ todo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [taskDraft, setTaskDraft] = useState(todo.task);

  const startEditing = () => {
    setTaskDraft(todo.task);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setTaskDraft(todo.task);
    setIsEditing(false);
  };

  const saveTask = async (event) => {
    event.preventDefault();
    const task = taskDraft.trim();
    if (!task) return;

    if (task !== todo.task) {
      await updateTodoTask(todo, task);
    }
    setIsEditing(false);
  };

  return (
    <div className={todo.done ? "todo todo-done" : "todo todo-notDone"}>
      <ButtonDone color="#39ff14" onClick={() => handleTodo(todo)} />
      {!todo.done && (
        <ButtonPriority
          color={todo.priority ? "#39ff14" : "#f1e9d2"}
          onClick={() => handlePriority(todo)}
        />
      )}
      {todo.done && (
        <ButtonDelete color="#f1e9d2" onClick={() => deleteTodo(todo.id)} />
      )}
      {isEditing ? (
        <form className="todo-edit-form" onSubmit={saveTask}>
          <input
            autoFocus
            aria-label="Todo task"
            className="todo-edit-input"
            value={taskDraft}
            onChange={(event) => setTaskDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") cancelEditing();
            }}
          />
          <button type="submit" className="todo-edit-action">
            Save
          </button>
          <button
            type="button"
            className="todo-edit-action"
            onClick={cancelEditing}
          >
            Cancel
          </button>
        </form>
      ) : (
        <>
          <div className="todo-content">
            {todo.task}{" "}
            {todo.date && (
              <span className="display-date">
                {format(new Date(todo.date), "dd MMM")}
              </span>
            )}
          </div>
          <ButtonEdit label={`Edit ${todo.task}`} onClick={startEditing} />
        </>
      )}
    </div>
  );
}

export function Todos({ listTodos }) {
  const list = [...listTodos];

  return (
    <div>
      {list.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}

export function TodosDone(props) {
  const { showTodosDone, onClick, filterDoneTodos } = props;
  return (
    <div className="listTodosDone" onClick={onClick}>
      Completed ({filterDoneTodos.length})
      {filterDoneTodos.length !== 0 ? (
        <ShowTodosDone showTodosDone={showTodosDone} onClick={onClick} />
      ) : (
        ""
      )}
    </div>
  );
}
