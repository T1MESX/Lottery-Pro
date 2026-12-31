[![Lottery Pro · Host console and audience display](images/dual-screen.svg)](https://github.com/T1MESX/Lottery-Pro/archive/refs/heads/develop.zip)

<div align="center">

**[Download preview ZIP](https://github.com/T1MESX/Lottery-Pro/archive/refs/heads/develop.zip)** · [Stable site](https://t1mesx.github.io/Lottery-Pro/) · [Releases](https://github.com/T1MESX/Lottery-Pro/releases) · [Report an issue](https://github.com/T1MESX/Lottery-Pro/issues) · [简体中文](../README.md)

This is the <code>develop</code> preview. The live site still runs <code>main</code>.

</div>

# Lottery Pro · Live event prize draws

Run a prize draw in a browser with ticket numbers or a list of names. The host manages prizes and checks the draw history on a laptop. The audience sees the prize, rolling numbers and winners on a separate display. A single screen works too. No account or backend setup is required.

## Try a draw

1. [Download the preview](https://github.com/T1MESX/Lottery-Pro/archive/refs/heads/develop.zip), unzip it, open `index.html` and select **EN**. Enter a name under **Event subtitle** and press <kbd>Enter</kbd>.
2. Keep the range of **1–100**. Click **Try sample prizes** and select the third prize to draw three people.
3. Press <kbd>Space</kbd> to start and again to stop. Click **Copy winners** to take the list with you. Select **OK** to return to the console.

With **No repeats** on, click **Pool** to search the remaining **97** entries. Only the host sees this list. Candidate names or numbers appear on the audience screen while the draw runs.

## One draw, two views

### Host console

The history shows the same three numbers as the audience display below, **15, 72 and 93**. The host has already selected the next prize, two pairs of wireless headphones. The screenshots show the Chinese interface. The language switch applies to both windows.

![Host console showing the editable event subtitle, the next prize and 97 entries left](images/console.jpg)

### Audience display

Extend your desktop to a projector or second monitor. Allow pop-ups, press <kbd>P</kbd> in the console, move the new window onto the second display and switch it to full screen. Both windows run in the same browser on one computer. Opening the site on another device starts a separate session.

![Audience view showing three ticket numbers for the third prize](images/screen.jpg)

<details>
<summary><strong>See the dark console and pre-draw screen</strong></summary>

Press <kbd>D</kbd> to switch the console theme. The audience display keeps its navy background in both modes.

![Dark console with the third prize selected](images/night.jpg)

![Audience display showing the event, prize and number of winners before a draw](images/ready.jpg)

</details>

## Prepare your event

| Task | How it works |
| --- | --- |
| Event subtitle | Preview edits on the console as you type. Press <kbd>Enter</kbd> or click outside the field to save and update the audience display. Press <kbd>Esc</kbd> to undo the edit. Clear the field to restore the default. The name appears on the result screen, the poster and the CSV and PNG filenames. Snapshots retain it. |
| Ticket numbers | Set the range and exclude missing tickets with entries such as `4, 8-12, 44`. |
| Excel lists | Use column A of the first sheet in an XLSX or XLS file. Start at A1 and remove the header, which would otherwise enter the draw. |
| TXT and CSV lists | Separate entries with whitespace, line breaks or commas. Use Excel for names with spaces. Exact duplicates are merged. Give people with the same name distinct public IDs. |
| Prizes | Enter a prize, star rating, number of winners and optional image. Save up to 20 presets. Preset mode requires a selected prize before each draw. |
| Sound | Use **Enable audio** for the included draw and winner effects. Load an MP3 or FLAC from your computer, or put your own `bgm.mp3` beside the HTML file. |
| Corrections | Invalidate a round in the log to return its winners to the pool. Restore it if needed. Resetting the pool keeps your manual exclusions and history. |
| Exports | Save a JSON snapshot to resume on another computer, a CSV log for review or a PNG poster to announce winners. |

**Keyboard shortcuts**　<kbd>Space</kbd> Start or stop · <kbd>Enter</kbd> Confirm results · <kbd>P</kbd> Audience display · <kbd>F</kbd> Full screen · <kbd>D</kbd> Theme · <kbd>M</kbd> Audio

## Local use and privacy

[Download the source ZIP](https://github.com/T1MESX/Lottery-Pro/archive/refs/heads/develop.zip), extract it and open [`index.html`](../index.html) in Chrome or Edge. Keep `rolling.mp3` and `success.mp3` in the same directory. To change the default console heading, event subtitle or footer, edit `mainTitle`, `subTitle` or `footerOrg` in `SYS_CONFIG.zh` and `SYS_CONFIG.en`.

- **Connectivity** · The hosted app uses GitHub Pages. The page loads SheetJS from jsDelivr for Excel imports. For an offline event, prepare a TXT or CSV backup and rehearse on the event computer without a network connection.
- **Data** · The app processes entries and draws locally. It has no app backend receiving the list or results. Browser storage can be cleared. Export snapshots regularly, keep them private and only import trusted backups. Use fictional data when reporting issues.
- **Randomness** · The app uses Web Crypto and rejection sampling to select entries from the current pool. A single round draws without replacement. The no-repeat option extends exclusions across rounds. The log field labeled `Seed Hash` is a separate random identifier. It cannot reproduce a draw or verify that the record is unchanged.

---

Built by [T1MESX](https://github.com/T1MESX) · [MIT License](../LICENSE)
