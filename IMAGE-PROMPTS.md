# AI4ALL journal — diagram prompts

Eleven hand-drawn explainer diagrams for `/ai4all`. Generate them free in the
Gemini app (Nano Banana / Nano Banana Pro), then save each one to:

```
public/img/ai4all/
```

with the **exact filenames** listed below. The page picks them up automatically.
Any file that isn't there yet falls back to a typographic plate, so you can add
them one at a time and nothing breaks.

**Format:** 4:3 landscape, PNG. Save at roughly 1600×1200 or larger.

---

## Status

All eleven plates are in `public/img/ai4all/` and rendering. One has a defect.

| File | On disk | Notes |
| --- | --- | --- |
| `day-01.png` | yes | lettering clean |
| `day-02.png` | yes | lettering clean |
| `day-03.png` | yes | lettering clean |
| `day-04.png` | yes | lettering clean |
| `day-05.png` | yes | lettering clean |
| `day-06.png` | yes | lettering clean |
| `day-07.png` | yes | **defect**: centre circle reads "GENERAL MODEL ISN'T ISN'T GOOD ENOUGH YET" |
| `day-08.png` | yes | lettering clean, and the precision/recall brackets are on the correct axes |
| `day-09.png` | yes | lettering clean |
| `day-10.png` | yes | lettering clean |
| `day-12.png` | yes | lettering clean |

**The lettering problem is solved.** It was never the model, it was prompt
length: Lite renders text correctly when a prompt asks for a few short phrases
and names each one exactly. day-04 went from total garble to clean on the
rewritten prompt with no model change.

**Geometry.** The plates render in a 4:3 box with `object-fit: cover`, so a
source wider than 1.333 loses its left and right edges. day-07 arrived at
969x634 (1.528) and would have had its NLP and ROBOTICS boxes clipped, so its
height was padded to 727 on white rather than cropped. Pad any future plate the
same way instead of letting the CSS crop it:

```
sips --padToHeightWidth <width*3/4> <width> --padColor FFFFFF in.jpeg --out out.jpeg
```

---

## Style preamble

Paste this block **above every prompt**. It is what keeps the eleven plates
looking like one set instead of eleven unrelated pictures.

```
A hand-drawn explainer diagram in a clean whiteboard-sketch style, as if drawn
carefully with markers on white paper. Slightly wobbly hand-drawn lines, light
pencil hatching inside shapes, handwritten lettering. Pure white background.
Strict four-colour palette: black for neutral boxes and labels, indigo-purple
(#5B3FD9) for the subject being explained, red (#E03131) for the failure or
problem, green (#2F9E44) for the correct or successful path. Generous white
space, clear arrows, real readable words. Flat, no photorealism, no 3D, no
gradients, no drop shadows. 4:3 landscape.
```

---

## The eleven plates

### `day-01.png` — Rules vs examples
```
Left side: a black box labelled "TRADITIONAL CODE" containing four short
horizontal lines like a list of rigid instructions, with a small caption
underneath reading "you write the rules". Right side: a box outlined in
indigo-purple labelled "MACHINE LEARNING" filled with about twelve scattered
purple dots, with a dashed purple trend line curving through them, captioned
"you choose the examples". A single arrow between the two sides. At the bottom
in handwriting: "the data is the program".
```

### `day-02.png` — Pixels and words, same trick
```
Two inputs on the left feeding into one output on the right. Top input: a small
black 3x3 grid of squares labelled "PIXELS". Bottom input: a short green
waveform labelled "WORDS". Both connect by arrows into a single indigo-purple
circle in the centre labelled "PATTERNS FROM EXAMPLES". Underneath in
handwriting: "different input, same idea".
```

### `day-03.png` — Conditional probability
```
Two large overlapping circles forming a Venn diagram. Left circle outlined in
black labelled "PIÑA COLADA = DRINK". Right circle outlined in green labelled
"SENTENCE SAYS DELICIOUS". The overlapping lens between them filled with solid
indigo-purple and labelled "P(A | B)". An arrow pointing at the purple overlap
with a handwritten note: "the word next door changes what you believe".
```

