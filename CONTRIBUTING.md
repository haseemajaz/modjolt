# Contributing

Thank you for helping. Small, focused pull requests are easiest to review.

Looking for somewhere to start? The [good first issues](https://github.com/modjolt/modjolt/labels/good%20first%20issue) are small, say where to look in the code and what done looks like. Comment on the one you want, and ask there if you get stuck.

**Pick what suits you**

| You | Start here |
|---|---|
| Write JavaScript | [Good first issues](https://github.com/modjolt/modjolt/issues?q=is%3Aopen+label%3A%22good+first+issue%22+no%3Aassignee) nobody has taken yet |
| Have Windows | [The Windows plan](https://github.com/modjolt/modjolt/issues/18). Running one command and posting what it says is already a big help |
| Know PHP, C#, Java or another language | [Add it](https://github.com/modjolt/modjolt/labels/new-language). One small entry and one test, with Ruby as the example |
| Use Omarchy | [Tell us which change you redo after every update](https://github.com/modjolt/modjolt/issues/37), no code |
| Speak another language | [Translate the quick start](https://github.com/modjolt/modjolt/issues/24) |
| Want to help without code | [No-code tasks](https://github.com/modjolt/modjolt/labels/no-code): try something and say how it went |
| Want a project of your own | [Wanted mods](https://github.com/modjolt/modjolt/labels/community-mod): features people asked for in apps they use. Send the mod as a pull request to [modjolt/mods](https://github.com/modjolt/mods) (one folder each, your name on its page), or keep it in your own repository and the catalog links to it |

On Windows the full test suite does not run yet: say so in the pull request, and a maintainer runs it for you.

**How it goes**

1. Pick an issue and leave a comment. It gets assigned to you, so nobody else does the same work.
2. Send the pull request. You usually hear back the same day.
3. When it is merged, your name goes in the README and in the notes of the next release.

Every merged pull request puts your name on the [Contributors line](README.md) in the README, the same day. If ModJolt looks useful to you, [star it](https://github.com/modjolt/modjolt). It helps the next contributor find it. Pull requests are judged the same either way.

- **Bugs**: open an issue with what you ran, what you expected and what happened (`modjolt status` output and the relevant `.apex/logs/` file help). Security problems: see [SECURITY.md](SECURITY.md), never a public issue.
- **Code**: plain Node.js (20+), no dependencies. Run `npm test` before sending (it needs git with a user name and email, and `expect` at /usr/bin/expect; on Linux also bubblewrap, and optionally Go, cargo, uv and a non-snap Chromium, whose tests are skipped or fail closed without them). Every fix comes with a test that fails without it. Never weaken a test to make it pass.
- **Mods**: share a mod by opening a pull request to [modjolt/mods](https://github.com/modjolt/mods) with the folder `modjolt export <mod> --author "<you>"` writes, or publish it in your own GitHub repository with the topics `vibe-modding` and `<app>-mod`. To propose it for the curated examples list, open a pull request that links it; it is reviewed for real use, provenance, safety and licence, not for stars.
- **AI-assisted contributions** are welcome when you have read and run what you submit, and you say so in the pull request. You are responsible for it as if you wrote it.
- **Licence of a mod**: a mod changes someone else's app, so sharing it follows that app's licence. Respect the upstream project's contribution and AI policies; this project never opens issues or pull requests in other projects on anyone's behalf.
- **Not wanted**: mods that bypass paid features, licensing, authentication or authorisation, or that enable surveillance or other misuse.
