import React from "react";
import ReactDOM from "react-dom/client";
import App from "./components/App.tsx";
import "./index.css";

import { repo, RepoProvider } from "./repo.ts";
import { getOrCreateRoot } from "./rootDoc.ts";

// Add the repo to the global window object so it can be accessed in the browser console
// This is useful for debugging and testing purposes.
declare global {
  interface Window {
    repo: typeof repo;
  }
}
window.repo = repo;

// Either find or create the root document
const rootDocUrl = await getOrCreateRoot(repo);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RepoProvider value={repo}>
      <App docUrl={rootDocUrl} />
    </RepoProvider>
  </React.StrictMode>,
);
