# Gear Connect

Signal flow and cable planning for AV, audio, network and lighting gear — for system integration, live events and AV rental. Inspired by tools like Vectorworks ConnectCAD.

## Run it

Open `index.html` in any browser. No install, no server, no internet needed.

## What it does now

- Gear library (video, audio, network, lighting) plus custom devices with your own ports
- Drag port-to-port to run cables; blocks mismatched signals (e.g. SDI → HDMI), input→input, and ports already in use
- Auto cable numbering by type: `V-` video, `A-` audio, `N-` network, `L-` lighting
- Cable list with length and notes, export to CSV (opens in Excel)
- Autosaves in the browser; Save file / Open… for project JSON files

## Ideas for next

- Rack layout
- IP / DMX addressing and patch sheets
- Auto-insert adapters/converters for mismatched signals
- Cloud save (e.g. Supabase) so projects open on any device

## Windows app

`windows-app/` holds the Electron wrapper. To publish a new Windows build, open the **Actions** tab, pick **Windows release**, and press **Run workflow**. Pushing a change under `windows-app/` to this branch also runs it. The installer (`-setup.exe`) and portable (`-portable.exe`) land on the `GearConnect` release.
