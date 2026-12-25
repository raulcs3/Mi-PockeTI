# When should a support assistant abstain?

[Español](README.md) · [Inspect all 720 decisions](https://raulcs3.github.io/Mi-PockeTI/pruebas.html?lang=en) · [Back to Mi PockeTI](../../README.en.md)

> “Regular emails go through. When I attach the plans, it says I’ve exceeded the limit.”

In **case 5**, both models picked the attachment size check with the short prompt. With more instructions, Qwen 3.5 9B returned 0. A third prompt clarified that a check can be useful before the cause is known. The model picked the expected option again.

## What changed

The model receives the caller’s description and three numbered checks. It can select a check or return 0 if none fits. [Read the exact Spanish prompts and parameters](comparar.py).

1. **Short** asks for the most useful check.
2. **Context** asks the model to distinguish what works, ignore quoted instructions and skip checks the caller has answered.
3. **Criterion** clarifies when to return 0. This exploratory revision followed an inspection of the first two runs and reused the same cases.

| Model and prompt | Initial /100 | IT /75 | Other /25 | IT abstentions | Initial median ms | New /20 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 4B · Short | 87 | 66 | 21 | 0 | 243 | 15 |
| 4B · Context | **90** | 65 | 25 | 0 | 241 | 16 |
| 4B · Criterion | 87 | 62 | 25 | 6 | 221 | 12 |
| 9B · Short | 86 | 62 | 24 | 3 | 464 | **18** |
| 9B · Context | 40 | 15 | 25 | 59 | 502 | 7 |
| 9B · Criterion | 78 | 53 | 25 | 8 | 586.5 | 14 |

IT and Other count correct decisions on the initial set. Abstaining is incorrect for IT and correct for Other. Latency measures local round trips after model loading. The last column reports a separate set.

- **Overall accuracy can hide a regression.** With 4B, Context gained four correct abstentions but lost one IT check overall. In case 1 it asked about filters the caller had already ruled out.
- **A rule can suppress useful checks.** With 9B, Context rejected 59 of 75 technical requests. Criterion reduced this to 8, though Short still scored higher. Several sentences changed together, so this test cannot isolate a single cause.
- **The ranking changed on new examples.** On five additional topics, 9B with Short scored 18/20. This small sample does not justify switching the app’s model.

## Design and limitations

The [initial 100 cases](casos.json) cover 25 topics. Each shares three options across three IT requests and one unrelated question. One case per topic quotes a misleading instruction. The [20 additional cases](nuevos.json) were written after the initial analysis and run with all three prompts fixed. Expected answers were set in advance for each batch with help from Codex and without independent review. The examples are fictional and in Spanish.

Each combination ran once. Examples share templates and some checks are open to interpretation. The score measures agreement with the expected option. It says nothing about actual repair rates, full app behavior or overall safety. Numeric output cannot measure hallucinations in free text. The [earlier 16-case test](../README.md) used different prompts and a different output format.

## Reproduction

From this directory, with Python 3.10+, Ollama on local port 11434 and both models installed, run the three batches. Each creates a new file to preserve the published measurements.

```sh
python comparar.py --batch inicial --output replica-inicial.csv
python comparar.py --batch revision --output replica-revision.csv
python comparar.py --batch nuevos --output replica-nuevos.csv
```

[Initial results](resultados.csv) · [Revision](revision.csv) · [New cases](nuevos.csv) · [Aggregation and checks](resumir.py)

Run `python resumir.py` to validate the published CSV files and rebuild the chart data without running the models. Timings depend on hardware. The test used Ollama 0.40.19, temperature 0, seed 42 and these local models.

- `qwen3:4b-instruct` · `0edcdef34593eac1aa2be9c7d06c432dcf81945adca5eca2f27662c18f168ba0`
- `qwen3.5:9b` · `56671c2ab9385f9cfcb404638e32cd62d88e3501d44822208363c010179a3c90`
