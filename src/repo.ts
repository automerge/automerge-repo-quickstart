import "@automerge/subduction"; // initializes Subduction's WASM
import { Repo } from "@automerge/react";
import { SubductionBackend } from "@automerge/automerge-repo-subduction";
import { IndexedDBStorageAdapter } from "@automerge/automerge-repo-subduction-storage-indexeddb";

const backend = new SubductionBackend({
  storage: new IndexedDBStorageAdapter(),
});

export const repo = new Repo({ backend });
