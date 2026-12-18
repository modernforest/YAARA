#!/usr/bin/env python3
"""Generate one shot from video/PLAN.md with Kling 4.0 (omni-video).

Usage: python3 kling.py <shot-id> [--res 720p|1080p] [--take N] [--dry]
  e.g. python3 kling.py 1-02 --res 720p

The prompt is read from the code block under "### <shot-id> ·" in PLAN.md.
[STYLE] / [AVOID] are expanded; @yaara/@friend/@adult become refer_image refs.
The API key is added by the network proxy (Authorization header), never here.
Output: video/kling/<film>/<shot>_<res>_t<N>.mp4 and a line in kling/log.tsv.
"""
import base64, json, re, sys, time, urllib.request, pathlib

API = "https://api-singapore.klingai.com"
HERE = pathlib.Path(__file__).resolve().parent
PLAN = HERE.parent / "PLAN.md"
REFS = {"yaara": "yaara_kid.jpg", "friend": "friend_kid.jpg", "adult": "yaara_adult.jpg"}
STYLE = ("Style: photorealistic live-action feature film, 35mm anamorphic lens, Kodak Vision3 film grain, "
         "natural skin texture, shallow depth of field, motivated natural light, emotional Spielberg-style framing. "
         "Vertical 9:16 composition. One continuous shot with no cuts and no scene changes.")
AVOID = ("Avoid: morphing face, identity change, extra or fused fingers, deformed hands, flicker, warped background, "
         "cartoon, CGI, illustration, text, subtitles, watermark, logo, fire touching people, injury, firefighters, fire trucks.")
PRICE = {"720p": 1.0, "1080p": 1.5}  # units per second, Kling 4.0, no input video


def req(method, path, body=None):
    data = json.dumps(body).encode() if body is not None else None
    r = urllib.request.Request(API + path, data=data, method=method,
                               headers={"Content-Type": "application/json", "Authorization": "Bearer proxy"})
    with urllib.request.urlopen(r, timeout=120) as f:
        return json.load(f)


def remaining():
    now = int(time.time() * 1000)
    d = req("GET", f"/account/costs?start_time={now - 400 * 86400000}&end_time={now}")
    packs = d["data"]["resource_pack_subscribe_infos"]
    return sum(p["remaining_quantity"] for p in packs if p["status"] == "online"), packs


def shot_spec(sid):
    text = PLAN.read_text()
    m = re.search(r"^### " + re.escape(sid) + r" ·(.*?)\n(.*?)```\n(.*?)```", text, re.S | re.M)
    if not m:
        sys.exit(f"shot {sid} not found in PLAN.md")
    head, prompt = m.group(1), m.group(3).strip()
    dur = int(re.search(r"(\d+) שניות", head).group(1))
    prompt = prompt.replace("[STYLE] [AVOID]", STYLE + "\n" + AVOID).replace("[STYLE]", STYLE + "\n").replace("[AVOID]", AVOID)
    refs = [k for k in REFS if "@" + k in prompt]
    return prompt, dur, refs


def main():
    a = sys.argv[1:]
    sid = a[0]
    res = a[a.index("--res") + 1] if "--res" in a else "1080p"
    take = a[a.index("--take") + 1] if "--take" in a else "1"
    prompt, dur, refs = shot_spec(sid)
    contents = [{"type": "prompt", "text": prompt}]
    for k in refs:
        b64 = base64.b64encode((HERE / "refs" / REFS[k]).read_bytes()).decode()
        contents.append({"type": "refer_image", "url": b64, "id": k})
    body = {"contents": contents,
            "settings": {"resolution": res, "aspect_ratio": "9:16", "duration": dur},
            "options": {"watermark_info": {"enabled": False}}}
    print(f"shot {sid} | {res} | {dur}s | refs {refs} | est {PRICE[res] * dur} units")
    if "--dry" in a:
        print(prompt)
        return
    before, _ = remaining()
    est = PRICE[res] * dur
    RESERVE = 120  # kept aside for film 3 (founder's request, 18.12.2026)
    if before - est < RESERVE and "--use-reserve" not in a:
        sys.exit(f"NEED MORE UNITS: remaining {before}, shot needs {est}, reserve {RESERVE}")
    r = req("POST", "/omni-video/kling-4.0", body)
    if r.get("code") != 0:
        sys.exit(f"submit failed: {r}")
    tid = r["data"]["id"]
    print("task", tid)
    while True:
        time.sleep(15)
        q = req("GET", f"/tasks?task_ids={tid}")
        t = q["data"][0]
        if t["status"] in ("succeeded", "failed"):
            break
        print(" ...", t["status"], flush=True)
    if t["status"] == "failed":
        sys.exit(f"failed: {t.get('message')}")
    url = next(o["url"] for o in t["outputs"] if o["type"] == "video")
    film = {"1": "yaara", "2": "friend", "S": "shared"}[sid[0]]
    out = HERE / film / f"{sid}_{res}_t{take}.mp4"
    out.parent.mkdir(exist_ok=True)
    urllib.request.urlretrieve(url, out)
    time.sleep(5)
    after, _ = remaining()
    used = est  # verified on test shot: deduction == price x duration
    with open(HERE / "log.tsv", "a") as f:
        f.write(f"{time.strftime('%Y-%m-%d %H:%M')}\t{sid}\t{res}\tt{take}\t{tid}\t{used}\t{after}\n")
    print(f"saved {out}\nunits used {used} | remaining {after}")


if __name__ == "__main__":
    main()
