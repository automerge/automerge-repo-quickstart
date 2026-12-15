import React from "react";
import ReactDOM from "react-dom/client";
import App from "./components/App.tsx";
import "./index.css";

import { initTaskList, type TaskList } from "./components/TaskList.tsx";
import { type DocHandle, isValidAutomergeUrl } from "@automerge/react";
import { repo, RepoProvider } from "./repo.ts";

// Add the repo to the global window object so it can be accessed in the browser console
// This is useful for debugging and testing purposes.
declare global {
  interface Window {
    repo: typeof repo;
    // We also add the handle to the global window object for debugging
    handle: DocHandle<TaskList>;
  }
}
window.repo = repo;

// Check the URL for a document to load
const locationHash = document.location.hash.substring(1);
// Depending if we have an AutomergeUrl, either find or create the document
if (isValidAutomergeUrl(locationHash)) {
  window.handle = await repo.find(locationHash);
} else {
  window.handle = await repo.create<TaskList>(initTaskList());
  // Set the location hash to the new document we just made.
  document.location.hash = window.handle.url;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RepoProvider value={repo}>
      <App docUrl={window.handle.url} />
    </RepoProvider>
  </React.StrictMode>,
);
