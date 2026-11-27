# Gear Connect

Single-file HTML app: everything (markup, CSS, JS) lives in `index.html`. Keep it that way unless asked — no build step, no frameworks.

- Device ports are defined with a spec string like `in HDMI 4; out SDI 2; io Ethernet 1` (see `parsePorts` and `LIB`).
- Signals and colors live in `SIG`; aliases in `ALIAS`.
- Connection rules are in `check()`; cable numbering in `nextNo()`.
- State is saved to localStorage under `gearconnect.v1`; project files are the same JSON.
- Test by opening `index.html` in a browser after each change.
