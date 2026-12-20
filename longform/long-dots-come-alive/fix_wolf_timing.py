"""After the paid take: the ElevenLabs alignment for the request holding w1-w3 came back as one token, so tts.py timed
those words proportionally and put the w2/w3 boundary about 4 s late ("The hunt is gone" is spoken inside what it
called w2). The audio itself is right. This re-times only those three beats' words from a Whisper transcript of
build/voice.wav and rewrites captions.srt the way tts.py does. Run after any re-run of tts.py:
    LF_VIDEO=long-dots-come-alive ../.venv/bin/python long-dots-come-alive/fix_wolf_timing.py   (from longform/)"""
import json, re, sys
from pathlib import Path
import numpy as np, soundfile as sf
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from tts import srt_time
B = Path(__file__).resolve().parent / "build"
T = json.loads((B / "timing.json").read_text())
ids = ["w1", "w2", "w3"]
beats = [b for b in T["beats"] if b["id"] in ids]
t0 = beats[0]["start"] - 0.6; t1 = beats[-1]["end"] + 1.0
y, sr = sf.read(B / "voice.wav", dtype="float32")
if y.ndim > 1: y = y.mean(1)
seg = y[int(t0 * sr):int(t1 * sr)]
idx = np.round(np.arange(0, len(seg), sr / 16000)).astype(int); idx = idx[idx < len(seg)]
from faster_whisper import WhisperModel
segs, _ = WhisperModel("small.en", device="cpu", compute_type="int8").transcribe(seg[idx], beam_size=5, word_timestamps=True)
heard = [(w.word.strip(), t0 + w.start, t0 + w.end) for s in segs for w in s.words]
words = [w for b in beats for w in b["words"]]
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
heard = [h for h in heard if norm(h[0])]
heard = [h for h in heard if h[1] < beats[-1]["end"] + 0.4]          # drop the next chapter's first words
assert len(heard) == len(words), (len(heard), len(words), [h[0] for h in heard][-6:])
for w, h in zip(words, heard):
    w["s"], w["e"] = round(h[1], 3), round(h[2], 3)
for b in beats: b["start"], b["end"] = b["words"][0]["s"], b["words"][-1]["e"]
(B / "timing.json").write_text(json.dumps(T, indent=1))
cues = []
for b in T["beats"]:
    ws = b["words"]; cur = []
    for k, w in enumerate(ws):
        cur.append(w); chars = sum(len(x["w"]) + 1 for x in cur)
        if k == len(ws) - 1 or (chars > 38 and re.search(r"[,;:—.?!]", w["p"])) or chars > 64:
            cues.append((cur[0]["s"], cur[-1]["e"], " ".join(x["w"] + x["p"] for x in cur))); cur = []
with open(B / "captions.srt", "w") as f:
    for i, (s, e, txt) in enumerate(cues):
        e = min(e + 0.25, cues[i + 1][0] - 0.02) if i + 1 < len(cues) else e + 0.25
        f.write(f"{i + 1}\n{srt_time(s)} --> {srt_time(max(e, s + 0.3))}\n{txt}\n\n")
for b in beats: print(b["id"], b["start"], b["end"], [(w["w"], w["s"]) for w in b["words"]][:3], "...", [(w["w"], w["s"]) for w in b["words"]][-2:])
