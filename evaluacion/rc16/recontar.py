"""Recount the recorded results. The private classifier is not needed here."""
import csv
from pathlib import Path

with Path(__file__).with_name("control.csv").open(encoding="utf-8", newline="") as src:
    rows = list(csv.DictReader(src))
if len(rows) != 50 or len({r["frase"] for r in rows}) != 50:
    raise ValueError("Se esperaban 50 frases distintas")
for version in ("rc15", "rc16"):
    misses = [r for r in rows if r[version] != r["esperada"]]
    print(version, len(rows) - len(misses), "/", len(rows))
    for row in misses:
        print(row["id"], row["esperada"], "->", row[version])
