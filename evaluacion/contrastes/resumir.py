"""Verify the stored runs and build the bilingual demo's read-only dataset."""
import csv
import json
from pathlib import Path
from statistics import median
from comparar import MODELS, PROMPTS

HERE = Path(__file__).resolve().parent


def read_cases(name):
    return json.loads((HERE / name).read_text(encoding="utf-8"))


def summarize(cases, files):
    inputs = {x["id"]: x for x in cases}
    assert len(inputs) == len(cases) == len({x["consulta"] for x in cases})
    assert all(len(set(c["opciones"])) == 3 and c["esperada"] in range(4) for c in cases)
    runs = {(m, p): {} for m in MODELS for p in PROMPTS}
    for path in files:
        with (HERE / path).open(encoding="utf-8") as file:
            for row in csv.DictReader(file):
                run = runs[row["modelo"], row["prompt"]]
                i, value, ms = (int(row[k]) for k in ("caso", "elegida", "ms"))
                assert i not in run and value in range(-1, 4) and ms >= 0
                assert int(row["esperada"]) == inputs[i]["esperada"]
                run[i] = value, ms
    data = []
    for (model, prompt), run in runs.items():
        assert run.keys() == inputs.keys()

        def score(ids):
            return sum(run[i][0] == inputs[i]["esperada"] for i in ids)

        support = [i for i in inputs if inputs[i]["esperada"]]
        other = [i for i in inputs if not inputs[i]["esperada"]]
        quoted = [i for i in inputs if inputs[i]["cita"]]
        result = dict(model=model, prompt=prompt, total=score(inputs), support=score(support),
                      other=score(other), quoted=score(quoted), missed=sum(run[i][0] == 0 for i in support),
                      ms=median(t for _, t in run.values()))
        print(*result.values())
        data.append(dict(**result, choices=[run[i][0] for i in inputs]))
    return dict(cases=cases, runs=data)


if __name__ == "__main__":
    initial, fresh = read_cases("casos.json"), read_cases("nuevos.json")
    assert [x["id"] for x in initial + fresh] == list(range(1, 121))
    assert not {x["consulta"] for x in initial} & {x["consulta"] for x in fresh}
    report = [summarize(initial, ["resultados.csv", "revision.csv"]),
              summarize(fresh, ["nuevos.csv"])]
    js = "const report = " + json.dumps(report, ensure_ascii=False, indent=1) + ";\n"
    (HERE.parent.parent / "docs" / "datos.js").write_text(js, encoding="utf-8", newline="\n")
