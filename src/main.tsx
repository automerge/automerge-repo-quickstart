import React from "react";
import ReactDOM from "react-dom/client";
import App from "./components/App.tsx";
import "./index.css";

import type { DocHandle } from "@automerge/react";
import { repo, RepoProvider } from "./repo.ts";
import type { RootDocument } from "./rootDoc.ts";

// Add the repo to the global window object so it can be accessed in the browser console
// This is useful for debugging and testing purposes.
declare global {
  interface Window {
    repo: typeof repo;
    // We also add the handle to the global window object for debugging
    handle: DocHandle<RootDocument>;
  }
}
window.repo = repo;

// Create a new root document on every load for now
window.handle = await repo.create<RootDocument>({ taskLists: [] });

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RepoProvider value={repo}>
      <App docUrl={window.handle.url} />
    </RepoProvider>
  </React.StrictMode>,
);
