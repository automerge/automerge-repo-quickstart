import { useState } from "react";

export interface Task {
  id: string;
  title: string;
  done: boolean;
}

export interface TaskList {
  title: string;
  tasks: Task[];
}

// A helper function to consistently initialize a task list.
export function initTaskList(): TaskList {
  return {
    title: `TODO: ${new Date().toLocaleString()}`,
    tasks: [{ id: crypto.randomUUID(), done: false, title: "" }],
  };
}

export function TaskList({ taskList }: { taskList: TaskList }) {
  const [tasks, setTasks] = useState(taskList.tasks);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setTasks([
            ...tasks,
            {
              id: crypto.randomUUID(),
              title: "",
              done: false,
            },
          ]);
        }}
      >
        <b>+</b> New task
      </button>

      <div id="task-list">
        {tasks.map(({ id, title, done }) => (
          <div className="task" key={id}>
            <input
              type="checkbox"
              checked={done}
              onChange={() =>
                setTasks(
                  tasks.map((task) =>
                    task.id === id ? { ...task, done: !task.done } : task,
                  ),
                )
              }
            />

            <input
              type="text"
              placeholder="What needs doing?"
              value={title}
              onChange={(e) =>
                setTasks(
                  tasks.map((task) =>
                    task.id === id ? { ...task, title: e.target.value } : task,
                  ),
                )
              }
              style={done ? { textDecoration: "line-through" } : {}}
            />
          </div>
        ))}
      </div>
    </>
  );
}
