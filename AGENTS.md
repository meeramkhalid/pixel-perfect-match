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

## Invitation architecture
- Keep the invitation as one scrolling experience at the index route with section navigation and a React-state envelope gate, because opening and reading should feel like a single physical invitation.
- Define stationery styling and script typography in the global design system and keep decorative assets as CDN pointers, because the invitation needs consistent, lightweight presentation.
- Keep layered envelope artwork in its own component with transform-based CSS choreography and reduced-motion support, because the opening must remain lightweight, replayable, and accessible without video loading.
- Respect reduced motion by default and offer explicit full-opening playback; keep lamp illumination visible without flicker in that mode, because phone accessibility settings must not remove access to the opening or dim the artwork.
- Keep opening flowers as aspect-preserving transparent image layers and fade the front-only filigree before card emergence, because stretched artwork and full-envelope overlays break physical depth.
- Keep event details in React state for preview-only edits, with bracketed empty values, and derive countdown/directions/share links through browser-safe pure helpers; permanent storage requires a separately requested authenticated editing flow.
- Interpret event starting times in Asia/Karachi and select the earliest strictly future configured event, because guests need a consistent Pakistan-time countdown.
- Render Walima florals as high-resolution, aspect-preserving transparent top, corner, and bed layers with clear edge margins around a separate SVG outline, because screenshot-size crops blur when enlarged and clipped petals break their dimensional appearance.
