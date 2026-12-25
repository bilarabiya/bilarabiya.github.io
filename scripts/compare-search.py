import json
import os
import subprocess
import sys
import tempfile

path, *programs = sys.argv[1:]
cases = [json.loads(line) for line in open(path, encoding="utf-8")]
cases = [case for case in cases if "forgiving" in case["modes"] and case["query"].strip() and "\n" not in case["text"] + case["query"]]
picks = {"fzf", "qatf"}
quiet = {**os.environ, "FZF_DEFAULT_OPTS": ""}


def finds(program, query, text):
    name = os.path.basename(program)
    if name in picks:
        return bool(subprocess.run([program, "--filter", query], input=text + "\n", text=True, capture_output=True, env=quiet).stdout)
    with tempfile.NamedTemporaryFile("w", encoding="utf-8", suffix=".txt") as file:
        file.write(text + "\n")
        file.flush()
        options = [] if name == "yusr" else ["-F", "-i"]
        return subprocess.run([program, *options, "--", query, file.name], capture_output=True).returncode == 0


wanted = [case for case in cases if case["matches"]]
others = [case for case in cases if not case["matches"]]
for program in programs:
    found = sum(finds(program, case["query"], case["text"]) for case in wanted)
    silent = sum(not finds(program, case["query"], case["text"]) for case in others)
    print(f"{program}: found {found} of {len(wanted)}, rightly silent {silent} of {len(others)}")
