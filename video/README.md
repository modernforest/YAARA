# Video tools – Yaara / Sylvia intro films and ads

- `spec_st4_<lang>.json` – the in-app intro film (about 1 minute) for each language. The finished files are in the SYLVIA repo: `full-app/intro_<lang>.mp4`, and the Hebrew one in Yaara.
- `spec_ad_<lang>.json` – the older ad films.
- `make_intro.py <spec> <out.mp4>` – renders the picture (writes `<out>.v.mp4` plus a timeline `<out>.tl.json`). Use `--still` to check stills before a full render.
- `make_audio.py <out>.tl.json <out.wav>` – builds the soundtrack from the timeline.
- `render_lang.sh <lang>` – runs the whole chain and muxes the result to `st4_<lang>_final.mp4`.
- `assets/` – everything the specs use: app screenshots (`intro/cap/*`), original video footage (`yaara_real/*`), and the logo.
- Korean: use NotoSansCJK font index 1. Japanese/Chinese: the matching CJK index.
- Rules: no personal name (only "the founder"), no phone numbers, no AI wording; the Turkish film must not mention Israel.

## Studio cut (Dec 2026) – replaces the st4 films
- `make_studio.py studio/<lang>.json studio/<lang>.mp4 [--still t1,t2]` – picture. The edit is on a beat grid (`bpm` in the spec, every shot `beats` long); every shot has a camera move (`mv`: push / pull / panL / panR / tiltU / tiltD) and a transition into it (`tr`: cut / whip / punch / flash / dip / leak / blur). Text is animated word by word behind a mask (`t`: line / mid / big; `kick` = small amber label; `accent` = words in amber). Generated scenes: `count`, `phone` (app screen in a floating phone), `prices`, `logo`, `endcard`. Writes `<out>.v.mp4` and the event list `<out>.ev.json`.
- `make_studio_audio.py <out>.ev.json <out.wav>` – score on the same grid (one arrangement per act: hook / story / break / turn / product / close / prices / end), an effect per transition, an ambience bed per shot.
- `render_studio.sh <lang> <max_MB>` – full chain: loudness -16 LUFS (two-pass loudnorm), two-pass H.264 sized under max_MB → `studio/intro_<lang>_studio.mp4`.
- `studio/he.json` is the master cut. `studio/make_lang.py <lang>` builds every other language from it: texts from `spec_st4_<lang>.json`, prices from `studio/prices.json` (taken from the app's own chooser strings). The Israeli statistic (count scene) is only in the Hebrew film; the works line only where the app shows it (he, ru).
- `studio/batch.sh <langs…>` renders several languages, each capped at the size of its current in-app film.
- Fonts: Open Sans (Latin, Hebrew, Greek, Cyrillic), Noto Sans Arabic / Georgian / CJK (`apt-get install fonts-noto-cjk fonts-noto-core`). Missing glyphs fall back to Open Sans per character. Python: `pip install opencv-python-headless scipy fonttools`.
