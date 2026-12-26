"""Record every speakable text with Gemini text-to-speech and pack the clips per level.

Usage: python make_audio.py texts.json VOICE out_dir        (VOICE e.g. Charon; needs numpy and ffmpeg)
Writes out_dir/audio-a0.js, audio-a1.js, ... : window.AUDIO_PACKS["A1"] = {"text": "<base64 mp3>"}

The API key is read from GEMINI_API_KEY. Never write it into this repository.
The free plan allows few speech requests a day, so many texts go into each request. The audio is cut at every pause, the pieces are transcribed by another Gemini model and matched
back to the texts; a clip that does not fit its text is not saved. Nothing is generated twice: clips are reused from the audio-*.js files in
out_dir (commit them) and from .audio-cache/ (which also keeps the uncut audio of each request).
"""
import base64, concurrent.futures, difflib, glob, hashlib, http.client, io, json, os, re, subprocess, sys, time, urllib.error, urllib.request, wave
import numpy as np

MODEL = "gemini-3.8-flash-tts"
CHECK_MODELS = ["gemini-flash-lite-latest", "gemini-flash-latest", "gemini-3.5-flash", "gemini-3.5-flash-lite"]
BATCH = 80  # texts per speech request


class ApiError(Exception):
    def __init__(self, code, message):
        super().__init__(f"Gemini {code}: {message}")
        self.code = code


