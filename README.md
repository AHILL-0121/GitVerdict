<div align="center">

# 🔥 GitVerdict

### Your commits, judged.

**Judge Blaze reads your GitHub history, scores every message and roasts the worst ones.**

[![Live demo](https://img.shields.io/badge/Live%20demo-sa--git--verdict.vercel.app-ff5a4e?style=for-the-badge)](https://sa-git-verdict.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js-16-141b2d?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-141b2d?logo=typescript&logoColor=white)
![Groq](https://img.shields.io/badge/AI-Groq-141b2d)
[![License: MIT](https://img.shields.io/badge/License-MIT-f4f1ea)](LICENSE)

<a href="https://sa-git-verdict.vercel.app/">
  <img src="docs/screenshot-home.png" alt="GitVerdict landing page with Judge Blaze behind the bench" width="900">
</a>

**[⚖️ Face the judge](https://sa-git-verdict.vercel.app/)**

</div>

---

## ⚡ How it works

| 1. File the case | 2. The court deliberates | 3. Hear the verdict |
|:---:|:---:|:---:|
| Paste a repo or `@username` and pick the judge's mood | Up to 50 recent commits are scored and the 10 worst are roasted | Get a grade, charges, a sentence and better messages |

## ✨ Features

| | Feature | What you get |
|---|---|---|
| 🏛️ | **Repo trial** | `owner/repo`, a GitHub URL or a `git@` remote |
| 🕵️ | **Rap sheet** | Put a `@username` on trial |
| 🎚️ | **Judge's mood** | Gentle, standard or savage |
| 📁 | **Case files** | Score, roast and a suggested better message per commit |
| 🖼️ | **Verdict card** | Downloadable image with Blaze and a QR code |
| 🔗 | **Share links** | Send a verdict to anyone (needs Upstash) |
| 🏷️ | **README badge** | Show your repo's grade |
| 🆚 | **Versus** | Two repos enter, one is found guilty |
| 🔊 | **Sound effects** | Gavel, stamp and deliberation, off by default |

## 📊 The shame scale

Every message scores from **1** (clean) to **10** (pure chaos). **4 or more is an offense.**

| Message | Verdict |
|---|---|
| `fix` · `wip` · `asdf` · `final FINAL v2` | 🚨 Guilty |
| `Add files via upload` · `Update README.md` | ⚠️ Offense |
| `feat(auth): add refresh token rotation` | ✅ Clean |

- **Penalised:** filler-only or very short messages, keyboard mashing, desperation (`ugh`, `why`, `!!!`), GitHub web defaults and lines over 72 characters
- **Rewarded:** a [Conventional Commits](https://www.conventionalcommits.org/) prefix followed by a real description
- **Skipped:** merge and bot commits

## 🏷️ Add a badge to your repo

```markdown
[![Git Verdict](https://sa-git-verdict.vercel.app/api/badge/OWNER/REPO)](https://sa-git-verdict.vercel.app/)
```

## 🚀 Run it locally

You need **Node.js 20.9+** and a free [Groq API key](https://console.groq.com).

```bash
git clone https://github.com/AHILL-0121/GitVerdict.git
cd GitVerdict/frontend
npm install
cp .env.local.example .env.local   # add your keys
npm run dev
```

Then open <http://localhost:3000>.

<details>
<summary><b>🔑 Environment variables</b></summary>

<br>

| Variable | Required | Description |
|----------|:---:|-------------|
| `GROQ_API_KEY` | ✅ | Roast generation |
| `GROQ_MODEL` | | Defaults to `openai/gpt-oss-120b` |
| `GITHUB_TOKEN` | | Raises the GitHub limit from 60 to 5000 requests an hour. No scopes needed |
| `UPSTASH_REDIS_REST_URL` | | Share links that work for others (kept 30 days) and a shared rate limit |
| `UPSTASH_REDIS_REST_TOKEN` | | Used with the URL above |
| `NEXT_PUBLIC_SITE_URL` | | Public address used on verdict cards and social previews |

</details>

<details>
<summary><b>🧰 Scripts</b></summary>

<br>

| Command | Does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the build |
| `npm run lint` | ESLint |
| `npm test` | Unit tests |
| `npm run typecheck` | TypeScript check |

</details>

<details>
<summary><b>☁️ Deploy your own</b></summary>

<br>

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/AHILL-0121/GitVerdict&root-directory=frontend)

Set the project's root directory to `frontend`, add the environment variables, and set `NEXT_PUBLIC_SITE_URL` to your address.

</details>

## 🛠️ Built with

Next.js 16 (App Router) · React 18 · TypeScript · plain CSS · Groq · GitHub REST API · Upstash Redis (optional)

## 📌 Good to know

- Without Upstash, share links open only in the browser that created them.
- The judge sees commit messages, not diffs, so suggested messages are only a shape to follow.

---

<div align="center">

**Built by [@AHILL-0121](https://github.com/AHILL-0121)** · [Portfolio](https://sa-portfolio-psi.vercel.app/) · [MIT License](LICENSE)

*We judge so your PR reviewer doesn't have to.*

</div>
