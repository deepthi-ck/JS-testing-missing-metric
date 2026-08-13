"""Git churn via git log --numstat (pydriller optional)."""
from __future__ import annotations

import json
import subprocess
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def via_git() -> dict[str, object]:
    churn: dict[str, dict[str, int]] = defaultdict(lambda: {"commits": 0, "added": 0, "removed": 0})
    log = subprocess.run(
        ["git", "log", "--numstat", "--pretty=format:COMMIT"],
        cwd=ROOT,
        capture_output=True,
        text=True,
        check=False,
    )
    commits_seen = 0
    for line in log.stdout.splitlines():
        if line == "COMMIT":
            commits_seen += 1
            continue
        parts = line.split("\t")
        if len(parts) != 3:
            continue
        added, removed, path = parts
        if added == "-" or removed == "-":
            continue
        churn[path]["commits"] += 1
        churn[path]["added"] += int(added)
        churn[path]["removed"] += int(removed)
    top = sorted(churn.items(), key=lambda item: item[1]["commits"], reverse=True)[:15]
    return {
        "commits_analyzed": commits_seen,
        "files_touched": len(churn),
        "top_churned_files": [{"path": path, **stats} for path, stats in top],
        "engine": "git",
    }


if __name__ == "__main__":
    print(json.dumps(via_git(), indent=2))
