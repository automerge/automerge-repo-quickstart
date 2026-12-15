import { AutomergeUrl, Repo } from "@automerge/react";

const ROOT_DOC_URL_KEY = "root-doc-url-v3";

export type RootDocument = {
  taskLists: AutomergeUrl[];
};

export const setRootDocUrl = (url: AutomergeUrl): void => {
  localStorage.setItem(ROOT_DOC_URL_KEY, url);
};

export const clearRootDocUrl = (): void => {
  localStorage.removeItem(ROOT_DOC_URL_KEY);
};

export const getOrCreateRoot = async (repo: Repo) => {
  // Load the root document if we already have one
  const existingUrl = localStorage.getItem(ROOT_DOC_URL_KEY);
  if (existingUrl) {
    return repo.find<RootDocument>(existingUrl as AutomergeUrl);
  }

  // Otherwise create one and store its URL
  const root = await repo.create<RootDocument>({ taskLists: [] });
  setRootDocUrl(root.url);
  return root;
};
