# How the demos were made

## Try it in a minute (`docs/brand/landing/try-it.gif` and `try-it.mp4`, 30 seconds)

A real run of ModJolt 0.4.0-rc.7 on a Mac on 2026-12-20: HTTPie 3.2.4 fetched and installed, the `--curl` mod imported, approved by a person in the ModJolt window, 3 checks green in 38 seconds.

- **Terminal lines:** the commands' own output, cut to the line that matters. Without the mod, `http --curl pie.dev/get` prints `error: unrecognized arguments: --curl` (the usage lines around it are left out); with it, `curl http://pie.dev/get`.
- **Shortened:** "3 tests passed" is the import's "3 check(s) green"; "Found a ready mod for HTTPie." stands for `modjolt find`'s catalog match.
- **The window** is redrawn from its exact text, shortened to its first and last lines; the pointer is drawn. The click itself was a person's, in the real window.

## The homepage story (`docs/brand/landing/make-keep-share.gif`, about 36 seconds)

A slideshow assembled from real material, made by `positioning.py`:

- **Cover and scenes 1, 3 and 5:** screenshots of Excalidraw v0.18.1 (commit `a2ec2889`) from the dot-grid (`fe5864c`) and isometric-grid (`1c8e343`) mods' verification runs, cropped. The cube is a test drawing.
- **Scene 2:** the request as recorded in the dot-grid mod's `intent.md` (Excalidraw issue #6773), set as text. It is not a recording of a chat.
- **Scene 4:** the mod's live GitHub page, pinned to commit `1c8e343`, cropped to its file list.
- **Scene 6:** the pinned link and an excerpt of the copy-paste request on the mod's page.
- **Scene 7:** historical. On 2026-12-11 both mods moved from Excalidraw 0.18.0 to 0.18.1 (the release that fixes GHSA-39h7-pwv7-rc3x) with ModJolt 0.3.0-rc.19. Their checks (`dots-drawn`, `lines-unchanged`, `iso-drawn`, `square-dots-unchanged`) were not changed and passed again; the patches carried over without repair. New pinned versions were published and the 0.18.0 links still resolve.
- **Not shown:** approvals. A real user approves someone else's mod in their own Terminal. The mods' authors, "Frankie" and "Hana", are simulated personas.
