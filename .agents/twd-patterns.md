# TWD Project Patterns

## Project Configuration

- **Framework**: React 19 with React Router
- **Vite base path**: /
- **Dev server port**: 5173
- **App URL**: http://localhost:5173
- **Dev command**: npm run dev
- **Default branch**: main
- **Entry point**: src/main.tsx
- **Public folder**: public
- **Type-check command**: npx tsc -b
- **Test lint**: ESLint plugin (eslint.config.js)
- **Closing run**: full suite

### Runner Commands

twd-cli drives its own headless browser and starts the app with `npm run dev` (`webServer` in `twd.config.json`). A dev server that is already up is used and left running.

```bash
# Run all tests
npm run test:ci

# Run specific tests by name (matches "suite > test", case-insensitive; repeatable)
npx twd-cli run --test "shows every order"

# Only the tests this branch added or changed
npx twd-cli run --changed-since origin/main

# Lint TWD tests, applying the safe fixes (no dev server needed)
npx twd-lint --fix
```

Every run writes `.twd/report/`: `run.json` (the result), `summary.md` and `index.html`. The folder is replaced on each run.

## Standard Imports

```typescript
import { expect, screenDom, twd, userEvent } from 'twd-js'
import { afterEach, beforeEach, describe, it } from 'twd-js/runner'
```

## Standard beforeEach

```typescript
beforeEach(() => {
  twd.clearRequestMockRules()
  twd.clearComponentMocks()
  Sinon.restore() // only in files that use Sinon
})
```

## API

The pages call the API with `useQuery` and `http` from `src/lib/`. The types are in `src/orders/types.ts`.

Tests use the sample orders and the `mockOrders`, `mockOrder` and `mockNotes` helpers in `src/twd-tests/mocks/orders.ts`. Mock before `twd.visit()`. The first mock that matches a request wins, so reuse an alias to replace its answer.

## Auth

`src/auth/use-auth.ts` exports an object, so tests replace the hook with `Sinon.stub(auth, 'useAuth')`. See `src/twd-tests/account.twd.test.ts`. No route needs a session.

## Mocked Components

| Name | Component | Why |
|------|-----------|-----|
| `PdfViewer` | `src/invoice/pdf-viewer.tsx` | Draws on a canvas with pdf.js |

## Portals and Dialogs

`ConfirmDialog` is rendered in `<body>`. Use `screenDomGlobal` for it:

```typescript
const dialog = await screenDomGlobal.findByRole('dialog', { name: 'Cancel this order?' })
```
