import automergeLogo from "/automerge.png";
import "@picocss/pico/css/pico.min.css";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { type AutomergeUrl } from "@automerge/react";
import { TaskList } from "./TaskList";

function App({ docUrl }: { docUrl: AutomergeUrl }) {
  return (
    <>
      <header>
        <h1>
          <img src={automergeLogo} alt="Automerge logo" id="automerge-logo" />
          Automerge Task List
        </h1>
      </header>

      {/* Only the documents are inside these boundaries, so the rest of the
          page still shows while they load or if they fail */}
      <ErrorBoundary
        fallback={
          <div>
            Couldn't load a document.{" "}
            <button onClick={() => window.location.reload()}>Reload</button>
          </div>
        }
      >
        <Suspense fallback={<div>Loading a document...</div>}>
          <main>
            <div className="task-list">
              <TaskList docUrl={docUrl} />
            </div>
          </main>
        </Suspense>
      </ErrorBoundary>

      <footer>
        <p className="footer-copy">
          Powered by Automerge + Vite + React + TypeScript
        </p>
      </footer>
    </>
  );
}

export default App;
