"""Writes LabelDesk-complete.txt: the AI rebuild prompt, the rebuild guide and every source file
of LabelDesk in one plain-text file. Pictures and built programs are listed, not included.

  python3 scripts/backup/make_onefile.py [output.txt]

To turn the file back into the project folder:
  python3 make_onefile.py --unpack LabelDesk-complete.txt [folder]
(the same unpack code is printed near the top of the text file).
"""
import hashlib, os, subprocess, sys, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
START, END = "<<<<<<<< LABELDESK FILE: ", "<<<<<<<< LABELDESK END: "
SKIP_PREFIX = (".claude/",)                                    # editor tooling, not LabelDesk
SKIP_FILES = {"public/app/index.html",                         # built from source/designer by build.py
              "apps/mobile/package-lock.json"}                 # npm writes it again with `npm install`

UNPACK = r'''
import os, sys
src, out = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else "labeldesk")
S, E = "<<<<<<<< LABELDESK FILE: ", "<<<<<<<< LABELDESK END: "
cur, buf, n = None, [], 0
for line in open(src, encoding="utf-8", newline="").read().split("\n"):
    if cur is None and line.startswith(S): cur, buf = line[len(S):].split(" | ")[0], []
    elif cur is not None and line == E + cur:
        p = os.path.join(out, cur); os.makedirs(os.path.dirname(p) or ".", exist_ok=True)
        open(p, "w", encoding="utf-8", newline="").write("\n".join(buf)); cur = None; n += 1
    elif cur is not None: buf.append(line)
print(n, "files written to", out)
'''


def is_text(path):
    data = open(path, "rb").read()
    if b"\0" in data[:8192]: return None
    try: return data.decode("utf-8")
    except UnicodeDecodeError: return None


def build(out):
    os.chdir(ROOT)
    files = subprocess.run(["git", "ls-files"], capture_output=True, text=True, check=True).stdout.split("\n")
    files = [f for f in files if f and not f.startswith(SKIP_PREFIX) and f not in SKIP_FILES and os.path.isfile(f)]
    head = subprocess.run(["git", "log", "-1", "--format=%h %cd %s", "--date=format:%Y-%m-%d %H:%M"], capture_output=True, text=True).stdout.strip()
    text, binary = [], []
    for f in files:
        t = is_text(f)
        (text.append((f, t)) if t is not None else binary.append(f))
    W = []
    W.append("LABELDESK: COMPLETE SOURCE IN ONE FILE")
    W.append(f"Made {datetime.datetime.now().strftime('%Y-%m-%d %H:%M')} from commit {head}")
    W.append(f"{len(text)} source files inside; {len(binary)} pictures and built programs listed at the end, not included.")
    W.append("Nothing secret is in this file: secret names only, never their values.\n")
    W.append("=" * 100)
    W.append("PART 1. HOW TO USE THIS FILE\n")
    W.append("Give this whole file to Claude (or another AI assistant that can run commands) with the prompt in PART 2,")
    W.append("or unpack it yourself: save the Python code below as unpack.py and run")
    W.append("    python3 unpack.py LabelDesk-complete.txt labeldesk")
    W.append("That recreates every source file in a folder called labeldesk. Then follow PART 3 (REBUILD.md).")
    W.append("Each file below starts with a line  " + START + "path | size | sha256  and ends with  " + END + "path\n")
    W.append("---- unpack.py ----" + UNPACK + "---- end of unpack.py ----\n")
    for title, path in (("PART 2. THE REBUILD PROMPT (docs/REBUILD-PROMPT.md)", "docs/REBUILD-PROMPT.md"),
                        ("PART 3. THE REBUILD METHOD (docs/REBUILD.md)", "docs/REBUILD.md")):
        W.append("=" * 100); W.append(title + "\n"); W.append(open(path, encoding="utf-8").read())
    W.append("=" * 100)
    W.append("PART 4. LIST OF FILES\n")
    for f, t in text: W.append(f"  {f}  ({len(t.encode('utf-8')):,} bytes)")
    W.append("")
    W.append("=" * 100)
    W.append("PART 5. SOURCE FILES\n")
    for f, t in text:
        sha = hashlib.sha256(t.encode("utf-8")).hexdigest()[:16]
        W.append(f"{START}{f} | {len(t.encode('utf-8'))} bytes | sha256 {sha}")
        W.append(t)   # a final newline shows as an empty line before the END marker; unpacking restores it exactly
        W.append(END + f)
    W.append("")
    W.append("=" * 100)
    W.append("PART 6. NOT INCLUDED (pictures and built programs)\n")
    W.append("Built programs in public/download/ come from GitHub Actions ('Build apps'); icons and pictures are in the")
    W.append("GitHub repository and the weekly full zip on Google Drive. public/app/index.html is rebuilt with")
    W.append("python3 source/designer/build.py; apps/mobile/package-lock.json with npm install.\n")
    for f in binary: W.append(f"  {f}  ({os.path.getsize(f):,} bytes)")
    body = "\n".join(W) + "\n"
    open(out, "w", encoding="utf-8", newline="\n").write(body)
    return len(text), len(binary), os.path.getsize(out)


def unpack(src, dest):
    sys.argv = ["unpack.py", src, dest]; exec(compile(UNPACK, "unpack", "exec"), {"__name__": "__main__"})


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "--unpack":
        unpack(sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else "labeldesk")
    else:
        out = sys.argv[1] if len(sys.argv) > 1 else "LabelDesk-complete.txt"
        n, b, size = build(out)
        print(f"{out}: {n} source files, {b} binary files listed, {size / 1e6:.1f} MB")
