import type React from "react";
import { type AutomergeUrl, updateText } from "@automerge/react";
import { useDocument } from "../repo";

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

export const TaskList: React.FC<{
  docUrl: AutomergeUrl;
}> = ({ docUrl }) => {
  const [doc, changeDoc] = useDocument<TaskList>(docUrl, {
    // This hooks the `useDocument` into reacts suspense infrastructure so the whole component
    // only renders once the document is loaded
    suspense: true,
  });

  return (
    <>
      <button
        type="button"
        onClick={() => {
          changeDoc((d) =>
            d.tasks.unshift({
              id: crypto.randomUUID(),
              title: "",
              done: false,
            }),
          );
        }}
      >
        <b>+</b> New task
      </button>

      <div id="task-list">
        {doc.tasks.map(({ id, title, done }, index) => (
          <div className="task" key={id}>
            <input
              type="checkbox"
              checked={done}
              onChange={() =>
                changeDoc((d) => {
                  d.tasks[index].done = !d.tasks[index].done;
                })
              }
            />

            <input
              type="text"
              placeholder="What needs doing?"
              value={title || ""}
              onChange={(e) =>
                changeDoc((d) => {
                  updateText(d, ["tasks", index, "title"], e.target.value);
                })
              }
              style={done ? { textDecoration: "line-through" } : {}}
            />
          </div>
        ))}
      </div>
    </>
  );
};
