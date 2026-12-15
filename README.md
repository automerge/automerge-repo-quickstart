# Automerge-Repo Quickstart

This is an example [local-first](https://www.inkandswitch.com/local-first) app using [Automerge](https://automerge.org).

It uses the Automerge Repo v3 pre-release (`3.0.0-rc.1`), which is not yet ready for production.

It demonstrates:
- Modeling data as Automerge `Document`s
- Managing Documents with an Automerge `Repo` and its Subduction backend (see `src/repo.ts`):
    - Storing Documents in a client-side IndexedDb
    - Synchronizing Documents over Web Sockets via `wss://subduction.sync.inkandswitch.com`
- Working with Automerge in React:
    - Using `createRepoHooks` to get a `RepoProvider` and hooks typed for the repo
    - Reading & updating documents with the `useDocument` hook

## Installation

Clone the project, install its dependencies, and run `pnpm dev` to start the local dev server.

```bash
$ git clone https://github.com/automerge/automerge-repo-quickstart.git
# Cloning into automerge-repo-quickstart...
$ cd automerge-repo-quickstart
$ pnpm i
# Installing project dependencies...
$ pnpm dev
# Starting Vite dev server...
```

Navigate to http://localhost:5173 to see the app running.

Create or open a task list and you'll notice the URL change to append a hash with its Automerge document URL, e.g.:

`http://localhost:5173/#automerge:8SEjaEBFDZr5n4HzGQ312TWfhoq`

Open the same URL (including the document ID) in another tab or another browser to see each client's changes synchronize with all other active clients. All changes sync through the server, including between tabs in the same browser.
