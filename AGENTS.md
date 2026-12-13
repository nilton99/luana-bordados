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

- The site is a fully static showcase: catalog data lives in TypeScript under src/data and media in public/images and public/videos, so it runs from a GitHub clone with no database, auth or server functions.
- Keep product media and contacts in the shared catalog data, with filename classification isolated in a browser-safe helper, so filters and imports stay consistent.
- Use the shared product gallery and browser-safe media adapter for ordered photo/video collections with stable model identifiers; retain existing category IDs when renaming labels so links and codes stay stable.
- Product codes derive from category order in PRODUTOS, so append new products at the end of the list.
- Favorites and the quote bag persist only in localStorage; WhatsApp messages are built by pure functions in catalog-meta and opened via wa.me, never sent automatically.
- Shareable model links use the index route search params (produto, modelo); the gallery open state is driven by the URL.
- Use react-zoom-pan-pinch for image zoom/pan and single-pointer swipes only at base zoom, preserving pinch and cursor anchoring.
- Videos use native visitor-initiated controls with preload none; pause other players on playback or gallery transitions to prevent simultaneous audio.
- Decorative embroidery is CSS/SVG only (no 3D libraries) and must respect prefers-reduced-motion.
- Catalog card text stays content-sized with actions directly after the description; only media absorbs Bento row height, so grid alignment never creates empty text space.
