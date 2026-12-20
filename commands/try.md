---
description: Try a ready ModJolt mod in a few minutes and see the feature before and after. With no words, the fastest starter. Example - /modjolt:try httpie curl
argument-hint: "[what the mod does, or an app name]"
---

The person wants to see ModJolt work: $ARGUMENTS

Follow the ModJolt skill for every rule; this command only sets the goal and the finish. Keep each message to the person short and plain.

1. Run `modjolt --version`. If it fails, say its words and stop.
2. Pick the mod. With no words above, use the starter: `modjolt find "httpie curl"` (HTTPie gains `--curl`, printing the request as a curl command; it runs natively on a Mac in about a minute). With words, `modjolt find "<their words>"`. Prefer a result marked as running natively on this machine; if the only matches cannot be checked here, say so in one line and offer the starter instead.
3. Import the exact catalog ref `find` printed. When ModJolt asks for the person's approval, stop and show them the one command to run in their own Terminal. Never approve it, type it or simulate it. Continue once they say it is done.
4. Finish with the result card: run `modjolt card` in the app folder and show what it prints, unchanged. Then show the feature itself, once without the mod's change and once with it (for a command-line app, the two real outputs side by side; for a web app, the picture the checks saved). Last line: one sentence on what happens when the app updates (`modjolt update` carries the mod and re-runs its checks).
5. Ask whether to make this copy the app they really run (`modjolt use --link`). Do nothing to their everyday app without that yes.
