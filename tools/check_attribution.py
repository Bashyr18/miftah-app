"""Reject Claude attribution without rewriting history or blocking ordinary mentions."""
import json
import re
import subprocess
import sys
from pathlib import Path
from urllib.request import urlopen


def git(*args):
    return subprocess.check_output(["git", *args]).decode("utf-8", "replace").strip()


def check(label, identity, message=""):
    credits = re.findall(r"(?im)^\s*(?:co[- ]?authored[- ]?by|signed-off-by|authored-by)\s*:\s*(.*)$", message)
    if any(re.search(r"(?i)\bclaude(?:code|ai|bot)?\b|@anthropic\.com\b|\+claude", s)
           for s in [identity, *credits]) or re.search(r"(?im)^.*generated (?:with|by).*\bclaude\b", message):
        raise SystemExit(f"{label}: Claude attribution blocked. Use the human contributor's identity.")


def history(ref):
    if git("rev-parse", "--is-shallow-repository") != "false":
        raise SystemExit("Fetch complete history before checking contributors.")
    fields = git("log", "-z", "--format=%H%x00%an <%ae> %cn <%ce>%x00%B", ref, "--").removesuffix("\0").split("\0")
    for i in range(0, len(fields), 3):
        check(*fields[i:i+3])
    print(f"Attribution OK for {len(fields)//3} commits")


def contributors():
    page = 1
    while True:
        url = f"https://api.github.com/repos/Bashyr18/miftah-app/contributors?per_page=100&page={page}"
        with urlopen(url, timeout=20) as response:
            rows = json.load(response)
        if not rows and page == 1:
            raise SystemExit("Cannot verify GitHub contributors")
        for row in rows:
            check("GitHub contributor", row["login"])
        if len(rows) < 100:
            return
        page += 1


if __name__ == "__main__":
    args = sys.argv[1:]
    if args[:1] == ["--message"]:
        check("Pending commit", git("var", "GIT_AUTHOR_IDENT") + " " + git("var", "GIT_COMMITTER_IDENT"),
              Path(args[1]).read_text(encoding="utf-8", errors="replace"))
    elif args == ["--push"]:
        for line in sys.stdin:
            _, oid, _, _ = line.split()
            if oid.strip("0"):
                history(oid + "^{commit}")
    elif args in ([], ["--release"]):
        history("HEAD")
        if args:
            contributors()
    else:
        raise SystemExit("Unexpected attribution check arguments")
