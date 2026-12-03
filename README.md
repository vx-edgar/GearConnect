# Gear Connect

Signal flow and cable planning for AV, audio, network and lighting gear — for system integration, live events and AV rental. Inspired by tools like Vectorworks ConnectCAD.

## Run it

Open `index.html` in any browser. No install, no server, no internet needed.

## What it does now

- Schematic editor with a ~60-device library in 10 categories, search, and custom symbols with your own ports (Library → New symbol, or "Save as symbol" on any device)
- Click or drag port-to-port to run cables. Cables are colored and dashed by signal type; incompatible ports dim while you wire. Mismatched signals (e.g. SDI → HDMI), input→input and ports already in use are blocked
- Auto cable numbering by type (`V001`, `F001`, `P001`…) with "Renumber all", duplicate-number checks, and labels at both ends
- Multiple sheets, zones, notes and an editable title block
- Lists: equipment, cable schedule, power load per distro, and a system check; each exports to CSV
- Export a sheet as SVG or PNG; save/open project JSON; undo/redo; autosave in the browser
- Opens projects from the first prototype (`gearconnect.v1`) and converts them

## Ideas for next

- Rack elevations
- Room layout view and cable-length estimates
- Patch panels and tie lines
- Signal path trace
- Printable cable labels
- Auto-insert adapters/converters for mismatched signals
- IP / DMX addressing and patch sheets
- Cloud save (e.g. Supabase) so projects open on any device
