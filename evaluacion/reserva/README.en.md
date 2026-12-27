# What happened on 50 new calls?

[Español](README.md) · [All calls and results](resultados.csv) · [Back to Mi PockeTI](../../README.en.md)

In case 39 the caller could open every site except a supplier’s portal. No guide appeared. I would have asked whether a colleague could open the same page.

| First action in RC15 | Calls |
| --- | ---: |
| Opened the expected guide | 39 |
| Opened a different guide | 10 |
| Offered a choice | 0 |
| No suggestion | 1 |

## What I would look at first

- **46. Unexpected sign-in request.** The app chose general MFA support. I expected the specific guide for an unrecognised sign-in request. This is the first routing decision I would review.
- **1. Shared folder.** The caller could open a document and save it on the desktop. I expected the guide for saving changes in the folder, but got general folder access.
- **37. Scan location.** The scan worked. The caller needed to locate the output file, but got the scanner guide.

## Method and limits

I used the existing RC15 build. With help from Codex I wrote [50 fictional Spanish calls and their expected guides](https://github.com/raulcs3/Mi-PockeTI/blob/49fbbc897e319d3de3d4b6fda70ebed615beb1dc/evaluacion/reserva/casos.txt) and committed them before testing. The wording was new. The topics were already covered.

Playwright entered each call on the home screen of the web interface extracted from the APK in offline Chrome. It started the call and recorded the first guide ID or list of options. No Qwen. The public demo uses separate rules. A broader guide counted as a miss even if it might have been useful.

The [earlier 147/150](../rc15/README.en.md) came from examples used to tune the rules. I keep those results separate. Neither set has been independently reviewed or measures real incident resolution.

From the repository root, check row order, labels and counts with Python 3.9 or later.

```sh
python evaluacion/reserva/recontar.py
```

Rerunning classification requires the private RC15 APK. SHA-256 `1b225c11df0dbabdd3afd92476f8e1fa731b16bdd2c1123eccd3a7456971e952`.
