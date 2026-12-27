# Mi PockeTI

[Español](README.md) · [Raúl Corral Sánchez](https://github.com/raulcs3) · Android and Windows · RC15

**A pocket guide for handling IT support calls.**

[![Mi PockeTI on mobile, showing guided checks, case history and tools](capturas/portada-en.png)](https://raulcs3.github.io/Mi-PockeTI/en.html)

[**Describe a support issue**](https://raulcs3.github.io/Mi-PockeTI/en.html) · [Watch the 28-second walkthrough](https://raulcs3.github.io/Mi-PockeTI/en.html#video) · [Compare prompts](https://raulcs3.github.io/Mi-PockeTI/pruebas.html?lang=en)

## Why I built it

When someone calls because a document won’t save, asking whether they have write permissions on a network drive probably won’t help. I’d start with **“What message do you see when you try to save?”**

I wanted a guide on my phone that kept two things separate. What can I ask the caller in plain language? What should I check myself in Windows, and where does my responsibility as a Tier 1 technician end?

An early version actually told me to ask a caller whether the server was reachable. That was my job. It helped me see where the guide needed to change.

## Try it in a minute

In the [demo](https://raulcs3.github.io/Mi-PockeTI/en.html), type “I can’t save the quote”. Then add “I get access denied”. The first step changes because we already know what the warning says.

Use a fictional example or pick one of the five calls. The demo has its own small set of [rules](docs/reglas.js) with [20 tests](evaluacion/demo.test.cjs), runs in your browser and doesn’t connect to Qwen. Reload to clear your answers.

| What the caller says | What I’d check |
| --- | --- |
| [“The folder opens, but I can’t save.”](https://raulcs3.github.io/Mi-PockeTI/en.html#save) | If the caller only has a temporary copy, I keep the case open. |
| [“I get an error when I unzip the file.”](https://raulcs3.github.io/Mi-PockeTI/en.html#zip) | Before trying anything, I find out whether they expected the file and can verify its source. |
| [“It worked yesterday. Now I get access denied.”](https://raulcs3.github.io/Mi-PockeTI/en.html#folder) | We already know it worked before. I’d check the shortcut. |
| [“I can’t find an email from yesterday.”](https://raulcs3.github.io/Mi-PockeTI/en.html#mail) | If it shows up in webmail, I’d check where Outlook is searching. |
| [“My second monitor is blank.”](https://raulcs3.github.io/Mi-PockeTI/en.html#screen) | I first ask whether they can see anything on either display. |

## Picking up where I left off

I don’t want callers to repeat their whole story if we get cut off. The app lets me save my progress, look up a previous fix and prepare a summary for the company’s ticketing system.

| A check for me | Open and resolved cases | Disk space |
| :---: | :---: | :---: |
| <img src="capturas/zip-en.png" width="226" alt="Checking where a ZIP file is being extracted"> | <img src="capturas/cases-en.png" width="226" alt="Open and resolved support cases"> | <img src="capturas/disk-en.png" width="226" alt="12 GB free on a 500 GB drive"> |

The [tools](capturas/tools-en.png) also help me put numbers in context. If someone says they have 12 GB left, I can see what fraction of their drive that represents. These are screenshots of the mobile interface in Chrome with test data.

## How it works

![Offline guides and history on Android. On Windows, Qwen can suggest a check that the app validates. The technician decides.](capturas/arquitectura-en.svg)

- **On the phone**, local rules match a description against 215 guides. When several could fit, I can choose. Each answer determines the next step. This works offline with my PC switched off.
- **On Windows**, I can use Ollama and Qwen to pick a check from a list. The app validates the choice and displays the guide’s wording. The model cannot execute commands on a caller’s PC.
- **Before closing**, I ask if the caller can complete the original task. If we need permission or a handoff, the summary records what we’ve already tried.

## Two tests that changed the project

### 1. Did the right guide open?

“None of the computers at the clinic have internet access” used to open the dental software guide. The word *clinic* carried too much weight.

I ran the same 150 Spanish descriptions through two versions. RC14 opened the expected guide directly in **117** cases. After fixing mistakes, RC15 got **147** direct matches and offered a choice in the other three. I used these examples to tune the rules.

**What about new calls?** I wrote down the expected guide for [50 fresh cases](evaluacion/reserva/README.en.md) before testing. **39** opened the expected guide, ten opened another one and one had no suggestion. One caller had already scanned a document and wanted to find the file. The app pointed to the scanner instead.

Both tests measure the first step. Real-world resolution rates are still unknown.

[Compare versions](https://raulcs3.github.io/Mi-PockeTI/en.html#resultados) · [Check the 150 cases and recalculate the totals](evaluacion/rc15/README.en.md)

### 2. What happens when I give Qwen more instructions?

In the [interactive comparison](https://raulcs3.github.io/Mi-PockeTI/pruebas.html?lang=en) keep **9B** selected and switch from **Short** to **Context**, then **Criterion**. These are recorded answers from my PC.

> “Regular emails go through. When I attach the drawings, it says I’m over the limit.”

In case 5, Qwen 3.5 9B picked the attachment size check. After I added instructions, it picked “none of the above”. Revising the conditions for that answer brought the correct check back.

I compared three prompts and two models on 120 fictional Spanish queries. The 4B model with the context prompt led on the first 100 cases (90/100). The 9B model with the short prompt led on the next 20 (18/20).

[Explore 720 decisions](https://raulcs3.github.io/Mi-PockeTI/pruebas.html?lang=en) · [Read the prompts and repeat the experiment](evaluacion/contrastes/README.en.md) · [Earlier 16-case experiment](evaluacion/README.md)

## My part

I defined the support problems and how I wanted the app to guide a call. I tested it on my phone and used the awkward parts to direct the next iterations. I used Codex to help write the software, prepare tests and document the results.

**Built with** JavaScript, Python, Android WebView, Playwright, Ollama and Qwen.

This is a personal project, independent of Nubentia. I’m sharing the demo, screenshots and evaluations. The full source and APK remain private. Local procedures and permissions vary.