def post(model, body, timeout=580):
    req = urllib.request.Request(
        f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
        data=json.dumps(body).encode(),
        headers={"x-goog-api-key": os.environ["GEMINI_API_KEY"], "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        raise ApiError(e.code, e.read().decode(errors="replace")[:1500])
    except (OSError, http.client.HTTPException) as e:
        raise ApiError(0, str(e))


def speak(texts, voice):
    """One request for many texts; returns WAV bytes."""
    script = "\n\n[long pause]\n\n".join(t if t[-1] in ".!?…" else t + "." for t in texts)
    body = {"contents": [{"parts": [{"text": script}]}], "generationConfig": {
        "responseModalities": ["AUDIO"],
        "speechConfig": {"languageCode": "de-DE", "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
    for attempt in range(5):
        try:
            c = post(MODEL, body)["candidates"][0]
            break
        except ApiError as e:
            if e.code not in (500, 502, 503) or attempt == 4:
                sys.exit(str(e))
            time.sleep(30)
    if c.get("finishReason") != "STOP":
        sys.exit(f"speech request ended with {c.get('finishReason')}")
    return base64.b64decode(c["content"]["parts"][0]["inlineData"]["data"])


def pieces(wav):
    """Cut at every pause. Returns (samples, rate, [(first sample, end sample), ...])."""
    w = wave.open(io.BytesIO(wav))
    sr = w.getframerate()
    pcm = np.frombuffer(w.readframes(w.getnframes()), np.int16)
    n = sr // 100  # 10 ms
    x = pcm[: len(pcm) // n * n].reshape(-1, n).astype(float) / 32768
    idx = np.flatnonzero(np.sqrt((x ** 2).mean(1)) >= 0.01)
    gaps = [(a + 1, b) for a, b in zip(idx[:-1], idx[1:]) if b - a - 1 >= 25]
    starts = [idx[0]] + [b for _, b in gaps]
    ends = [a for a, _ in gaps] + [idx[-1] + 1]
    return pcm, sr, [(s * n, e * n) for s, e in zip(starts, ends)]


def cut(pcm, sr, start, end):
    return mp3(pcm[max(0, start - int(.08 * sr)): end + int(.18 * sr)], sr)


def align(texts, heard):
    """Give each text the run of neighbouring pieces whose transcript fits it best (a sentence can have pauses).
    Returns [(first piece, end piece, similarity), ...] in text order."""
    N, M = len(texts), len(heard)
    best = np.full((N + 1, M + 1), -np.inf)
    best[0] = 0  # pieces before the first text are ignored
    back = {}
    for i in range(1, N + 1):
        want = norm(texts[i - 1])
        for j in range(1, M + 1):
            best[i, j], back[i, j] = best[i, j - 1], None  # piece j-1 belongs to no text
            for k in range(j - 1, max(-1, j - 13), -1):
                got = norm(" ".join(heard[k:j]))
                ratio = difflib.SequenceMatcher(None, want, got, autojunk=False).ratio()
                score = best[i - 1, k] + ratio * (len(want) + 4)
                if score > best[i, j]:
                    best[i, j], back[i, j] = score, (k, ratio)
    out, i, j = [None] * N, N, M
    while i:
        if j == 0:
            sys.exit("fewer pieces of audio than texts")
        if back[i, j] is None:
            j -= 1
            continue
        k, ratio = back[i, j]
        out[i - 1] = (k, j, ratio)
        i, j = i - 1, k
    return out


def mp3(pcm, sr):
    return subprocess.run(["ffmpeg", "-v", "error", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "-",
                           "-b:a", "48k", "-f", "mp3", "-"], input=pcm.tobytes(), capture_output=True, check=True).stdout


def transcribe(clip):
    """One clip per request, so a transcript can never land on the wrong clip. Answers are cached."""
    path = os.path.join(".audio-cache", "heard", hashlib.sha256(clip).hexdigest() + ".txt")
    if os.path.exists(path):
        return open(path, encoding="utf-8").read()
    body = {"contents": [{"parts": [
        {"text": "Transcribe this German audio verbatim. Write numbers as words. Reply with the spoken words only; "
                 "if there is no speech, reply with a single hyphen."},
        {"inlineData": {"mimeType": "audio/mp3", "data": base64.b64encode(clip).decode()}}]}],
        "generationConfig": {"temperature": 0}}
    for attempt in range(20):
        try:
            r = post(CHECK_MODELS[attempt % len(CHECK_MODELS)], body, timeout=60)
            text = "".join(p.get("text", "") for p in r["candidates"][0]["content"]["parts"]).strip()
            break
        except (ApiError, KeyError) as e:
            if attempt == 19:
                sys.exit(f"could not check the clips ({e}); run again later, the audio is kept in .audio-cache/")
            time.sleep(min(60, 3 * attempt))
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)
    return text


ONES = "null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn".split()
TENS = "zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig".split()


def words(m):
    v = int(m[0])
    if v < 20:
        return ONES[v]
    if v > 99:
        return "hundert" if v == 100 else m[0]
    one = "" if v % 10 == 0 else ("ein" if v % 10 == 1 else ONES[v % 10]) + "und"
    return one + TENS[v // 10 - 2]


def norm(t):
    t = re.sub(r"(\d+)[,.](\d\d)\s*€", r"\1 Euro \2", t)
    return re.sub(r"[^a-zäöüß0-9]", "", re.sub(r"\d+", words, t).lower())


def main():
    texts_path, voice, out_dir = sys.argv[1:4]
    texts = json.load(open(texts_path, encoding="utf-8"))
    cache = os.path.join(".audio-cache", "gemini")
    os.makedirs(out_dir, exist_ok=True)
    os.makedirs(cache, exist_ok=True)
    stamp = "ayar:" + hashlib.sha256(json.dumps([MODEL, voice, "de-DE", "mp3-48k"]).encode()).hexdigest()[:16]
    clips = {}
    for path in glob.glob(os.path.join(out_dir, "audio-*.js")):
        with open(path, encoding="utf-8") as f:
            js = f.read()
        if stamp in js:
            pack = json.loads(re.search(r'^window\.AUDIO_PACKS\["\w+"\] = (.*);$', js, re.M)[1])
            clips.update({t: base64.b64decode(v) for t, v in pack.items()})

    def cached(text):
        return os.path.join(cache, hashlib.sha256((stamp + text).encode()).hexdigest() + ".mp3")

    every = list(dict.fromkeys(t for items in texts.values() for t in items))
    for t in every:
        if t not in clips and os.path.exists(cached(t)):
            clips[t] = open(cached(t), "rb").read()
    todo = [t for t in every if t not in clips]
    print(f"{len(every)} texts, {len(todo)} to record")

    for at in range(0, len(todo), BATCH):
        batch = todo[at:at + BATCH]
        raw = os.path.join(cache, "batch-" + hashlib.sha256((stamp + "\n".join(batch)).encode()).hexdigest()[:16] + ".wav")
        if not os.path.exists(raw):
            audio = speak(batch, voice)
            with open(raw, "wb") as f:
                f.write(audio)
        pcm, sr, spans = pieces(open(raw, "rb").read())
        with concurrent.futures.ThreadPoolExecutor(4) as pool:
            heard = list(pool.map(transcribe, [cut(pcm, sr, *p) for p in spans]))
        bad = []
        for t, (k, j, ratio) in zip(batch, align(batch, heard)):
            said = " ".join(heard[k:j])
            if norm(t) != norm(said):
                print(f"  please listen: {t!r} heard as {said!r}")
            if ratio < 0.6:
                bad.append(t)
                continue
            data = cut(pcm, sr, spans[k][0], spans[j - 1][1])
            with open(cached(t), "wb") as f:
                f.write(data)
            clips[t] = data
        if bad:
            sys.exit(f"these texts do not fit their audio and were not saved: {bad} (audio: {raw})")
        print(f"recorded {at + len(batch)}/{len(todo)}")

    for level, items in texts.items():
        pack = {t: base64.b64encode(clips[t]).decode() for t in items}
        js = ("/* Ses kayıtları: Google Gemini TTS. Otomatik üretildi (make_audio.py); elle düzenleme. " + stamp + " */\n"
              "window.AUDIO_PACKS = window.AUDIO_PACKS || {};\n"
              f"window.AUDIO_PACKS[{json.dumps(level)}] = " + json.dumps(pack, ensure_ascii=False, separators=(",", ":")) + ";\n")
        path = os.path.join(out_dir, f"audio-{level.lower()}.js")
        with open(path, "w", encoding="utf-8") as f:
            f.write(js)
        print(f"{level}: {len(pack)} clips, {os.path.getsize(path) / 1024:.0f} KB -> {path}")


if __name__ == "__main__":
    main()
