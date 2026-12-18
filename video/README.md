# Video tools – Yaara / Sylvia intro films and ads

- `spec_st4_<lang>.json` – the in-app intro film (about 1 minute) for each language. The finished files are in the SYLVIA repo: `full-app/intro_<lang>.mp4`, and the Hebrew one in Yaara.
- `spec_ad_<lang>.json` – the older ad films.
- `make_intro.py <spec> <out.mp4>` – renders the picture (writes `<out>.v.mp4` plus a timeline `<out>.tl.json`). Use `--still` to check stills before a full render.
- `make_audio.py <out>.tl.json <out.wav>` – builds the soundtrack from the timeline.
- `render_lang.sh <lang>` – runs the whole chain and muxes the result to `st4_<lang>_final.mp4`.
- `assets/` – everything the specs use: app screenshots (`intro/cap/*`), original video footage (`yaara_real/*`), and the logo.
- Korean: use NotoSansCJK font index 1. Japanese/Chinese: the matching CJK index.
- Rules: no personal name (only "the founder"), no phone numbers, no AI wording; the Turkish film must not mention Israel.
