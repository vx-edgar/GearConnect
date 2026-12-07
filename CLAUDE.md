# Gear Connect

Single-file HTML app: everything (markup, CSS, JS) lives in `index.html`. Keep it that way unless asked — no build step, no frameworks.

- Device templates are `TPL_SRC` rows: `[category, name, model, 'L:PORT x4:type;R:OUT:type', watts]`; `L` is the input side, `R` the output side. `parsePorts` expands them.
- Port sides are `L`/`R` (in/out) and `BI`/`BO` (bottom in/out); `dirOf()` gives the direction. `port.hidden` hides a connector on one device only.
- Cable drawing, line jumps and overlap labels are in `sheetMarkup()`; adapters in `ADAPT` / `insertAdapter()`; path trace in `buildGraph()` / `startTrace()`; PDF export in `buildPDF()`.
- `cable.via` (waypoints `{x,y,h}`, plus `vend`) holds a hand-routed cable, built by `routeOf()` and cleaned by `simplifyRoute()` (`qOf`/`setQ` read and write a cable as an orthogonal path; `redistribute()` spreads overlapping lanes; `cableMenu()` is the right-click menu); `cable.adj` ({x} or {y}) overrides the automatic middle channel in `route()` and is what `autoArrange()` sets per cable.
- The power input port is named `PWR` (older projects said `MAINS`; `fixMains()` renames on load).
- Signal types, colors and cable-number prefixes live in `TYPES`; `BIDIR` lists signals that may cable from either side.
- Connection rules are in `check()`; cable numbering in `nextNo()` / `renumber()`.
- Project files are JSON (see the plan library note below). `migrateV1()` converts the first prototype's `gearconnect.v1` data.
- Downloads use the `window.claude` downloads capability when hosted as an artifact, and a normal browser download otherwise.
- Symbols have a `locked` flag (Arrange and drag skip them; a zone containing one stays put). Menus are built by `buildMenu()`: an item `[label,[items]]` is a submenu.
- Sheet `items` (images and shapes) are drawn by `itemMarkup()`; `behind` items sit under the schematic and the array is kept behind-items-first, so array order is stacking order. `layer()` implements front/forward/backward/back.
- Test by opening `index.html` in a browser after each change.
- Plans live in a library: `gearconnect.lib` (index: `cur` + `list` of entries) with each project in `gearconnect.p.<id>` and its SVG thumbnail in `gearconnect.t.<id>`. `save()` writes the current plan and updates its entry; `refreshEntry()` (debounced) recomputes warnings/power/thumbnail via `checkRows()` and `exportSVG(...,{dark:true})`. `adopt(obj)` registers and opens a new plan (new project, file open); `openProject`, `duplicateProject`, `deleteProject`, `showHome`/`renderHome` drive the `#home` dashboard. The old `gearconnect.v2` key is only read once, to migrate into the library.
- Folder link: `linkFolder()` stores a File System Access directory handle in IndexedDB (`gearconnect`/`kv`); `writePlan()` saves `<slug>--<id>.json` with `_gc:{id,edited}`, `syncAll()` is newest-wins per plan, `pushDirty()` runs after each debounced save. Permission must be re-granted by a click after a reload (`reconnect()`). `FileSystemDirectoryHandle.values()` yields handles, so iterate `entries()`.
- Device photo: `d.photo={src,w,h,pos:'center'|'top'}`, set in the Edit device dialog (`readPhoto` downsizes to 480px); `photoBox()`/`photoMarkup()` draw it and `geo()` grows the symbol for a center photo.
- Images/shapes can have connectors: `item.ports=[{id,name,type,side:'L'|'R'|'BI'|'BO',t:0..1}]`, edited in the item dialog (`ipSection/ipApply`). `devById()` falls back to items with ports, `portPos()` routes to `itemPortPos()` when the object has no `cat`; use `dname()` for names.
- Flowcharts: item types `fc_*` (sizes in `FC`), `sticky` and `callout` (`tx,ty` = tail tip) are ordinary `sh.items` with `text/tc/fs`; `itemText()` draws text. Arrows are `sh.links` `{id,a:{i,s},b:{i,s},label,head,dash}` (side `T/R/B/L`), routed by `linkPts()` and drawn by `linksMarkup()`, separate from AV `cables`; `linkMenu()` is their right-click menu, `removeKeys` drops links with their shapes.
- Draw tool bar: `TOOLS` array builds `#tools` (collapsed state in `gearconnect.tools`); `armTool()` sets `placing`, the `place` drag in pointerdown/move/up calls `addItem(type,fill,at)`. The old Tools > Insert menu items were removed.
