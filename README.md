# TWD tutorial

The app for the [TWD tutorial](https://twd.dev/tutorial/): a small order manager that you test from the browser, step by step.

## Run it

You need Node.js 22.18 or later.

```sh
npm install
npm run serve:dev
```

Open http://localhost:5173. `serve:dev` starts the app and an API with sample data. The API keeps the data in memory, so restart it to get the original orders back.

## Follow the lessons

Each tag is the starting point of a lesson, and the next tag has the solution.

| Tag | Lesson |
| --- | --- |
| `01-install` | Install TWD and meet the sidebar |
| `02-first-test` | Find, check and interact |
| `03-headless` | Run the tests in the terminal |
| `04-api-mocking` | Mock the API |
| `05-linting` | Catch mistakes with twd-lint |
| `06-coverage` | Measure code coverage |
| `07-ci` | Run the tests in GitHub Actions |
| `08-record-pr` | Review a pull request with video |
| `09-module-mocking` | Test authentication by mocking a module |
| `10-component-mocking` | Replace a heavy component |
| `11-memory` | Find a memory leak |
| `12-ai` | Work with an AI agent |
| `finished` | Everything together, the same as `main` |

```sh
git checkout 01-install
npm install
```

To see what a lesson changes, compare its tag with the next one:

```sh
git diff 02-first-test 03-headless
```

## For maintainers

`main` has one commit per lesson and nothing else. To fix a lesson, edit its commit with an interactive rebase and run `./scripts/retag.sh`, which moves the tags.
