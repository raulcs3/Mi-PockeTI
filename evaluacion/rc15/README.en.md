# Which guide would you open?

[Español](README.md) · [All 150 calls](llamadas.csv) · [Back to the project](../../README.en.md)

> “None of the computers at the clinic have internet access.”

That’s case 36 in batch three. The old version opened the dental software guide. I’d want to know how many computers had lost internet access, and the caller had already told me.

I entered the same Spanish descriptions in both versions and recorded the guide that opened when I clicked **Guide my call**. I ran the web assets from each APK in Chrome offline. Qwen wasn’t involved.

| Version | Expected guide opened | Offered among choices | Wrong or missing |
| --- | ---: | ---: | ---: |
| RC14 | 117 | 3 | 30 |
| RC15 | 147 | 3 | 0 |

All three choices involved a print queue. I keep those separate because the technician still had to make a selection.

## What the numbers mean

I used three batches of 50 fictional cases. The candidate got 47 direct matches out of 50 on its first attempt at each of the last two batches. I used the errors to adjust the rules and ran the same cases again. That’s where the 147 direct matches come from.

This helps me catch regressions. Real resolution rates would require tracking what happens at the end of actual calls.

## Check the totals

Run this from the repository root with Python 3.9 or later.

```sh
python evaluacion/rc15/recontar.py
```

The [CSV](llamadas.csv) records the Spanish description, expected guide, direct match and choices for each version. Two blank output fields mean no guide or choices were offered. The script recounts stored decisions. Running the classifier again requires the private application.

For model behavior, see the [separate prompt experiment](../contrastes/README.en.md).
