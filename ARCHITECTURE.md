## Tech stack

Template: [Astroflare by Tyler Mercer](https://github.com/tylermercer/astro-cloudflare-starter)
Frontend framework: Preact in compat mode

- react-router
- TanStack Query
- idb for IndexedDb ergonomics

Markdown editor: Milkdown

Styles:

- techstyle.css from techstyle.danmercer.net
- icons from [Remix Icon](https://remixicon.com/)

Security features:

- Strict CSP header (meta tag).
- Can be saved as a local HTML file and used that way.

## Architecture

File storage layer

- Generic file storage layer, not specific to Flurry's problem domain.
- FileStorageProvider react component
  - Persists a selected directory handle into IndexedDb, and exposes the contents via hooks.
  - Uses TanStackQuery under the hood for async read operations from IDB and the file system. Queries:
    - currently selected folder
    - folder contents list
    - file contents
  - Watches the directory using FileSystemObserver if available, or 50ms polling if not. When a file changes, invalidates that file's contents query. When a file is added or removed, invalidates the folder contents list query.
  - `useSelectFolder(): NotSupported | (() => void)` returns a function to open a folder picker, if Web FS is supported. If not, `NotSupported` symbol is returned, and OPFS is automatically used.
  - `useSelectedFolder(): NoneSelected|Loading|{folderName,permission,requestPermission}` returns the actively selected folder.
  - `useSelectedFolderContents(): NoneSelected|Loading|{name}[]` returns the list of files in the folder.
  - `useFile(name: string): {content:Loading|FileNotExists|string, updateContent: (updater: (FileNotExists|string) => FileNotExists|string)}` returns the content of the named file in the selected folder, and an update function.
    - Uses TanStack Query to load the file contents, if the file exists.
    - Updates are applied optimistically by pushing `updater` into a list of overlays applied to the loaded file contents; then (in a TSQ mutation) reading the latest file contents, applying `updater` to them, and writing them back to disk, then invalidating the query.

Model layer

- Uses the file storage layer to implement Flurry's problem domain
- Settings/state stored in a `.flurry.json` file in the directory.
- Things that are encapsulated by this layer:
  - parsing and serializing settings state
  - reading and writing to the active tasks file, including parsing and serializing tasks.
- Types
  - `FlurrySettings` type represents the settings file contents. Contains
    - active tasks file name
    - current active task text (technically redundant but nice to make it easier for other software to consume)
  - `FlurryTask` - a task, parsed from the active markdown tasks file
    - completed boolean
    - text
    - blockedBy string (optional)
      - based on `Blocked: {blockedBy}` syntax at the end of the task text.
    - id (optional, based on Obsidian's block IDs like `^abcdef` at the end of a task line)
    - index in plan (1-based, optional)
      - based on this syntax in the task text: `#1` (the source of truth for plan ordering is in the markdown itself)
- Pure functions
  - `parseTasks(fileContents: string): FlurryTask[]` parses a markdown task list and returns the tasks
  - `editTasks(fileContents: string, updater: (FlurryTask) => FlurryTask): string` parses the tasks in the given file text, applies the updater to them, and then writes them back out as updated file text. (The updater can choose not to update some tasks by simply returning them unchanged.)
- Hooks
  - `useFlurrySettings(): {settings: FlurrySettings, updateSettings: (updater: (s: FlurrySettings) => FlurrySettings) => void}`
  - `useActiveFile()` same return type as `useFile` but always returns the active file based on the settings. Returns undefined when no file is selected.
  - `useFlurryTasks(): {tasks, updateTasks: (updater: (FlurryTask) => FlurryTask) => void}` - uses `useActiveFile()` but parses the contents as tasks, and uses `editTasks` for edits.

View layer

- Markdown editing: Milkdown
- When Milkdown emits updated markdown, use a text diffing library (Google has one I think that is very well known) to diff the before and after to get a patch. Then apply that patch in the updater function you pass to `updateContent`. (This is to minimize clobbering or merge conflicts.)
