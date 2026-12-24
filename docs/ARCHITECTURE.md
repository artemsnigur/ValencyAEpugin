# Architecture

## Two layers

| Layer | Path | Runs in | Holds |
|---|---|---|---|
| Panel | `src/js/main` | Chromium (CEP), React 19 | UI, state, storage, file scanning, all application logic |
| Host | `src/jsx/aeft/aeft.ts` | ExtendScript inside After Effects | thin wrappers around the After Effects DOM |

The panel calls the host with `evalTS("functionName", ...args)`. Arguments and results are typed end to end. A new host
function must be exported from `aeft.ts`; `src/jsx/index.ts` turns those exports into the `Scripts` type.

If something can live in the panel, it does. Library and preset folders are scanned with Node's `fs` in the panel, for
example, because listing files never touches the After Effects DOM.

## Host rules

**Syntax is transpiled, runtime methods are not.** Babel compiles the host code to ES3, but ExtendScript has no
`Array.prototype.map`, `indexOf`, `Object.keys`, `String.prototype.trim` or promises, and they fail only at runtime.
Replacements live in `src/jsx/utils/utils.ts`.

**Every change sits in one undo group.** Validation runs before `beginUndoGroup`, and the group closes on the failure
path too. An undo group left open corrupts the user's undo history.

**No lookups by English label.** `findMenuCommandId("Split Layer")` finds nothing on a localised install. The host uses
scripting API calls and match names instead. Undo and redo have no API, so they use numeric command ids.

**The host returns messages, it does not `alert()`.** Functions return `{ ok, message }` and the panel shows the text
under the button that was pressed.

## Decisions worth knowing

- **Reading render templates can mark a project as modified.** The list is only available from an item in the render
  queue. The panel reuses an existing item, falls back to a cached list, and creates a temporary item only when there is
  no other way.
- **After Effects is frozen during host calls**, so a progress bar would be fake. The panel says that it is working
  instead.
- **Library previews are released off-screen.** Images and videos load within 600 px of the viewport and are dropped
  again when they leave it, so large folders do not exhaust memory.
- **The library cache compares names and modification times.** A clip rendered again under the same name gets a new
  preview.
- **The theme is applied before React mounts**, so the default colours never flash. Colours are CSS custom properties;
  components never use fixed values.
- **The library works without a cache folder.** The cache only makes repeat visits faster.

## Testing

`tsc` runs as part of every build. Host functions need a running After Effects, so they are checked by hand.
`tools/dump-timeremap.jsx` prints the time-remap keys of the selected layer, which makes two runs comparable as text.
