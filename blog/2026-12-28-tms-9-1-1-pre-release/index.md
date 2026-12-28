---
slug: tms-9-1-1-pre-release
title: "The Marvellous Suspender 9.1.1: a pre-release for the adventurous"
description: "TMS 9.1.1 is ready to try as a pre-release on GitHub, ahead of the Chrome Web Store release planned for the first half of January. What's in it, who should install it, and how to go back."
date: 2026-12-28T17:43:00+01:00
authors: [gioxx, amargiovanni]
tags: [release, tms]
---

The Marvellous Suspender 9.1.1 is ready to be tried. Before it goes to the Chrome Web Store, we've published it as a [pre-release on GitHub](https://github.com/gioxx/MarvellousSuspender/releases/tag/v9.1.1-pre.1), for anyone who wants it early and doesn't mind installing it by hand.

:::tip[TL;DR]
- **9.1.1-pre.1 is on [GitHub](https://github.com/gioxx/MarvellousSuspender/releases/tag/v9.1.1-pre.1)**, not on the Chrome Web Store.
- **The Store release is planned for the first half of January**, if nothing serious comes up. If you'd rather wait, there's nothing to do: it will arrive as an automatic update.
- **Trying it?** It replaces your current TMS and uses your real data, so [back up first](/docs/TMS/troubleshooting/help-test-a-fix).
:::

{/* truncate */}

## What's in it

9.1.1 is a maintenance release. The [December roundup](/blog/december-2026-roundup) covers most of it: less memory used by previews, suspended tabs that ignored clicks, no more identical scheduled backups, and a setting for how many recent sessions to keep.

The three things that were still open back then are now done:

- **The Session Manager keeps its place.** Coming back to the page no longer collapses the sessions you had expanded or jumps back to the top ([#580](https://github.com/gioxx/MarvellousSuspender/issues/580)).
- **Tabs that are still loading** are suspended straight away when you ask for it from the menu or with a keyboard shortcut ([#581](https://github.com/gioxx/MarvellousSuspender/issues/581)). Thanks to **[@Goldloli](https://github.com/Goldloli)** for this one.
- **The favicon repair in Tab Health** suspends the restored tabs again, with their icon, and leaves open the one you switch to in the meantime ([#598](https://github.com/gioxx/MarvellousSuspender/issues/598), [#628](https://github.com/gioxx/MarvellousSuspender/issues/628)).

There is one known issue, which 9.1.0 has too: if you unsuspend all tabs while TMS is still suspending them all, a few can stay suspended. Doing it a second time wakes them ([#633](https://github.com/gioxx/MarvellousSuspender/issues/633)).

## Should you install it?

Yes, if you're comfortable loading an extension by hand and would like to help us catch problems before everyone gets this version. Otherwise, waiting for the Store is the right choice.

Before you start:

- **It replaces the version you have.** It has the same extension ID as the Store version, so it works on your settings, saved sessions and suspended tabs. You can't run the two side by side.
- **Back up first.** Export your settings and your current session.
- **It doesn't update by itself.** When 9.1.1 reaches the Store, you'll have to switch back to the Store version yourself.

The [Help test a fix](/docs/TMS/troubleshooting/help-test-a-fix) guide explains how to back up, how to install the zip and how to go back.

:::warning
Removing an extension makes its suspended tabs disappear. Before you go back to the Store version, export your session or unsuspend all your tabs. The [guide](/docs/TMS/troubleshooting/help-test-a-fix#going-back-to-the-store-version-afterward) has the steps.
:::

## Found a problem?

[Open an issue](https://github.com/gioxx/MarvellousSuspender/issues) and mention that you're on `9.1.1-pre.1`. If you had crashes with hundreds of tabs open, I'd especially like to hear how this version behaves for you, in [#583](https://github.com/gioxx/MarvellousSuspender/issues/583).

## When it reaches the Store

The plan is the first half of January. It's a plan and not a promise: a serious problem in the pre-release would come first, and Google reviews every version before it goes live. I'll post here when it's out.

Thanks to **[@amargiovanni](https://github.com/amargiovanni)**, who prepared this pre-release and wrote a large part of what's in it, and to everyone who will give it a try.

I wish you all the best on your journey.

*Giovanni*

---

*Full list of changes: [CHANGELOG.md](https://github.com/gioxx/MarvellousSuspender/blob/master/CHANGELOG.md)*
