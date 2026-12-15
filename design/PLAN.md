# Design plan: Music feed

Music feed (it was Video feed until 2026-12-15) is a standalone lab on kylepace.dev (kp-design's `LabLayout`). The tokens live in
`src/styles/theme.css`.

## Subject and audience

A music homepage with only what Kyle picked: streams to put on, DJ sets, live sessions, music
to learn from, and a Radio dial of stations on the web beyond YouTube. It's for Kyle first, and for anyone curious
what he watches.

## Concept

A printed TV listings guide crossed with a hi-fi receiver. Each channel is one row, with its
name on the left and its newest programs running off to the right, like a cable guide grid. At
night it's the guide lit by the TV: deep violet-black with warm paper-white type.

## The one bold element

The **On air** strip in Listen: big tiles for the 24/7 live streams, each with the red on-air
lamp. Click one and it plays in the screen at the top of the page. Everything else is quiet rows.

## Color

| Name | Light | Dark | Use |
| --- | --- | --- | --- |
| Newsprint / Late night | `#f4efe6` | `#100e18` | Page |
| Card / Set glow | `#ffffff` | `#1c1828` | Rows, the screen frame |
| Ink | `#1a1622` | `#f4efe6` | Text |
| Faded ink | `#59526a` | `#b2aac4` | Channel notes, dates (4.5:1 or better) |
| Rule | `#d9cfbd` | `#332c45` | Lines between rows (decorative only) |
| On air | `#b52d17` | `#ff7a59` | The on-air lamp, focus rings, links |

## Layout

```
[More labs]                                  [About this project]
Music feed
[ Listen ][ DJ sets ][ Live sessions ][ Learn music ][ Radio dial ]   <- section links

+--------------------------------------------+
|                 the screen                 |        <- empty until you pick something
+--------------------------------------------+
Now playing: title · Open on YouTube

LISTEN
On air  [tile][tile][tile][tile][tile]                 <- the bold element
Yawaraka Jazz   [prog][prog][prog][prog] ->            <- one row per channel, scrolls sideways
Louie Zong      [prog][prog][prog] ->

DJ SETS
Picked by Kyle  [tile]                                 <- same tiles as On air, no lamp
[prog][prog][prog] ->
...

RADIO DIAL (its own page)
Tune in around the world
Radio Garden          Radiooooo                        <- name as a link, one line of note
```

On a phone the channel name sits above its row. Wider screens show more of each row.

## Checked against the generated defaults

- No big headline over a muted sentence: one line of title, then the app.
- Not a grid of identical cards: rows per channel, like a listings guide; the on-air tiles are
  the only large pieces.
- No pills or one radius everywhere: square-ish program stills (2px), round only on the lamp.
- No eyebrows or monospace labels: section names are real headings.
