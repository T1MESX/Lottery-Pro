[![Lottery Pro · Host console and audience display](images/dual-screen.svg)](https://t1mesx.github.io/Lottery-Pro/)

<div align="center">

**[▶ Open Lottery Pro](https://t1mesx.github.io/Lottery-Pro/)** · [Download ZIP](https://github.com/T1MESX/Lottery-Pro/archive/refs/heads/main.zip) · [Releases](https://github.com/T1MESX/Lottery-Pro/releases) · [Report an issue](https://github.com/T1MESX/Lottery-Pro/issues) · [简体中文](../README.md)

**https://t1mesx.github.io/Lottery-Pro/**

</div>

# Lottery Pro · Live event prize draws

Run a prize draw in a browser with ticket numbers or a list of names. The host manages prizes and checks the draw history on a laptop. The audience sees the prize, rolling numbers and winners on a separate display. A single screen works too. No account or backend setup is required.

## Try a draw

1. Open [the live app](https://t1mesx.github.io/Lottery-Pro/) and select **EN**. Keep the default range of **1–100** and set the draw size to **3**.
2. Enter a prize name, then click outside the input field.
3. Press <kbd>Space</kbd> to start and again to stop. Press <kbd>Enter</kbd> to dismiss the winners. With repeat winners excluded, double-click the draw area to inspect the 97 remaining entries.

## One draw, two views

### Audience display

Extend your desktop to a projector or second monitor. Allow pop-ups, press <kbd>P</kbd> in the console, move the new window onto the second display and switch it to full screen. Both windows run in the same browser on one computer. Opening the site on another device starts a separate session.

![Audience view in dark mode showing winners 27, 50 and 62](images/screen.jpg)

### Host console

The log shows **27, 50 and 62** from the coffee gift set draw. The host has already selected the next prize, two pairs of wireless headphones. The screenshots show the Chinese interface. The language switch applies to both windows.

![Host console showing the next prize, two winners to draw and 97 entries left](images/console.jpg)

## Prepare your event

| Task | How it works |
| --- | --- |
| Ticket numbers | Set the range and exclude missing tickets with entries such as `4, 8-12, 44`. |
| Excel lists | Use column A of the first sheet in an XLSX or XLS file. Start at A1 and remove the header, which would otherwise enter the draw. |
| TXT and CSV lists | Separate entries with whitespace, line breaks or commas. Use Excel for names with spaces. Exact duplicates are merged. Give people with the same name distinct public IDs. |
| Prizes | Enter a prize, star rating, number of winners and optional image. Save up to 20 presets. Preset mode requires a selected prize before each draw. |
| Sound | The repository includes rolling and winner effects. Load an MP3 or FLAC from your computer, or put your own `bgm.mp3` beside the HTML file. |
| Corrections | Invalidate a round in the log to return its winners to the pool. Restore it if needed. |
| Exports | Save a JSON snapshot to resume on another computer, a CSV log for review or a PNG poster to announce winners. |

**Keyboard shortcuts**　<kbd>Space</kbd> Start or stop · <kbd>Enter</kbd> Confirm results · <kbd>P</kbd> Audience display · <kbd>F</kbd> Full screen · <kbd>D</kbd> Theme · <kbd>M</kbd> Music

## Local use and privacy

[Download the source ZIP](https://github.com/T1MESX/Lottery-Pro/archive/refs/heads/main.zip), extract it and open [`index.html`](../index.html) in Chrome or Edge. Keep `rolling.mp3` and `success.mp3` in the same directory. To personalize a local copy, edit `mainTitle`, `subTitle` and `footerOrg` under `SYS_CONFIG.en` and `SYS_CONFIG.zh`.

- **Connectivity** · The hosted app uses GitHub Pages. The page loads SheetJS from jsDelivr for Excel imports. For an offline event, prepare a TXT or CSV backup and rehearse on the event computer without a network connection.
- **Data** · The app processes entries and draws locally. It has no app backend receiving the list or results. Browser storage can be cleared. Export snapshots regularly and keep them private. Use fictional data when reporting issues.
- **Randomness** · The app uses Web Crypto and rejection sampling to select entries from the current pool. A single round draws without replacement. The no-repeat option extends exclusions across rounds. The log field labeled `Seed Hash` is a separate random identifier. It cannot reproduce a draw or verify that the record is unchanged.

---

Built by [T1MESX](https://github.com/T1MESX) · [MIT License](../LICENSE)
