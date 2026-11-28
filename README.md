# MTENGO wa MIZU LTD website

Company website with a staff admin page for publishing news, projects, publications and team updates without coding.

- **Site generator:** Eleventy 3 (`src/` → `_site/`)
- **Staff admin:** Decap CMS at `/admin/` (logs in with GitHub)
- **Hosting:** Cloudflare Pages (free plan), with two small login functions in `functions/api/`
- **Contact form:** Web3Forms (optional). With no key, the form opens the visitor's email app.

## Cloudflare Pages build settings

| Setting | Value |
|---|---|
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `_site` |
| Environment variables | `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` (from your GitHub OAuth App) |

Node.js 22 is set in `.node-version`.

## Where things live

| What | Where |
|---|---|
| News posts | `src/content/news/` |
| Projects | `src/content/projects/` |
| Publications | `src/content/publications/` |
| Team | `src/content/team/` |
| Contact details, home page figures, milestones, partners | `src/_data/site.json` |
| Page wording (About, What We Do, MT-TRACE, Contact) | `src/*.njk` |
| Design | `src/assets/site.css` |
| Photos uploaded from the admin page | `src/assets/uploads/` |
| Admin settings | `src/admin/config.yml` (set `repo:` to your GitHub username/repository) |

## Working on a computer (optional)

```
npm install
npm start          # preview at http://localhost:8080
npm run cms        # in a second window: edit content locally at http://localhost:8080/admin/
```

Every change saved in the admin page becomes a commit on GitHub. Cloudflare rebuilds the site automatically, usually within a few minutes.
