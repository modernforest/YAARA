# Modern Forest logo: vector rebuild

A clean vector rebuild of the official logo (`../official/*.png`, low-res phone screenshots).
The design is unchanged: same shapes, proportions, colours and layout. Only the quality is better:
sharp edges, flat colours, no blur and no JPEG noise. All text is converted to outlines, so the
SVGs need no fonts installed.

## Files

| file | background | tagline / Hebrew colours | Hebrew line |
|---|---|---|---|
| `mf_logo_white_he.svg/.png` | white | dark green / grey | yes |
| `mf_logo_white.svg/.png` | white | dark green | no |
| `mf_logo_black_he.svg/.png` | black | light green / white | yes |
| `mf_logo_black.svg/.png` | black | light green | no |
| `mf_logo_transparent_he.svg/.png` | transparent (alpha) | dark green / grey, for light backgrounds | yes |
| `mf_logo_transparent.svg/.png` | transparent (alpha) | dark green, for light backgrounds | no |
| `mf_logo_transparent_dark_he.svg/.png` | transparent (alpha) | light green / white, for dark video | yes |
| `mf_logo_transparent_dark.svg/.png` | transparent (alpha) | light green, for dark video | no |

* PNGs are exactly 4000 px wide (4000x3015 with the Hebrew line, 4000x2537 without).
* SVG canvas is 1189x896 (or 1189x754 without the Hebrew line), in the pixel coordinates of
  `mf_official_white_he.png`, so the vector overlays the original 1:1. The no-Hebrew files use the
  same layout with the canvas cropped: the bottom margin equals the top margin.
* The black and transparent versions keep the white areas inside the symbol (pages, the gaps
  between the covers and the pages, house walls), as on `mf_official_black.png`.
* `compare.jpg` shows the original and the new version side by side, plus 3x zoomed details.
* `build_logo.py` rebuilds every file listed here. `fonts/` holds the three fonts it uses, with their licences.

## Fonts identified (matched by overlay against the source)

| element | font | licence | match (pixel IoU vs source) |
|---|---|---|---|
| MODERN FOREST | **Poppins Bold (700)** | SIL OFL 1.1 | 0.977 |
| CONTROLLING NATURE | **Cardo Regular** | SIL OFL 1.1 | 0.83 (thin strokes; differences are only edge pixels) |
| Hebrew line | **Open Sans Medium (500), Hebrew** | SIL OFL 1.1 | 0.84 / 0.82 (same) |

Candidates rejected by overlay: Poppins 600/800/900, Montserrat, Cinzel, Cormorant (Garamond),
EB Garamond, Libre Baskerville, Playfair, Marcellus, Spectral, Castoro, Assistant, Heebo, Rubik,
Noto Sans Hebrew, Arimo and others. Each winner scored clearly higher than the runner-up.
Glyph positions are taken from the source: each letter of the Latin lines, and each word of the
Hebrew lines, is centred on its counterpart in the original. The spacing is therefore the original's.
The Hebrew is shaped with HarfBuzz (RTL), so the letter order is correct.

## Colours (sampled from flat interior areas of the source)

red `#DB3622`, dark green `#265C3C`, mid green `#316F48`, gold rule `#B79142`,
tagline `#2E5641` (on light) / `#A8D5B6` (on dark), Hebrew `#424242` (on light) / `#FFFFFF` (on dark).

## How it was built

1. **Symbol (book, trees, houses, flame)**: traced. Steps: take the master crop of
   `mf_official_white_he.png`, upscale it 8x with Lanczos and threshold the ink.
   Every ink pixel is then classified as mid green, dark green or red. The class comes from
   deep-interior pixels only, because the JPEG has dark ringing rims at every edge. Each layer
   is traced with potrace and stacked: mid green, then dark green, then red.
   The window panes are rebuilt as exact 2x2 squares at the measured size and position.
   One thin band (the right eave of the right house) was corrected by hand to dark green after
   checking it against the source.
2. **White backing** of the symbol (black and transparent versions only): the inner white areas
   come from `mf_official_black.png`, aligned to the master (+20 px vertical, IoU 0.994).
   The irregular white cut-out halo around the outside of the symbol in that screenshot is not
   kept (see "Known differences").
3. **Text**: set in the matched fonts with HarfBuzz, converted to outlines with fontTools, then
   scaled and positioned to the source by overlay.
4. **Gold rules and red dots**: measured from the source at subpixel precision. Rules are 3 px
   thick; dots have r ≈ 4.25 px.
5. PNGs rendered with `rsvg-convert -w 4000`.

Overall overlay of the new white version on the original (binary ink, 1x): symbol IoU 0.986,
whole logo 0.966. The remaining differences are only the 1 px anti-aliased edges of the original.

## Known differences from the screenshots

* On the black screenshot the symbol has an uneven white "sticker" outline on its outer edges
  (thick left of the red cover, thin elsewhere). It is a background-removal artefact and is not
  reproduced. The white areas inside the book are kept.
* Window panes are clean squares. In the screenshot they are blurred into blobs.

## Rebuild

    apt-get install potrace librsvg2-bin
    pip install numpy scipy pillow fonttools uharfbuzz
    python3 build_logo.py            # add --no-png / --no-compare to skip those steps
