# How the demos were made

## Try it in a minute (`docs/brand/landing/try-it.gif` and `try-it.mp4`, 30 seconds)

A real run of ModJolt 0.4.0-rc.7 on a Mac on 2026-12-20: HTTPie 3.2.4 fetched and installed, the `--curl` mod imported, approved by a person in the ModJolt window, 3 checks green in 38 seconds.

- **Terminal lines:** the commands' own output, cut to the line that matters. Without the mod, `http --curl pie.dev/get` prints `error: unrecognized arguments: --curl` (the usage lines around it are left out); with it, `curl http://pie.dev/get`.
- **Shortened:** "3 tests passed" is the import's "3 check(s) green"; "Found a ready mod for HTTPie." stands for `modjolt find`'s catalog match.
- **The window** is redrawn from its exact text, shortened to its first and last lines; the pointer is drawn. The click itself was a person's, in the real window.
