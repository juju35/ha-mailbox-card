# Changelog

## 1.3.1 - 2027-01-01

### Fixes
- **`animations: false`** stops everything that moves in the card: its transitions too, and what still moved outside the illustrated header. Its states and its buttons stay.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.3.0 - 2026-12-29

### Features
- **`house_door`** and **`house_door_delay`**, for a mailbox with a single vibration sensor: when the house door opened or closed in the 3 minutes before, someone of the house collects the mail; otherwise mail has come (#28). Nothing changes without the option.

## 1.2.2 - 2026-12-27

### Fixes
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card is drawn again.
- When a value changes, the card is updated in place instead of being written again: hover, focus, scroll and animations are kept.

## 1.2.1 - 2026-12-26

### Fixes
- The dashboard no longer jumps back up when the card is drawn again.

## 1.2.0 - 2026-12-24

### Features

- The header puts the mailbox first: drawn large and in full colour, its door down on the letters and its flag up while mail
  waits, in front of a quiet street. It was a small one behind a picket fence.
- Mini card: with `show_week: false`, the mailbox takes the place of the week.

### Fixes

- The picture fades where the text begins, so that a long title or status stays readable over it.

## 1.1.0 - 2026-12-22

### Features
- The illustrated header is redrawn as a village street, day and night: houses, trees and a picket fence, with the mailbox on its post in front.
- While mail waits, the mailbox is open on its letters, the red flag rises and the postman rides away on his bicycle. Once collected, the door is closed and the flag down.
- The picture fades in right of the text, whatever the length of the title and the width of the card.

## 1.0.7 - 2026-12-13

### Fixes
- Mini card: `illustration: false` now applies to the collapsed view too. Only the expanded view honoured it: the collapsed card kept the illustrated header. It now shows the plain compact header — the mailbox badge, the title, the status and the mail and parcel chips — and the zoom button works as before.

## 1.0.6 - 2026-12-12

### Fixes
- Translations: a card built before its language file had loaded (masonry view, cached view, cold start of the companion app) is now redrawn in its language too, attached to the page or not. A language file that fails to load is fetched again (after 1, 2, 4, 8 then 16 s), and the language picked in Home Assistant is preloaded along with the page's. The visual editors relabel their fields once the translations are in.
- Collect button: an outline in the state colour on a see-through face, no longer filled (ha-* charter), 18 px radius and 13 px text; the detail tiles use the 10 px tile radius.

## 1.0.5 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a quarter of a pixel kept the old placement, the title cut beside the label.
- Status pill: a title or a label cut by less than a pixel is now seen — their whole widths are measured from their text (fractional), not from the whole-pixel scroll and client widths.

## 1.0.4 - 2026-11-27

### Fixes
- Tiles have the 10 px corner radius shared by the ha-* cards.

## 1.0.3 - 2026-11-24

### Maintenance
- The card source is split into ES modules: `src/shared/` (entry `src/shared/index.js`), cut at its sections, with the translations in one file per language (`i18n/<lang>.js`). `scripts/bundle.mjs` concatenates them back, in their original order, into the same single file and per-language files as before; the tests evaluate that bundle.

## 1.0.2 - 2026-11-22

### Performance
- Card picker: the previews are back (`preview: true`), and light. Each card's preview is drawn only once it scrolls into view of Home Assistant's card picker, which otherwise builds the preview of every card at once: until then it holds Home Assistant's state (no render, no history request, no animation). On a dashboard or in the card editor the card is drawn as before.

## 1.0.1 - 2026-11-22

### Performance
- Card picker: the cards no longer ask Home Assistant for a live preview (`preview: false` in `window.customCards`). The picker drew every card at once (history requests, animations), which made the list slow to open; it now shows each card's description instead.

## 1.0.0 - 2026-11-22

### Features
- First release: `mailbox-card` and `mailbox-mini-card`. The mailbox illustrated with its flag up when mail has come, the time it came and how long it has been waiting, the Collected button (an `input_button` or `input_datetime`), collection by the door's sensor, the parcels expected today from Parcel, and the last 7 days; an illustrated header with the fence and the mailbox, its flag rising. Generic binary sensors (ZHA, Zigbee2MQTT, ESPHome, Z-Wave), the deliveries from the history.
