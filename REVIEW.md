# Adversarial review

34 lessons, 39 optional concept guides, 147 execution checks, and 10 engine/metadata tests passed. The current counts and source hashes are recorded in [verification.json](verification.json).

## Findings addressed

- Related string methods are taught together in one useful lesson. F-strings and indexes/slices get focused explanations; individual method calls do not get separate lessons.
- Linked guides explain floor division, negative flooring, remainders, powers, quotes, expressions, indexes, method receivers, arguments, returned values, chaining, mutation, and nested calls using course examples and primary Python documentation.
- Input is echoed after its prompt. The conversion exercise shows Kilometers: 2.5, then 2500.0 on the next line. The prompt comes from input(); the result comes from print(). UTF-8 output is decoded across split writes.
- Visiting a guide and returning preserves the exercise mode, edited code, program input, and displayed output. Definitions remain optional rather than expanding into the lesson.
- Validators receive the actual learner source. Boundary checks rerun programs with alternate inputs. Runnable wrong programs include hardcoded method results and an incorrect slice stop.
- Quizzes and completion preserve editor output. Editing code invalidates a previous pass. Storage validates malformed JSON, stale IDs, duplicates, and unsuitable values.
- Skip navigation focuses the current content. Worker cancellation, timeout, concurrent requests, and stale messages are checked. SQLite is loaded explicitly and temporary data is cleared between runs.

## Verification scope

All 34 examples and 34 solutions execute under pinned Pyodide 0.27.7, and all 34 unfinished starters are rejected. Five authored runnable wrong programs are rejected. The 26 standalone reference programs execute. Fourteen guide programs produce exactly the displayed output. Together these are 147 curriculum checks. Ten Node tests cover execution lifecycle, input/output handling, storage, metadata, and guide links.

Browser review covers all lesson and guide routes, mobile layout, linked guide returns with edited code/output, a correct practice run, and the input prompt display. Publication evidence and the wider role review are in the [central review](https://github.com/SnowWulf96/data-learning-hub/blob/main/REVIEW.md).

## Limits

Exercise checks establish the stated teaching contracts, not correctness of arbitrary Python. Progress stays in this browser and does not sync. The runtime download needs internet. The runner is educational and is not a security boundary for untrusted code. No external cloud or directory administration was executed.
