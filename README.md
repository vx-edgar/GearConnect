# Gear Connect

Signal flow and cable planning for AV, audio, network and lighting gear — for system integration, live events and AV rental. Inspired by tools like Vectorworks ConnectCAD.

## Run it

Open `index.html` in any browser. No install, no server, no internet needed.

## What it does now

- Schematic editor with a ~70-device library in 11 categories, search, and custom symbols. Double-click a device to edit it, then save the change to that device, update its library symbol, or save a new symbol
- Connectors can sit on the left, right or bottom of a device. Per device you can hide unused connectors without touching the library symbol; cabled connectors always stay visible
- Click or drag port-to-port to run cables, colored and dashed by signal type. Incompatible ports dim while you wire. Convertible mismatches (DP/HDMI, SDI/HDMI) get an adapter placed on the line automatically
- The app opens on a Home dashboard: the last plan as a large preview with its device, cable and sheet counts, system-check summary and total power, plus thumbnail cards for your other plans (open, duplicate, delete). Each plan is stored separately in the browser; File > All plans (or the logo) returns to Home. Link Drive folder (Chrome or Edge, app opened as its own page) saves every plan as a .json file in a folder you pick, for example one inside Google Drive for desktop, and loads newer copies back from it.
- A collapsible tool bar down the left of the sheet, below the sheet tabs (the arrow at its top collapses it) holds image, shapes, flowchart shapes, sticky notes and callouts: click a tool, then click or drag on the sheet (Shift keeps the tool, Esc cancels). Flowcharts: the bar adds process, decision, start/end, data and document shapes you can type into (double-click). Select a shape and drag one of its blue dots to another shape to draw an arrow that follows both; right-click an arrow for label, arrowheads, dashed and flip. Sticky notes (five colours) and callouts (drag the round dot to point the tail) are in the same menu.
- Selecting two or more things shows an align and distribute bar (left, centre, right, top, middle, bottom, distribute evenly) with Group and Ungroup (Ctrl+G, Ctrl+Shift+G): selecting one member of a group selects the whole group. Ctrl+C, Ctrl+X and Ctrl+V copy, cut and paste symbols, shapes, notes, zones and the cables or arrows between them, also onto another sheet. A sheet can be a Flowchart sheet (the + tab asks, or double-click a tab): no title block, legend or cable numbers, also in exports.
- Cable labels slide along their cable (drag the label; right-click > Reset label position) and can carry custom text next to the number (double-click the label or Edit cable > Label text). New cable numbers start at two digits (V01) and grow to three once a type passes 99 cables; Tools > Cables > Renumber applies the new format to an older project.
- Reroute a cable by selecting it: drag the small square on any segment to add a bend, drag a bend dot in any direction, double-click a dot to remove it, or press Simplify route (cable dialog or Tools) to strip needless bends. Auto-arrange lays devices out left to right by signal flow, cuts crossings and gives each cable its own lane (Arrange button or Tools). Right-click a cable (or a multi-selection) for Redistribute overlapping lines, Simplify route and Reset route. Ctrl+drag a box on empty canvas to select every cable it touches. Arrange moves each zone together with the symbols inside it. Arrange also separates overlapping cables by 6px. The scroll wheel always zooms at the cursor; Tools has a touchpad mode where two-finger scroll pans. Dark mode is the default (Tools toggles it). Tools also has six symbol styles (Rounded card is the default): Classic, Solid colour header, Minimal outline, Rounded card, Rack faceplate, Technical. Tools → Floating panels turns on a layout where the library and toolbar float over the canvas. The interface uses the soft modern look (pill buttons and tabs, quiet borders, blue accent). Click the padlock in a symbol's top-right corner to lock it: Arrange and dragging leave locked symbols alone. The Tools menu is grouped into submenus (Arrange, Cables, Symbols, View). The export dialog lets you choose line jumps, legend, title block, cable numbers, end labels, overlap labels and rounded corners for the exported file only. Tools → Insert adds images and shapes (rectangle, ellipse, triangle, line); they have PowerPoint-style layer order (right-click or Tools → Layer, Ctrl+] and Ctrl+[) and follow the symbol style's corner setting
- Rounded cable corners (on by default, switch off in Tools), thinner default line weight, line jumps (arcs, gaps or off) where cables cross, and a label such as `HDMI x3` where cables run on top of each other
- Auto cable numbering by type, "Renumber all", duplicate-number checks, labels at both ends
- Signal path trace (`T` on a selected cable): follows the signal through switchers, extenders, patch panels and tie lines, across sheets
- Tie lines link sheets: give a tie the same name on two sheets
- Multiple sheets, zones (locked zones carry the symbols inside them), notes and an editable title block
- LED wall calculator (size, resolution, power circuits, data ports) that places a wall device
- Import products from JSON or CSV, export your own symbols
- Lists: equipment, cable schedule, power, tie lines and a system check; each exports to CSV
- Export a sheet or all sheets as PDF, SVG or PNG, with the legend and title block optional
- Undo/redo, autosave in the browser, project JSON save/open, and conversion of projects from the first prototype

### Keys and mouse

`Shift+Z` or `F` zoom to extents, `Ctrl+0` 100%, wheel or pinch zooms at the cursor, two-finger touchpad scroll or middle mouse or `Space` + drag pans, `T` traces, `?` lists the rest.

## Ideas for next

- Rack elevations
- Room layout view and cable-length estimates
- Printable cable labels
- Cable planning totals and conduit fill
- Panel builder, riser diagram, revision history
- Bundled manufacturer product data
- IP / DMX addressing and patch sheets
- Cloud save (e.g. Supabase) so projects open on any device

- Library settings (library panel or Tools) lets you tick which symbols appear in the library; hidden symbols stay on sheets that use them. A symbol's output can be cabled to one of its own inputs; the cable loops under the symbol.
