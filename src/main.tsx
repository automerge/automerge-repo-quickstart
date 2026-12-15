import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import { ErrorBoundary } from "react-error-boundary";
import App from "./components/App.tsx";
import "./index.css";

import { DocHandle } from "@automerge/react";
import { repo, RepoProvider } from "./repo.ts";
import { clearRootDocUrl, getOrCreateRoot, RootDocument } from "./rootDoc.ts";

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

try {
  // Either find or create the root document
  window.handle = await getOrCreateRoot(repo);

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
} catch (e) {
  // Keep the saved account token; the user chooses whether to replace it
  console.error(e);
  root.render(
    <main>
      <p>Couldn't load your account. Check your connection and reload.</p>
      <button
        onClick={() => {
          clearRootDocUrl();
          location.reload();
        }}
      >
        Start a new account
      </button>
    </main>,
  );
}
