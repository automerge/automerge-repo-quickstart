import automergeLogo from "/automerge.png";
import "@picocss/pico/css/pico.min.css";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { isValidAutomergeUrl, type AutomergeUrl } from "@automerge/react";
import { TaskList } from "./TaskList";
import { DocumentList } from "./DocumentList";
import { useHash } from "react-use";
import { SyncControls } from "./SyncControls";

function App({ docUrl }: { docUrl: AutomergeUrl }) {
  const [hash, setHash] = useHash();
  const cleanHash = hash.slice(1); // Remove the leading '#'
  const selectedDocUrl = isValidAutomergeUrl(cleanHash) ? cleanHash : null;

  return (
    <>
      <header>
        <h1>
          <img src={automergeLogo} alt="Automerge logo" id="automerge-logo" />
          Automerge Task List
        </h1>
      </header>

      {/* Only the documents are inside the error boundary, so the account
          buttons in the footer still work if a document fails to load */}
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
            <DocumentList
              docUrl={docUrl}
              onSelectDocument={(url) => setHash(url ?? "")}
              selectedDocument={selectedDocUrl}
            />
            <div className="task-list">
              {selectedDocUrl ? <TaskList docUrl={selectedDocUrl} /> : null}
            </div>
          </main>
        </Suspense>
      </ErrorBoundary>

      <footer>
        <SyncControls docUrl={docUrl} />
        <p className="footer-copy">
          Powered by Automerge + Vite + React + TypeScript
        </p>
      </footer>
    </>
  );
}

export default App;
