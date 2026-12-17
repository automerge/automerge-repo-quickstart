import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import { ErrorBoundary } from "react-error-boundary";
import App from "./components/App.tsx";
import "./index.css";

import type { DocHandle } from "@automerge/react";
import { repo, RepoProvider } from "./repo.ts";
import { getOrCreateRoot, type RootDocument } from "./rootDoc.ts";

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

const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(<div>Loading your account...</div>);

// Either find or create the root document
try {
  window.handle = await getOrCreateRoot(repo);
} catch (error) {
  root.render(<div>Couldn't load your account: {String(error)}</div>);
  throw error;
}

root.render(
  <React.StrictMode>
    <RepoProvider value={repo}>
      <ErrorBoundary fallback={<div>Something went wrong</div>}>
        <Suspense fallback={<div>Loading a document...</div>}>
          <App docUrl={window.handle.url} />
        </Suspense>
      </ErrorBoundary>
    </RepoProvider>
  </React.StrictMode>,
);
