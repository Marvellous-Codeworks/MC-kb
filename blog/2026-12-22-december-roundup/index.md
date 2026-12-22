---
slug: december-2026-roundup
title: "Where we are: a redesigned website, and The Marvellous Suspender 9.1.1 taking shape"
description: "A short end-of-year roundup from Marvellous Codeworks: the website and the knowledge base have a new sketchbook design, TMS 9.1.1 is close to done with fixes for memory use, tabs that would not wake and repeated backups, and 9.2.0 comes next."
date: 2026-12-22T18:21:00+01:00
authors: [gioxx]
tags: [news, tms]
---

It's been quiet here since [9.1.0 went live](/blog/tms-release-9-1-0) in early November, but not behind the scenes. Here is a short roundup: what's new on our website, what's coming in The Marvellous Suspender 9.1.1, and what we'll look at after that.

:::tip[TL;DR]
- **New look**: [marvellouscode.works](https://www.marvellouscode.works) and this knowledge base have been redesigned, and now look like one family.
- **TMS 9.1.1** is close to done. It's mostly fixes: less memory used by previews, suspended tabs that ignored clicks, repeated backups. No release date yet.
- **TMS 9.2.0** comes next, with the Session Manager and local backups as its main themes.
:::

{/* truncate */}

## A new look for the website

![The new Marvellous Codeworks home page: the headline "Reclaim your browser memory." with a yellow highlighter stroke, hand-drawn buttons and notes, and a group of robot mascots](./marvellous-codeworks-home.webp)

The [Marvellous Codeworks website](https://www.marvellouscode.works) has been redesigned from the home page to the last form. The idea is an artist's sketchbook: ink on paper, pencil frames, a highlighter, a few handwritten notes, and the red of our logo as the only accent. Open the home page on a computer and you'll see our mascot being sketched before it appears.

It isn't only about looks:

- **Product pages** show screenshots right at the top, and the page for The Marvellous Suspender has a [Report an issue](https://www.marvellouscode.works/tms/report) button next to them.
- **Phones** finally get a proper navigation menu.
- **Light and dark themes** were both redrawn, and all the animations stay off if your system asks for reduced motion.
- **Fonts are now served from our own sites**, so your browser no longer asks Google Fonts for them.

This knowledge base got the same treatment, so moving between the two no longer feels like changing site. The documentation itself hasn't changed, and neither have its addresses.

Something looks off? Tell us on [GitHub](https://github.com/Marvellous-Codeworks/MC-home/issues).

## The Marvellous Suspender 9.1.1

9.1.1 is a maintenance release. These are the changes you're most likely to notice, all already merged:

- **Less memory used by previews.** With screen capturing on, every suspended tab loaded its own preview as soon as the browser restarted, even if you never looked at it. Now a preview is loaded only when you open that tab. In our test with 350 suspended tabs and large previews, that saved about 2 GB ([#583](https://github.com/gioxx/MarvellousSuspender/issues/583)).
- **Suspended tabs that ignored clicks.** Some tabs suspended in the background showed up without their address under the title and didn't wake when clicked. They do now ([#593](https://github.com/gioxx/MarvellousSuspender/issues/593)).
- **No more identical backups.** A scheduled backup is skipped if your session hasn't changed since the last successful one. A backup you start by hand always runs ([#596](https://github.com/gioxx/MarvellousSuspender/issues/596)).
- **Shortcuts are not typing.** With "Never suspend tabs that contain unsaved form inputs" on, copying text from a field was enough to keep a tab awake. Not anymore ([#346](https://github.com/gioxx/MarvellousSuspender/issues/346)).
- **Tab Health is more careful** with New Tab pages inside a group: it no longer mistakes one you opened yourself for a lost suspended tab just because of its position ([#565](https://github.com/gioxx/MarvellousSuspender/issues/565)).
- **One small new setting**: "Recent sessions to keep", from 1 to 20. The default is still 5 ([#587](https://github.com/gioxx/MarvellousSuspender/issues/587)). Thanks to **[@Sharawey74](https://github.com/Sharawey74)** for this one.

A large part of this work, including a long cleanup of what happens while a tab is being suspended, comes from **[@amargiovanni](https://github.com/amargiovanni)**.

### What's left

Three things are still open before we can call it done: suspending a page that never finishes loading ([#581](https://github.com/gioxx/MarvellousSuspender/issues/581), with a pull request from **[@Goldloli](https://github.com/Goldloli)**), the Session Manager forgetting what you had expanded when you switch tabs ([#580](https://github.com/gioxx/MarvellousSuspender/issues/580)), and a Tab Health repair that leaves tabs awake ([#598](https://github.com/gioxx/MarvellousSuspender/issues/598)).

I'd rather not promise a date. When it's ready it will go to the Chrome Web Store, and you'll get it as an automatic update.

### Still looking into it

Some of you reported crashes with hundreds of tabs open. The preview change should help, but I can't say it solves every case. If it happens to you, [turning off screen capturing](/docs/TMS/pages/settings#screen-capturing) is worth a try until 9.1.1 is out, and your experience is welcome in [#583](https://github.com/gioxx/MarvellousSuspender/issues/583).

## After that: 9.2.0

The next bigger release has two main themes: a rework of the **Session Manager**, and **local backups** that behave better, starting with the ["Save as" dialog that can show up at every run](https://github.com/gioxx/MarvellousSuspender/issues/468). The list is still too long and we'll have to trim it, so take it as a direction and not as a promise. You can follow it on the [9.2.0 milestone](https://github.com/gioxx/MarvellousSuspender/milestone/11).

Thanks to everyone who reported a bug, tested a fix, translated a string or sent a pull request this year. Enjoy the holidays, and close a few tabs if you can.

I wish you all the best on your journey.

*Giovanni*

---

*Full list of changes, updated as we go: [CHANGELOG.md](https://github.com/gioxx/MarvellousSuspender/blob/master/CHANGELOG.md)*
