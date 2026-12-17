import type { AutomergeUrl, DocHandle, Repo } from "@automerge/react";

const ROOT_DOC_URL_KEY = "root-doc-url";

export type RootDocument = {
  taskLists: AutomergeUrl[];
};

export const setRootDocUrl = (url: AutomergeUrl): void => {
  localStorage.setItem(ROOT_DOC_URL_KEY, url);
};

// Wait for a document to load. Unlike `repo.find`, this keeps waiting if the
// document isn't available yet, e.g. because it hasn't reached the server.
const waitForDocument = <T>(repo: Repo, url: AutomergeUrl) =>
  new Promise<DocHandle<T>>((resolve, reject) => {
    let settled = false;
    let unsubscribe: (() => void) | undefined = undefined;
    unsubscribe = repo.query<T>(url).subscribe((state) => {
      if (settled) return;
      if (state.status === "loading" || state.status === "unavailable") return;
      settled = true;
      // Undefined if this is the first call, which runs before `subscribe` returns
      unsubscribe?.();
      if (state.status === "ready") resolve(state.handle);
      else if (state.status === "failed") reject(state.error);
      else reject(new Error(`Document is ${state.status}`));
    });
    if (settled) unsubscribe();
  });

export const getOrCreateRoot = async (repo: Repo) => {
  // Load the root document if we already have one
  const existingUrl = localStorage.getItem(ROOT_DOC_URL_KEY);
  if (existingUrl) {
    return waitForDocument<RootDocument>(repo, existingUrl as AutomergeUrl);
  }

  // Otherwise create one and store its URL
  const root = await repo.create<RootDocument>({ taskLists: [] });
  localStorage.setItem(ROOT_DOC_URL_KEY, root.url);
  return root;
};
