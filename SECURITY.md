# Security

This is a static page. It has no server, no account and no analytics. What you type stays in your browser unless you connect one of the services below yourself.

## Report a problem

Use **Security → Report a vulnerability** on this repository if it is offered there. Otherwise open an issue that says only that you found a security problem, without the details, and wait for an answer.

## Which addresses the page may talk to

The `Content-Security-Policy` in `index.html` blocks every other address. A test fails if a host is allowed there and missing here.

| Address | What for | When |
|---|---|---|
| `https://api.github.com` | Gist sync, GitHub notifications in the Inbox, beginner issues on Contribute | Sync and notifications: after you paste a token. Issues: when you open Contribute, without a token |
| `https://gist.githubusercontent.com` | The rest of your Gist when it is too big for one answer | Only with sync on |
| `https://accounts.google.com/gsi/` | Google's sign-in script, its style and its window | When you connect Gmail in the Inbox |
| `https://gmail.googleapis.com` | Sender, subject and date of mail (the `gmail.metadata` scope, which can't read the text) | After that sign-in |
| `https://oauth.reddit.com` | Unread messages and saved posts | After you sign in to Reddit from the Inbox |
| `https://geocoding-api.open-meteo.com` | Finds the place you type | When you press Find it |
| `https://api.open-meteo.com` | The forecast, for that place rounded to about a kilometre | When you open the weather with a place chosen |
| `https://api.crossref.org` | Title, authors and year of a paper | When you press Fill in from Crossref |
| `https://api.stackexchange.com` | Unanswered questions | When you open that list |

Pictures, fonts and scripts come from this site only, apart from Google's sign-in script. `style-src` still allows inline styles, because the app sets widths and colours that way; inline scripts are not allowed. GitHub Pages can't send its own headers, so the policy is in the page and can't stop another site from putting this one in a frame.

## Tokens

- **Gist token:** use a fine-grained token with *Gists: read and write* and nothing else, and give it an expiry date. It is kept in this browser's local storage, or only until the tab closes if you untick *Stay connected on this device*. It goes to `api.github.com` and nowhere else, and it is not in the backup file or in the Gist. *Forget on this device* removes it here; to end it everywhere, revoke it on GitHub.
- **Inbox tokens** (GitHub, Google, Reddit) are kept in local storage as well and never leave with the backup.
- **Shared address:** every project site of one GitHub account lives at the same address (`https://<name>.github.io`), and a browser gives them all the same storage. A page in any other repository of that account could read what is stored here, tokens included. So publish only pages you trust under that account, or give this site its own domain.
- **A secret Gist is unlisted, not encrypted.** Anyone with its link can read it.

## Files and answers from outside

- A backup file, a synced Gist, a log file, a serial port and every web answer are treated as untrusted. Backups and Gists are rebuilt field by field by `cleanBundle` in `js/safe.js`: unknown kinds, odd ids and wrong types are dropped, long texts are cut, and dates in the future can't win a sync. A backup may be 20 MB at most, a log 40 MB.
- Text goes into the page as text, or through `esc`, `safeUrl` and `safeHtml`. Links open web, mail and relative addresses only.
- Programs for the simulated Arduino run inside an interpreter (avr8js). They reach the simulated chip's pins and memory and nothing of the page.
- The weather place and limits, the ticks on checklists, and the answers kept from the services stay in this browser and are in neither the backup nor the Gist.
- `sw.js` keeps this site's own files for use offline. It keeps no answer from another address.

## What is public

Visitors see the files in this repository. *Owner's view* is a switch, not a lock: it shows editing tools and hides nothing secret. Something becomes public only when the owner downloads `data/public.js` or a build file and commits it, and Git keeps old versions even after they are changed.
