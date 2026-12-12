# Rolling back a change

Every change to labeldesk.app is one Git commit on `main`, and every push to `main` deploys.
To undo a change, revert its commit (this adds a new commit that removes it, so history is kept)
and push. The site goes back within about two minutes.

```bash
git revert --no-edit <commit>      # undo one change
git revert --no-edit <from>..HEAD   # undo everything after <from>
git push origin main
```

Cloudflare also keeps earlier deployments of the Worker: Workers & Pages → prn-preview →
Deployments → pick an older one → Rollback. That is instant, but the next push to `main`
replaces it, so revert the commit as well.

## Restore points

| Restore point | Commit | Undo with |
|---|---|---|
| Before the 3D homepage and animations (12 Dec 2026) | `27a2407` | `git revert --no-edit 27a2407..HEAD` (also undoes the later changes) |
| Before the SEO and AI search changes (12 Dec 2026) | `977eb4c` | `git revert --no-edit 857bdc7` |

Changes since then:

| Commit | Change |
|---|---|
| `afe50b2` | Home page: 3D hero, animated steps and label wall |
| `429b0c3` | Home page: animate cards on scroll and hover |
| `977eb4c` | Home page: brand strip, price count-up, heading underlines |
| `857bdc7` | SEO and AI search: tags, structured data, llms.txt, sitemap |
| `b99e87c` | Share pictures for the two Shopify sites |

## Shopify sites (infinitesolutions.co.in, buytscprinters.com)

Before a theme change is published, the live theme is copied as a backup named
"… – backup before <change> (<date>)". To roll back, publish that copy in
Shopify admin → Online Store → Themes → … → Publish. The changed theme stays in the list.
Shopify also keeps each theme's earlier versions (theme editor → ⋯ → Version history).
