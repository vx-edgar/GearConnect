# Gear Connect

Single-file HTML app: everything (markup, CSS, JS) lives in `index.html`. Keep it that way unless asked — no build step, no frameworks.

- Device templates are `TPL_SRC` rows: `[category, name, model, 'L:PORT x4:type;R:OUT:type', watts]`; `L` is the input side, `R` the output side. `parsePorts` expands them.
- Signal types, colors and cable-number prefixes live in `TYPES`; `BIDIR` lists signals that may cable from either side.
- Connection rules are in `check()`; cable numbering in `nextNo()` / `renumber()`.
- State is saved to localStorage under `gearconnect.v2`; project files are the same JSON. `migrateV1()` converts the first prototype's `gearconnect.v1` data.
- Downloads use the `window.claude` downloads capability when hosted as an artifact, and a normal browser download otherwise.
- Test by opening `index.html` in a browser after each change.
