# Python Basics

A beginner course inspired by the step-by-step format of [DB Basics](https://tom-klashed.github.io/dbbasics/), with original Python lessons and exercises.

**Learn here: https://snowwulf96.github.io/python-basics/**

[Explore every course in the learning hub](https://snowwulf96.github.io/data-learning-hub/).

34 lessons across eleven modules: first steps, values, decisions, collections, loops, functions, everyday Python, three small projects, file automation, database automation, and reliable scripting. The extension covers pathlib batches, CSV, JSON, SQLite connections, bound SQL parameters, transactions, argparse, diagnostics, and safe defaults. Each lesson includes a runnable example, a walkthrough, a checked challenge, hints, a worked solution, and a quiz. There is also a playground, searchable cheat sheet, and downloadable code.

Each lesson links to optional concept guides with concrete examples and official further reading. The searchable cheat sheet contains 39 guides, including floor division, remainders, powers, quotation marks, f-strings, indexes, slices, method calls, chaining, returned values, and nested calls.

## Learn

Start at **The course**. Run an example, change it, then open **Your turn**. Use **Check my work** and answer the quick question to complete the lesson. You can navigate freely without completing earlier lessons.

Progress and challenge drafts are stored in localStorage on this browser only. There is no account, server database, or cross-device sync. Clearing browser data clears progress. Download code you want to keep. Browser Python uses a pinned Pyodide 0.27.7 runtime from jsDelivr; the first run needs internet and downloads several megabytes. Stop terminates the worker, and execution is limited to 15 seconds. The main interface remains responsive.

`input()` consumes lines from **Program input**. Python runs in a fresh namespace and temporary working folder for each run. Practice files are not saved to your computer and are discarded after the run. Standard-library exercises work; installing arbitrary third-party packages is outside this course's runner. This is an educational execution environment, not a security boundary for untrusted code. Do not paste secrets or run code you do not understand.

Output echoes each supplied input line after its prompt. The conversion exercise displays `Kilometers: 2.5`, followed by `2500.0` on the next line. The prompt comes from input(); the result comes from print().

## Develop

Use Node.js 22 or later and Python 3 for the curriculum checks. There are no npm dependencies.

```sh
npm run dev
npm test
npm run test:python
npm run build
```

Open the printed local URL, normally http://127.0.0.1:4173. Serve over HTTP rather than opening index.html as a file. The build copies the public assets into `dist/`. Hash routes and relative assets work under the GitHub Pages repository path.

Lesson content is in `curriculum.js` and its imported lesson files. Concept guides are in `concepts.js`. Site metadata is in `course.js`. Exercise checks use Python assertions against the learner's namespace and captured output. They provide teaching feedback, not proof that every possible implementation is correct. `test:python` runs every example and solution and ensures every unfinished starter fails its checks. Node tests cover progress validation, curriculum routes, asset imports, and worker lifecycle.

## Deploy

The GitHub Actions workflow tests and builds on pull requests and pushes. Pushes to `main` deploy to GitHub Pages. Set **Settings → Pages → Source** to **GitHub Actions**. Pull requests do not publish.

Official learning references: [Python beginner guide](https://www.python.org/about/gettingstarted/), [Python tutorial](https://docs.python.org/3/tutorial/), [standard library](https://docs.python.org/3/library/), and [Pyodide](https://pyodide.org/en/0.27.7/).
