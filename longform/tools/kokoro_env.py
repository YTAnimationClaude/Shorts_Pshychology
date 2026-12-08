"""Import this before `kokoro`: it makes the free voice start reliably in any checkout.

    from kokoro_env import prepare; prepare()

1. Hugging Face downloads over plain HTTPS (the xet transport is blocked by the cloud proxy).
2. espeak-ng (Kokoro's fallback pronouncer) keeps its data path in a 160-byte buffer. In a deep
   checkout (a worktree, a temp directory) the path inside .venv is longer than that, espeak fails
   to find its data, prints a misleading "phontab" line and exits the process with no traceback.
   When the path is too long, the data is copied once to a short path under ~/.cache and used from
   there. (A symlink is not enough: the phonemizer resolves it back to the long path.)
"""
import hashlib, os, shutil
from pathlib import Path

LIMIT = 140


def prepare():
    os.environ.setdefault("HF_HUB_DISABLE_XET", "1")
    import espeakng_loader
    data = os.path.realpath(espeakng_loader.get_data_path())
    if len(data) <= LIMIT:
        return data
    short = Path.home() / ".cache" / "lb-espeak" / hashlib.sha1(data.encode()).hexdigest()[:10]
    if not (short / "phontab").exists():
        short.parent.mkdir(parents=True, exist_ok=True)
        shutil.copytree(data, short, dirs_exist_ok=True)
    if len(str(short)) > LIMIT:
        raise RuntimeError(f"espeak-ng data path is too long even under the home directory ({short}); clone the repository to a shorter path")
    espeakng_loader.get_data_path = lambda: str(short)
    return str(short)
