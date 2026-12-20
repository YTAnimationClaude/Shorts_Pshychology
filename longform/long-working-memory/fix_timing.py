"""Run after tts.py and fix_voice.py (also re-times e4). Re-times beats w1-w5 from the paid alignment (build/elevenlabs/*.words.json,
request-relative) with offsets measured on the final voice track (whisper word starts); tts.py had fallen back to
proportional timing there (word-list cutting of ids w1..wN). Audio untouched."""
import json, pathlib
V = pathlib.Path(__file__).parent; T = V / 'build/timing.json'
t = json.loads(T.read_text()); B = {b['id']: b for b in t['beats']}
W = lambda f: json.loads((V / f'build/elevenlabs/{f}.words.json').read_text())
A, G, S = W('db01b16b1dee23f6'), W('419ee29b8f7ef6e6'), W('5dab0a5da95a9714')
G = G[:17] + [['eighty-nine', G[17][1], G[18][2]]] + G[19:]
shift = json.loads((V / 'build/voice_fixed.json').read_text())['shift_w3w4_KFR']
def put(bid, toks, off):
    b = B[bid]; assert len(toks) == len(b['words']), (bid, len(toks), len(b['words']))
    for w, (_, s, e) in zip(b['words'], toks): w['s'], w['e'] = round(s + off, 3), round(max(e, s + 0.08) + off, 3)
    b['start'], b['end'] = b['words'][0]['s'], b['words'][-1]['e']
offA = B['h1']['words'][0]['s'] - A[0][1]                 # w1 shares the h1 request: same clock as h1
put('w1', A[43:53], offA)
put('w2', G, B['w2']['start'] - G[0][1])
offS = B['w3']['start'] - S[0][1]                        # w3 starts the request
put('w3', S[0:8], offS)
b = B['w4']; kfr = [(x, s + offS + shift, e + offS + shift) for x, s, e in S[8:11]]
offR = 50.50                                              # "If ..." onwards: measured on the track (whisper "If" 56.84, rel 6.34)
rest = [(x, s + offR, e + offR) for x, s, e in S[11:33]]
put('w4', [(x, s, e) for x, s, e in kfr + rest], 0.0)
put('w5', S[33:54], offR)
# e4 "R, K, T. One more round. Read them.": word onsets measured on the energy envelope before the move, + its shift
sh = json.loads((V / 'build/voice_fixed.json').read_text())['shift_e3e4_RKT']
on = [(561.58, 561.93), (562.19, 562.60), (562.82, 563.12), (563.71, 563.90), (563.90, 564.10), (564.10, 564.36), (564.76, 564.97), (564.98, 565.16)]
b = B['e4']; assert len(b['words']) == len(on)
for w, (s0, e0) in zip(b['words'], on): w['s'], w['e'] = round(s0 + sh, 3), round(e0 + sh, 3)
b['start'], b['end'] = b['words'][0]['s'], b['words'][-1]['e']
T.write_text(json.dumps(t, indent=1)); print('re-timed w1-w5, e4')
