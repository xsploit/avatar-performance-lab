# Which outline is closer to the drawing?

A rounder cheek can improve a speaking pose and make another pose worse. Compare both revisions against the same drawing at the same places. This exercise measures a lower silhouette, such as the underside of a jaw. It cannot measure an eyelid hidden behind hair, depth or acting quality.

Run the commands below from the **anime-avatar-transfer** folder with Python 3.10 or newer.

## Read the result first

```sh
python scripts/outline.py --demo
```

In this invented example the old outline is two pixels away at every sample. The new gaps are zero, one and three pixels on frames 0, 1 and 3. The pooled median falls to one pixel. The report also names frame 3 as worse. Open that frame before approving the revision.

## Compare three PNG masks

1. Render the approved drawing, the old candidate and the new candidate at identical resolution. Align using stable skull landmarks. Preserve scale and expression. Use [the two-point tool](compare.html) to check registration. It does not resample your files.
2. Isolate the face. Hide hair, ears if they overlap the sample band, neck, clothes, background and shadows. Export a white region on black or an opaque shape on transparency. Leave a clear empty margin below the jaw. The lowest foreground pixel in each selected column must belong to the edge you want to measure.
3. Choose the center column and the measurement band once, using the reference. The following example uses a 960-pixel-wide image with a registered center at 480. Python counts from zero. Set your own center and offsets.

```sh
python -m pip install Pillow
python scripts/outline.py --masks reference.png old.png new.png --center 480 --inner 20 --outer 60
```

The tool reads alpha if any transparency exists. Otherwise it uses grayscale. Values of 128 or higher count as foreground. Offsets are inclusive on both sides, so the example samples 82 columns. An empty column, different image sizes or an edge touching the bottom stops the check. Inspect for stray pixels even when it passes. A fully hidden jaw needs a different render.

## Compare a sequence or subpixel traces

Use a UTF-8 CSV with one row per matched sample. Each coordinate is in pixels. The last three columns are vertical edge positions measured from the same origin. Frame IDs are integers. Use an identical set of horizontal offsets in each frame. You may supply already registered subpixel traces from a renderer or another measuring tool. CSV rows define the entire sample set.

```csv
frame,x,reference,baseline,candidate
12,-20,310,312,311
12,20,310,312,311
13,-20,311,312,314
13,20,311,312,314
```

Save this as `jaw.csv` and run the following.

```sh
python scripts/outline.py --csv jaw.csv
```

Frame 12 improves and frame 13 regresses. The overall median uses all absolute vertical differences pooled across frames. The win count compares the two medians **within** each frame. Repeated sample coordinates, inconsistent bands and non-finite values are rejected. CSV and demo mode need only the standard library.

## Take it back to the model

Inspect the worst frames at normal speed. Keep the neutral and a held-out turn in the test. If the tip is too broad but the cheek is too narrow, a uniform scale cannot solve both. Inspect horizontal cuts with the two rest meshes in the same coordinates. Retain the original topology when the rig depends on vertex indices. Recheck speech, silhouette and both profiles after export.

The [Hikari case](cases.md) uses subpixel traces from a previous measurement pass. Integer PNG edges are a convenient independent check. The two methods have different precision.
