import json
from pathlib import Path

def load():
    path = Path(__file__).resolve().parents[1] / 'web/js/data/mushaf-layout.js'
    return json.loads(path.read_text(encoding='utf8').split('window.MUSHAF_LAYOUT=', 1)[1].strip().rstrip(';'))
