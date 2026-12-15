import React from "react";
import ReactDOM from "react-dom/client";
import App from "./components/App.tsx";
import "./index.css";

import { initTaskList } from "./components/TaskList.tsx";
import { repo } from "./repo.ts";

// Add the repo to the global window object so it can be accessed in the browser console
// This is useful for debugging and testing purposes.
declare global {
  interface Window {
    repo: typeof repo;
  }
}
window.repo = repo;

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App taskList={initTaskList()} />
  </React.StrictMode>,
);
