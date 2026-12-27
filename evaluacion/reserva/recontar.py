"""Recount the recorded output of RC15. No APK, model or network required."""
from collections import Counter
import csv
from pathlib import Path

root = Path(__file__).parent
sample = (root / "casos.txt").read_text(encoding="utf-8-sig").splitlines()
with (root / "resultados.csv").open(newline="", encoding="utf-8") as file:
    rows = list(csv.DictReader(file))
if len(rows) != 50 or len(set(sample)) != 50 or len(sample) != len(rows):
    raise ValueError("Se esperaban 50 casos distintos")

counts = Counter()
for i, (line, row) in enumerate(zip(sample, rows), 1):
    expected, query = line.split("|", 1)
    if (str(i), query, expected) != (row["id"], row["consulta"], row["esperada"]):
        raise ValueError(f"El caso {i} no coincide con la lista inicial")
    found, options = row["abierta"], row["opciones"].split()
    if found:
        result = "directa" if expected == found else "otra"
    elif options:
        result = "entre varias" if expected in options else "otras opciones"
    else:
        result = "sin guía"
    counts[result] += 1
    if result != "directa":
        print(f"{i:02}  {expected} -> {found or ', '.join(options) or '—'}")
print(dict(counts))
