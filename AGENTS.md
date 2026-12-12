<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application rules
- Keep marketing sections on the index with hash navigation, use /privacy for the privacy page, and redirect /confidentialite permanently to /privacy to preserve existing public links.
- Keep waitlist validation in a browser-safe module that never contains a Brevo list id. Signup goes through a server function that calls the Supabase edge function `newsletter-subscribe` (project `umnmvwyxjxswwidueaqy`) with `{ email, productName: 'qawet' }`; only that function holds the Brevo key and maps `qawet` to its Brevo list.
- Rate-limit public waitlist submissions with the Cloudflare Workers Rate Limiting binding `SIGNUP_LIMITER` (5 per minute per IP), added to the generated `wrangler.json` by `.github/workflows/deploy-cloudflare.yml`; no raw addresses are stored.
- Uploaded product imagery must remove third-party brand marks; mark recreated previews as illustrative, so they cannot be mistaken for official captures.
- Import images directly from `src/assets` (for example `import logo from '@/assets/qawet-logo.png'`) and use the imported value as `src`. Never import the `*.asset.json` pointer files and never reference `/__l5e/` URLs: the site is deployed on Cloudflare Workers, where those paths do not exist and the images would be missing from the build.
- Keep the public `/support` route (support page) live and linked from the footer: its URL is declared as the support URL in the Chrome Web Store listing and must always answer 200. Contact address: `contact@qawet.com`.
- Cloudflare deployment: `.github/workflows/deploy-cloudflare.yml` builds with the default Nitro (Cloudflare) preset, then `scripts/prerender.mjs` writes static HTML for `/`, `/privacy` and `/support` into `.output/public` (served by the CDN without running the Worker; add any new static page to its `PAGES` list) and runs `wrangler deploy --name qawet-site` on pushes to `main`; the domain `qawet.com` is attached to that Worker. Keep `src/server.ts` and the `vite.config.ts` entry as they are, and read the visitor IP from `cf-connecting-ip`, then `x-forwarded-for`.

- Share the installation URL and browser detection in a browser-safe module; detect Brave asynchronously after hydration, so its Chrome-like user agent does not produce the wrong installation label.