### `day-04.png` — The medical mirage
```
Centre: a large empty box drawn with a dashed black outline, completely blank
inside, with small grey handwriting in the middle reading "NO IMAGE ATTACHED".
Around it, red annotation marks pointing confidently at the empty box: red
circles, red measurement arrows, and two red text blocks on either side that
look like a confident diagnosis. Underneath in large red handwriting:
"CONFIDENCE IS NOT EVIDENCE".
```

### `day-05.png` — The patient timeline
```
A long horizontal black arrow across the middle labelled "5 YEARS". Only four
event dots sit on it, unevenly spaced, drawn in indigo-purple, with long empty
gaps between them. Below the arrow, three faint dashed horizontal rows
representing tests that were never taken, mostly empty with only two or three
small marks. Handwritten label on the left: "MEDICAL DATA". Handwritten label
on the right in red: "MOSTLY GAPS". Bottom caption: "every model assumes this
row is full".
```

### `day-06.png` — Patient measurement
```
A planet drawn as a green circle on the right. A dashed elliptical orbit path
sweeping around it. A small indigo-purple asteroid on the orbit at the upper
left with a short motion trail. Two faint concentric rings around the planet
showing impact spread. Handwritten caption at the bottom: "decades of patient
measurement, so someone later has the data".
```

### `day-07.png` — Four problems, one shape
```
Four labelled black boxes at the four corners: "NLP", "ROBOTICS", "VISION",
"MEDICAL AI". Four curved arrows lead inward from each corner and meet at a
single indigo-purple circle in the exact centre. The centre circle is labelled
"GENERAL MODEL ISN'T GOOD ENOUGH YET". Handwritten caption underneath: "same
gap, four directions".
```

### `day-08.png` — Precision vs recall
```
A 2x2 grid drawn by hand. Top-left cell shaded green labelled "TRUE POSITIVE".
Bottom-right cell shaded green labelled "TRUE NEGATIVE". Top-right cell shaded
red labelled "FALSE POSITIVE". Bottom-left cell shaded red labelled "FALSE
NEGATIVE". A red bracket along the top edge labelled "PRECISION". A red bracket
along the left edge labelled "RECALL". Below the grid in indigo-purple
handwriting: "F1 = the honest middle".
```

### `day-09.png` — Three architectures
```
Three labelled rows stacked vertically, each showing five circles in a line.
Row one labelled "RNN": circles connected left to right by single arrows in a
chain. Row two labelled "CNN": circles with two rounded rectangles drawn around
overlapping groups of three, like sliding windows. Row three labelled
"TRANSFORMER": every circle connected to every other circle by thin curved
indigo-purple arcs, forming a dense mesh. Handwritten caption at the bottom:
"each one is an argument about what matters".
```

### `day-10.png` — The unglamorous work
```
Left side: a heavily tangled scribbled red line, knotted and chaotic, labelled
"WHERE THE LEAK WAS". It gradually straightens moving right, becoming a clean
smooth green line labelled "0.84 ON UNSEEN DATA". A small indigo-purple circle
marks the exact point where the tangle resolves. Handwritten caption below:
"two days, no interesting sentences".
```

### `day-12.png` — The demo ran
```
A presentation screen drawn as a large black rectangle. Inside it, a green line
chart stepping upward to the right, ending in a green dot. Above the chart in
indigo-purple handwriting: "0.84 F1". Below the screen, five small black
circles in a row representing the audience. Handwritten caption at the bottom:
"the demo ran, which was not guaranteed".
```

---

## Notes

- **Keep the palette locked.** The style preamble does the work — if a plate
  comes back with extra colours, regenerate rather than accepting it. The set
  reading as one system matters more than any single image.
- **Text in generated images is unreliable.** Check every label is spelled
  correctly before saving. Regenerate if a word is mangled; do not accept
  approximate lettering.
- **Day 11 is intentionally absent.** Wednesday and Thursday are one combined
  entry on the page, so `day-10.png` covers both. There is no `day-11.png`.
- If you'd rather skip a plate, just don't create the file. That entry falls
  back to the typographic plate and the page still looks deliberate.
