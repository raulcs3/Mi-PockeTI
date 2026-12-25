# Mi PockeTI

[Español](README.md) · [Raúl’s profile](https://github.com/raulcs3/raulcs3/blob/main/README.en.md)

**A pocket guide for Tier 1 IT support calls.** Android and Windows · Spanish and English · An independent personal project by Raúl Corral Sánchez.

[**Try three calls in your browser →**](https://raulcs3.github.io/Mi-PockeTI/en.html)　·　[Compare two models and three prompts](https://raulcs3.github.io/Mi-PockeTI/pruebas.html?lang=en)

> “It’s only happening to me. I get ‘Access denied’ on the shared folder. It worked yesterday.”

The caller has already told us who is affected and when it last worked. Mi PockeTI helps the technician check whether the shortcut is broken or an access review is needed. The caller never needs to know what a network path is.

## A look inside

| Find an email in Outlook | Detect a second screen | Revisit a past solution |
| :---: | :---: | :---: |
| <img src="capturas/rc10-correo.png" width="236" alt="Check the whole mailbox after reviewing filters"> | <img src="capturas/rc10-monitor.png" width="236" alt="Check a missing display in Windows"> | <img src="capturas/rc9-similar.png" width="236" alt="Review a similar case during a call"> |

Mobile layouts captured in Chrome in Spanish using simulated data. The public demo includes three short, rule-based scenarios in both languages and accepts no personal information.

## How it works

- **During a call** local rules identify the symptom and suggest a clarification when needed. The interface separates questions for callers from checks for technicians.
- **After the call** the user confirms whether they can finish their task. Technicians can save progress, prepare a summary and review a previous solution if the circumstances match.
- **On Windows** an optional module uses Ollama and Qwen to pick a reference. The app validates structured output before showing the selected guide. Guided calls work offline without a PC.

## When the assistant stops helping

> “Regular emails go through. When I attach the plans, it says I’ve exceeded the limit.”

Qwen 3.5 9B picked the attachment size check. A longer prompt caused it to abstain on this case. Clarifying when it should abstain brought back the expected check.

I compared **Qwen 3 4B Instruct and Qwen 3.5 9B** on 120 fictional Spanish queries. On the first 100, 4B with the context prompt scored highest (90/100). On 20 additional examples, 9B with the short prompt came first (18/20). This warrants more testing before choosing a model.

[**Explore all 720 decisions →**](https://raulcs3.github.io/Mi-PockeTI/pruebas.html?lang=en) · [Read the method, code and error analysis](evaluacion/contrastes/README.en.md)

## Other tests

On 100 held-out fictional phrasings, 84 opened the intended guide, 7 offered the expected choices and 9 failed. After fixes, a regression suite of 500 phrasings returned 469 direct matches and 31 clarifications. These test routing. They cannot establish real-world resolution rates.

An [earlier prompt comparison in Spanish](evaluacion/README.md) scored 13/16 on a short prompt and 14/16 on a guided prompt. Both repeated a check the caller had already answered.

## My contribution

I defined the support problem, caller-friendly wording and requirements for use during calls. I tested the app on my phone and used the issues I found to guide further iterations. Development, testing and documentation were assisted by Codex.

**Tools** · JavaScript, Python, Android WebView, Playwright, Ollama and Qwen.

This repository contains the demo, screenshots and reproducible experiments. The full source and APK remain private. Support procedures require review before professional use.
