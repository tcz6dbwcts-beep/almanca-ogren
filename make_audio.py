"""Record every speakable text with ElevenLabs and pack the clips per level.

Usage: python make_audio.py texts.json VOICE_ID out_dir [--only N]
Writes out_dir/audio-a0.js, audio-a1.js, ... : window.AUDIO_PACKS["A1"] = {"text": "<base64 mp3>"}

The API key is read from ELEVENLABS_API_KEY. Never write it into this repository.
Only new or changed texts cost credits: clips are reused from the audio-*.js files already in out_dir
(commit them), and from .audio-cache/ if a run stopped halfway. Another voice or setting records everything again.
"""
import base64, glob, hashlib, json, os, re, sys, time, urllib.error, urllib.request

MODEL = os.environ.get("ELEVENLABS_MODEL", "eleven_turbo_v2_5")  # accepts language_code
FORMAT = "mp3_44100_64"
SPEED = 0.92  # slightly slower than natural speed: clearer for beginners

texts_path, voice, out_dir = sys.argv[1:4]
only = int(sys.argv[sys.argv.index("--only") + 1]) if "--only" in sys.argv else None
# Behind a proxy that adds the key itself, the placeholder is replaced on the way out.
key = os.environ.get("ELEVENLABS_API_KEY", "set-by-proxy")
texts = json.load(open(texts_path, encoding="utf-8"))
os.makedirs(out_dir, exist_ok=True)
os.makedirs(".audio-cache", exist_ok=True)
SETTINGS = {"model_id": MODEL, "language_code": "de",  # single words must not be read as English
            "voice_settings": {"stability": 0.6, "similarity_boost": 0.8, "speed": SPEED}}
# Written into each pack: clips are only reused if they were made with exactly these settings.
STAMP = "ayar:" + hashlib.sha256(json.dumps([voice, FORMAT, SETTINGS], sort_keys=True).encode()).hexdigest()[:16]
saved, new = {}, 0
for path in glob.glob(os.path.join(out_dir, "audio-*.js")):
    with open(path, encoding="utf-8") as f:
        js = f.read()
    if STAMP in js:
        saved.update(json.loads(re.search(r'^window\.AUDIO_PACKS\["\w+"\] = (.*);$', js, re.M)[1]))


def record(text):
    global new
    if text in saved:
        return base64.b64decode(saved[text])
    body = {"text": text, **SETTINGS}
    data = json.dumps(body, sort_keys=True).encode()
    cached = os.path.join(".audio-cache", hashlib.sha256(data + f"{voice}{FORMAT}".encode()).hexdigest() + ".mp3")
    if os.path.exists(cached):
        return open(cached, "rb").read()
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format={FORMAT}",
        data=data, headers={"xi-api-key": key, "Content-Type": "application/json"})
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                audio = r.read()
            new += len(text)
            break
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503) or attempt == 4:
                sys.exit(f"ElevenLabs {e.code} for {text!r}: {e.read().decode(errors='replace')}")
            time.sleep(2 ** attempt)
    with open(cached + ".part", "wb") as f:
        f.write(audio)
    os.replace(cached + ".part", cached)
    return audio


for level, items in texts.items():
    pack = {t: base64.b64encode(record(t)).decode() for t in items[:only]}
    js = ("/* Ses kayıtları: ElevenLabs. Otomatik üretildi (make_audio.py); elle düzenleme. " + STAMP + " */\n"
          "window.AUDIO_PACKS = window.AUDIO_PACKS || {};\n"
          f"window.AUDIO_PACKS[{json.dumps(level)}] = " + json.dumps(pack, ensure_ascii=False, separators=(",", ":")) + ";\n")
    path = os.path.join(out_dir, f"audio-{level.lower()}.js")
    with open(path, "w", encoding="utf-8") as f:
        f.write(js)
    print(f"{level}: {len(pack)} clips, {os.path.getsize(path)/1024:.0f} KB -> {path}")
print(f"new characters sent to ElevenLabs: {new}")
