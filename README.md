# 🔐 Password Entropy Analyzer

A real-time password entropy calculator built with Vue 3, TypeScript and Tailwind CSS. It shows a **theoretical** entropy figure and a rough offline crack-time for a typed password, plus a character checklist.

> **This is an educational estimate, not a security guarantee.** The numbers are only valid for passwords made of *random* characters (for example from a password generator). A password you invented yourself is usually much easier to guess than its entropy figure suggests.

## 🌐 Live demo
<https://amitkr-codes.github.io/Log2YouLose/>

## 🔒 Privacy
Everything runs in your browser. The source contains no network calls, storage or analytics: what you type is never sent anywhere or saved. (This was checked in a browser with a fake password: no requests, nothing in local/session storage. Browser extensions and the page host are outside the app's control.) Even so, test a similar example instead of a password you really use.

## ✨ Features
- Real-time entropy in bits, a Weak / Moderate / Strong **theoretical** rating, and a crack-time estimate
- A warning when a password matches an obviously guessable pattern (a short built-in list of very common passwords, single-character repeats, keyboard and number sequences). This list is small and cannot catch every weak password.
- Character checklist, show/hide button, labelled input and screen-reader friendly results
- Vue 3 Composition API, TypeScript, Tailwind CSS 4, Vite

## 🧮 How the estimate works
```
entropy (bits) = length × log₂(charset size)
```
`charset size` adds 26 for lowercase, 26 for uppercase, 10 for digits and 32 for any other character present.

| Rating (theoretical) | Entropy |
|---|---|
| Weak | below 40 bits |
| Moderate | 40 to 60 bits |
| Strong | 60 bits or more |

Crack time is the **upper bound** for trying every possible password at 10 billion guesses per second, which resembles an offline attack on a fast hash. Real attackers try likely passwords first, and slow hashes (bcrypt, Argon2) make attacks much slower, so treat the figure as a rough illustration. Results beyond a billion years are shown as "more than 1 billion years".

What it does **not** consider: dictionary words, names, dates, patterns beyond the short list above, leaked-password databases, or how a site stores passwords.

## 🚀 Getting started
Requires Node.js 22.12 or newer (CI uses Node 22; Vitest 5 needs 22.12+).

```bash
git clone https://github.com/amitkr-codes/Log2YouLose.git
cd Log2YouLose
npm ci
npm run dev        # http://localhost:5173/Log2YouLose/
```

| Command | Purpose |
|---|---|
| `npm test` | run the unit tests (vitest) |
| `npm run build` | type-check and build to `dist/` |
| `npm run preview` | serve the built app |

Deployment: pushing to `main` runs the GitHub Actions workflow (install, test, build) and publishes `dist/` to the `gh-pages` branch.

## 🛡️ Known dependency advisories
`npm audit --omit=dev` (what ships to the browser) reports **0 vulnerabilities**. `npm audit` for the full dev tree reports **3 moderate** advisories, all in the type-checking tool and none in runtime code:

| Package | Why it is flagged | Status |
|---|---|---|
| `minimatch` (7.0.0 to 11.0.0) | Denial of service via glob amplification ([GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249)); pulled in by `@vue/language-core` | Not fixed |
| `@vue/language-core` | Depends on the vulnerable `minimatch` | Not fixed |
| `vue-tsc` (direct dev dependency) | Depends on `@vue/language-core` | Not fixed |

The fix is a breaking `vue-tsc` major upgrade (`npm audit fix --force` would do it). It was deliberately not applied; it needs a separate, tested change. The tool runs only on a developer machine and in CI during `npm run build`, on this repository's own source files.

## 🛠️ Built with
Vue 3 · TypeScript · Tailwind CSS · Vite · Vitest. Icons are small inline SVGs (`src/components/icons.ts`); there is no icon font or icon library.

## 📝 License
MIT, see [LICENSE](LICENSE).
