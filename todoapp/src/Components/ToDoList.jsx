import * as React from "react";
import "./ToDoList.css";
import { TaskItem } from "./TaskItem";
export const ToDoList = () => {
  const [currentTask, setCurrentTask] = React.useState({
    task: "",
    completed: false,
  });

  const [taskList, setTaskList] = React.useState([]);

  const handleCurrentTask = (e) => {
    setCurrentTask((prev) => {
      return {
        ...prev,
        task: e.target.value,
      };
    });
  };

  const addTaskToList = () => {
    setTaskList((prev) => {
      return [...prev, currentTask];
    });
    setCurrentTask({
      task: "",
      completed: false,
    });
  };

  const deleteTask = (task) => {
    const filteredTask = taskList.filter((currentTaskItem) => {
      return currentTaskItem.task !== task;
    });
    setTaskList(filteredTask);
  };

  const markAsComplete = (task) => {
    setTaskList((prev) =>
      prev.map((taskItem) =>
        taskItem.task === task ? { ...taskItem, completed: true } : taskItem
      )
    );
  };

  const editTask = (taskItem) => {
    setCurrentTask(taskItem);
    deleteTask(taskItem.task);
  };

  return (
    <div className="toDoListContainer">
      <div className="toDoListInputContainer">
        <input
          placeholder="Write your next task"
          className="toDoListInputContainer-input"
          onChange={handleCurrentTask}
          value={currentTask.task}
        ></input>
        <button onClick={addTaskToList}>➕ </button>
      </div>
      <div className="task-list-container">
        {taskList.map((taskItem) => {
          return (
            <TaskItem
              taskItem={taskItem}
              key={taskItem.task}
              deleteTask={deleteTask}
              completeTask={markAsComplete}
              editTask={editTask}
            ></TaskItem>
          );
        })}
      </div>
    </div>
  );
};
