<img src="src/icons/koma.svg" width="72" align="right" alt="" />

# Koma for After Effects

*Koma* (コマ) is what Japanese animators call a single frame.

A free panel for edit work in After Effects: duplicate-frame removal, one-click Twixtor, a bezier graph editor,
a preset browser, quick rendering and a media library, all in one dockable window.

<p>
  <img src="docs/images/twixtor.png" width="32%" alt="Twixtor tab: duplicate frames remover and Auto Twixtor" />
  <img src="docs/images/graph.png" width="32%" alt="Graph tab: bezier curve editor with presets" />
  <img src="docs/images/render.png" width="32%" alt="Render tab: templates, options and destination folders" />
</p>

## Features

| Tab | What it does |
|---|---|
| **Twixtor** | Finds repeated frames and cuts them out with time remapping. Snaps time-remap keys to whole frames. Precomposes, applies your Twixtor preset and eases the result in one click. |
| **Graph** | Bezier editor with two draggable handles, 24 built-in curves and your own favourites. Applies the curve to every selected pair of keyframes. |
| **Presets** | Browses and searches `.ffx` files. Applies them to a new adjustment layer, a new solid or the selected layer, with a set length. |
| **Render** | Output module templates with favourites, three saved destinations, automatic file numbering, work area from the selection, import after render. Renders only the selected layers if there are any. |
| **Library** | Media browser with tabs, search, stars, live previews and an optional disk cache. Imports files and whole folders of image sequences. |
| **Settings** | Three palettes, custom accent, six theme slots, button animation, label colour, render prefix, built-in help. |

`Cmd/Ctrl+Z` works while the panel has focus: undo and redo are forwarded to After Effects.

## Install

1. Download `com.artemsnigur.koma.zxp` from [Releases](../../releases).
2. Install it with a ZXP installer, for example the free one from aescripts.
3. Restart After Effects and open **Window > Extensions > Koma**.

The package is self-signed, so the installer warns about an unknown publisher.
Auto Twixtor needs the separate [Twixtor](https://revisionfx.com/products/twixtor/) plugin and a preset saved from it.
Everything else works without it.

## Development

```sh
yarn install
yarn build   # build and link the panel into the CEP extensions folder
yarn dev     # hot reload
yarn zxp     # package dist/zxp/com.artemsnigur.koma.zxp
```

To load an unpackaged build, turn on CEP's `PlayerDebugMode` first. Pushing a version tag builds the ZXP on GitHub
Actions and attaches it to a release.

## How it is built

React and TypeScript in the panel, ExtendScript in the host, with typed calls between them. The panel holds all state
and logic; the host layer only touches the After Effects DOM. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the
rules and the After Effects problems behind them.

## License

MIT, see [LICENSE](LICENSE). The project is scaffolded with [Bolt CEP](https://github.com/hyperbrew/bolt-cep) by
Hyper Brew. Not affiliated with Adobe or RE:Vision Effects.
