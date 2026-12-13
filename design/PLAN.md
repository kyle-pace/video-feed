# Design plan: Video feed

Video feed is a standalone lab on kylepace.dev (kp-design's `LabLayout`). The tokens live in
`src/styles/theme.css`.

## Subject and audience

A YouTube homepage with only the channels Kyle picked, sorted by what he's in the mood for:
music to put on, music to learn, cooking and coffee. It's for Kyle first, and for anyone curious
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
Video feed
[ Listen ][ Learn music ][ Cooking ][ Coffee ]        <- section links

+--------------------------------------------+
|                 the screen                 |        <- empty until you pick something
+--------------------------------------------+
Now playing: title · Open on YouTube

LISTEN
On air  [tile][tile][tile][tile][tile]                 <- the bold element
Yawaraka Jazz   [prog][prog][prog][prog] ->            <- one row per channel, scrolls sideways
Louie Zong      [prog][prog][prog] ->

COOKING
J. Kenji López-Alt [prog][prog][prog] ->
...
```

On a phone the channel name sits above its row. Wider screens show more of each row.

## Checked against the generated defaults

- No big headline over a muted sentence: one line of title, then the app.
- Not a grid of identical cards: rows per channel, like a listings guide; the on-air tiles are
  the only large pieces.
- No pills or one radius everywhere: square-ish program stills (2px), round only on the lamp.
- No eyebrows or monospace labels: section names are real headings.
