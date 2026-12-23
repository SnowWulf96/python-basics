# Adversarial review

Reviewed the course content, answer validators, code execution lifecycle, saved progress, navigation, accessibility, and GitHub Pages deployment.

## Findings addressed

- Practice checks referenced `__source__` without the worker supplying it. The worker now supplies the actual learner source, including for AST checks.
- A solution could pass some decision exercises by matching only the supplied example. Temperature, height, and delivery-rule checks now rerun the actual program at boundary and alternate values.
- Answering a quiz or completing a lesson rebuilt the entire editor and cleared visible output. Those actions now update their own controls and preserve the workbench.
- The skip link changed the hash to a nonexistent route. It now focuses the current main content without changing routes.
- Old worker events could affect a replacement worker. Events are now accepted only from the current worker, with matching request identifiers.
- Browser storage may contain invalid JSON, stale lesson IDs, duplicate entries, or unsuitable field types. Progress is validated and storage failure leaves the course usable with a visible notice.
- Infinite loops need a usable escape. Python runs in a separate worker; Stop terminates it, and execution has a 15-second timeout after loading.
- sqlite3 is packaged separately in the pinned browser runtime. It is loaded explicitly for SQL or SQLite examples, and connections are closed between runs.
- GitHub Actions emitted deprecated-runtime warnings. Official current action releases were checked and the workflow was updated.

## Verification

- Node tests cover curriculum routes, asset imports, malformed storage, persistence, completion ordering, concurrent-run rejection, cancellation, and stale messages.
- Every one of 32 examples and 32 worked solutions runs successfully in pinned Pyodide 0.27.7; all 32 unfinished starters fail their checks.
- Three deliberately wrong but runnable programs are rejected: an incorrect temperature boundary, an incorrect height boundary, and a delivery rule that always grants free delivery. All 26 reference programs also execute. The original release recorded 125 execution checks.
- The automation extension covers explicit paths, CSV/JSON, SQLite connection lifetimes, bound parameters, transactions, command-line arguments, diagnostics, and safe defaults. The final library run includes all eight extension lessons and packages their imported source file.
- Live browser checks covered example output, rejection of an unfinished challenge, acceptance of a correct answer, quiz gating, lesson completion, and persistence after reload.
- Additional live checks covered Stop and subsequent execution, mobile layout, and the companion course's SQL execution and mobile lesson navigation.
- GitHub's native checks and Pages publication were verified. An initial account-level billing restriction was resolved by a successful retry; no paid services were enabled.

## Limits

Exercise validators teach and catch common mistakes; they are not proof of correctness for arbitrary Python. Progress is browser-local. Runtime loading needs internet. The exercises run in an educational environment rather than a security sandbox. Desktop and mobile browser checks should be repeated after substantial UI changes.

## Beginner clarity and input display

All 32 lessons have linked prerequisite explanations and official further reading. The glossary contains 39 concepts, with 14 additional Python programs whose displayed outputs are checked exactly, including negative floor division, remainder, string interpolation, indexing, method calls, chaining, and input conversion. The current run passed 139 execution checks and seven Node tests.

The runner uses UTF-8 write handlers and echoes supplied input after its prompt. Regression checks cover prompt/input/result order, empty input lines, split Unicode output, and actual pinned Pyodide output. Browser verification confirmed the conversion challenge passes, the prompt and result appear on separate lines, and glossary search finds chaining.
