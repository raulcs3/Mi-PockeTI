"""Count recorded routing decisions. Python 3.9+, standard library only."""
import csv
from collections import Counter
from pathlib import Path


def outcome(row, version):
    expected = row["esperada"]
    direct = row["rc" + version]
    choices = row["opciones" + version].split()
    if not expected or (direct and choices):
        raise ValueError(f"Check batch {row['lote']}, row {row['caso']}")
    if direct == expected:
        return "direct"
    return "choice" if expected in choices else "miss"


def main():
    with Path(__file__).with_name("llamadas.csv").open(encoding="utf-8", newline="") as src:
        rows = list(csv.DictReader(src))
    if len({r["consulta"] for r in rows}) != len(rows):
        raise ValueError("Duplicate input")
    if len(rows) != 150 or Counter(r["lote"] for r in rows) != {"1": 50, "2": 50, "3": 50}:
        raise ValueError("Expected three batches of 50 calls")
    print("version  batch  direct  choice  miss")
    for version in ("14", "15"):
        for batch in ("1", "2", "3", "all"):
            counts = Counter(outcome(r, version) for r in rows
                             if batch == "all" or r["lote"] == batch)
            print(f"RC{version}     {batch:>3}     {counts['direct']:>3}     {counts['choice']:>3}    {counts['miss']:>3}")


if __name__ == "__main__":
    main()
