# Which guide would you open first?

[Español](README.md) · [All 50 calls and results](control.csv) · [Project](../../README.en.md)

In case 11, OneDrive reported that storage was full even though the caller had over 100 GB free on the computer. The app picked the local disk guide. I expected the OneDrive quota guide.

I wrote down the expected guide for each phrase first. Playwright opened the web interface from each APK in offline Chrome and started a call. I counted only direct matches. Neither version asked me to choose between guides in this batch.

| Version | Expected guide | Different guide | No suggestion |
| --- | ---: | ---: | ---: |
| RC15 | 41 | 7 | 2 |
| RC16 | 46 | 4 | 0 |

RC16 kept all 41 matches and gained five. Four mismatches remain.

| Case | Expected | Opened |
| --- | --- | --- |
| 10 | Disk space for an app update | Windows Update |
| 11 | OneDrive quota | Local disk |
| 13 | Full mailbox | General email |
| 34 | Numeric keypad | General keyboard |

I used the [first 50 examples](../reserva/README.en.md) and a second batch to tune the rules. This third set was held out. The calls are fictional Spanish examples prepared with Codex, with no customer data or external review. The topics were already in the catalogue.

Run `python evaluacion/rc16/recontar.py` from the repository root with Python 3.9+ to recount the recorded guide IDs. The CSV uses `none` for no suggestion. Rerunning the classifier requires the private APKs. This measures initial routing, not issue resolution or [Qwen performance](../contrastes/README.en.md).
