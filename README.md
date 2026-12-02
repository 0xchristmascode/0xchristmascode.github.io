# Security Writeups Portfolio

A Jekyll site made for GitHub Pages. GitHub builds it for you, so you never need to install anything.

## 1. Put it on GitHub (one time)

1. Create a **public** repo named exactly `YOURUSERNAME.github.io`.
2. Upload **everything in this folder** to the repo root. In the browser: *Add file → Upload files*, then drag in all the files and folders.
   Or with git:
   ```bash
   git init && git add . && git commit -m "portfolio"
   git branch -M main
   git remote add origin https://github.com/YOURUSERNAME/YOURUSERNAME.github.io.git
   git push -u origin main
   ```
3. Repo → **Settings → Pages** → Source: *Deploy from a branch* → `main` / `(root)` → Save.
4. After 1–2 minutes it's live at `https://YOURUSERNAME.github.io`.

## 2. Make it yours

Edit `_config.yml`: your name, handle, tagline, about text and social links. Leave any link you don't want as `""`.

## 3. Add a writeup

1. Copy `_template.md` into `_posts/` and rename it `YYYY-MM-DD-name.md` (e.g. `2026-12-02-whisperchain.md`).
2. Fill in the front matter (title, platform, category, difficulty, tags, summary) and write the writeup in Markdown.
3. Commit/upload it. The site rebuilds automatically within a minute or two.

## Platforms (one section each)

The `platform:` line in a writeup decides which section it goes in. Each platform automatically gets:
- its own section on the Writeups page,
- a tile on the home page,
- a direct link, e.g. `https://you.github.io/writeups/#hack-the-box`, which shows only that platform's writeups.

A new platform (e.g. `platform: Root-Me`) appears the moment you publish a writeup with it.
To give it a colour, description and link, add it to `_data/platforms.yml`. The name must match exactly. HTB, TryHackMe, CyberDefenders, PicoCTF and "CTF Events" are already there.

### Folders inside a platform (series)

Add `series:` to group writeups into a folder inside their platform section, for example:

```yaml
platform: TryHackMe
series: Advent of Cyber 2025
order: 3            # optional: Day 3. Sorts the folder; leave out to sort by date
```

Every writeup with the same `platform` + `series` lands in one collapsible 📁 folder. Each writeup in it gets breadcrumbs and a list of the other entries.
Direct link to a folder: `/writeups/#tryhackme--advent-of-cyber-2025`.
Optional folder descriptions go in `_data/series.yml`.

⚠️ Spell platform names exactly the same each time. `HackTheBox` and `Hack The Box` would become two separate sections.

**Images:** put them in `assets/img/<writeup-name>/` and use
`![caption]({{ '/assets/img/<writeup-name>/file.png' | relative_url }})`.

**Code blocks:** use triple backticks with a language (` ```bash `, ` ```python `, ` ```powershell `) for syntax highlighting.

## Tips

- Don't publish writeups for **active** HTB machines/challenges. HTB only allows writeups for retired content.
- Redact real IPs, internal hostnames and creds if you ever write up real engagements.
- Check build errors under the repo's **Actions** tab if the site doesn't update.
