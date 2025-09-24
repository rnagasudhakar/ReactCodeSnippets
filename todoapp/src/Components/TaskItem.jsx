import * as React from "react";
import "./ToDoList.css";
export const TaskItem = ({ taskItem, deleteTask, completeTask, editTask }) => {
  const { task, completed } = taskItem;

  const handleDelete = (e) => {
    deleteTask(task);
  };

  const handleEdit = (e) => {
    editTask(taskItem);
  };

  return (
    <div className="TaskItemContainer">
      <div className="TaskItemContainerLeft">
        <div
          className="circle"
          style={{ background: completed ? "green" : "white" }}
          onClick={() => {
            completeTask(task);
          }}
        ></div>
        <div
          className="TaskText"
          style={{ textDecoration: completed ? "line-through" : "none" }}
        >
          {task}
        </div>
      </div>
      <div className="TaskItemContainerRight">
        <div className="rightIcons" onClick={handleEdit}>
          ✏️{" "}
        </div>
        <div className="rightIcons" onClick={handleDelete}>
          🗑️
        </div>
      </div>
    </div>
  );
};
