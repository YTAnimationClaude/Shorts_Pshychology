"""Run once after tools/tts.py --engine elevenlabs (free, cached), then fix_timing.py.
Two answers landed before their recall pause instead of after it:
 - w3/w4: beat ids w1..w5 made tts.py cut that request as a DRM word list (longest silences), so "K, F, R" came
   right after "Say them." and the 2.4 s pause after it;
 - e3/e4: no silence found between them, so they were glued and e3's 2.4 s pause landed after "Read them.".
Each move puts the answer stretch after the silence; the track length and everything outside each window stay the same.
Times measured on the energy envelope of build/voice.wav as tts.py writes it."""
import numpy as np, soundfile as sf, pathlib, json
V = pathlib.Path(__file__).parent; P = V / 'build/voice.wav'; M = V / 'build/voice_fixed.json'
MOVES = {  # name: (T1 after the question, TK before the answer, T2 end of the answer + its tail, D silence)
    'w3w4_KFR': (51.45, 51.75, 54.46, None),     # D: so that "If" stays at 57.02 (T3 = 56.87)
    'e3e4_RKT': (561.25, 561.50, 565.40, 2.40),
}
T3_W = 56.87
state = json.loads(M.read_text()) if M.exists() else {}
if state.get('size') != (P.stat().st_size) or state.get('mtime') != P.stat().st_mtime: state = {'done': state.get('done', []) if state.get('mtime') == P.stat().st_mtime else []}
a, sr = sf.read(P, dtype='float32'); info = sf.info(P); i = lambda t: int(round(t * sr))
for name, (T1, TK, T2, D) in MOVES.items():
    if name in state.get('done', []): continue
    blk = a[i(TK):i(T2)].copy(); f = int(0.01 * sr); r = np.linspace(0, 1, f, dtype=np.float32); blk[:f] *= r; blk[-f:] *= r[::-1]
    nD = (i(T3_W) - i(T1) - len(blk)) if D is None else i(D)
    T3 = i(T1) + nD + len(blk)
    a = np.concatenate([a[:i(T1)], np.zeros(nD, np.float32), blk, a[T3:]])
    state.setdefault('done', []).append(name); state['shift_' + name] = (i(T1) + nD - i(TK)) / sr
    print(name, 'answer moved by', round(state['shift_' + name], 3), 's')
sf.write(P, a, sr, subtype=info.subtype)
state['size'], state['mtime'] = P.stat().st_size, P.stat().st_mtime; M.write_text(json.dumps(state))
