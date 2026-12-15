#!/usr/bin/env python3
"""Fail when a Python example in the docs is not valid Python.

Walks content/docs/**/*.mdx, extracts ```python fenced blocks and parses each with `ast`. Blocks
that are deliberately fragments can start with a `# fragment` comment and are skipped. This does not
run the code (no GPU, no account); it stops typos and stale syntax from shipping.
"""

import ast
import re
import sys
from pathlib import Path

FENCE = re.compile(r"^```(?:python|py)[^\n]*\n(.*?)^```", re.S | re.M)
root = Path(__file__).resolve().parents[1] / "content" / "docs"
bad = 0
total = 0
for path in sorted(root.rglob("*.mdx")):
    text = path.read_text(encoding="utf-8")
    for m in FENCE.finditer(text):
        code = m.group(1)
        if code.lstrip().startswith("# fragment"):
            continue
        total += 1
        try:
            ast.parse(code)
        except SyntaxError as e:
            bad += 1
            line = text[: m.start()].count("\n") + 2 + (e.lineno or 1) - 1
            print(f"{path.relative_to(root)}:{line}: {e.msg}")
print(f"checked {total} Python examples, {bad} invalid")
sys.exit(1 if bad else 0)
