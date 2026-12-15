import "@automerge/subduction"; // initializes Subduction's WASM
import { Repo, createRepoHooks } from "@automerge/react";
import { SubductionBackend } from "@automerge/automerge-repo-subduction";
import { IndexedDBStorageAdapter } from "@automerge/automerge-repo-subduction-storage-indexeddb";
import { WebSocketNetworkAdapter } from "@automerge/automerge-repo-subduction-network-websocket";

const backend = new SubductionBackend({
  storage: new IndexedDBStorageAdapter(),
  network: [
    new WebSocketNetworkAdapter("wss://subduction.sync.inkandswitch.com"),
  ],
});

export const repo = new Repo({ backend });

// Hooks typed for this repo. Import these rather than the ones from @automerge/react.
export const { RepoProvider, useRepo, useDocument } = createRepoHooks(repo);
