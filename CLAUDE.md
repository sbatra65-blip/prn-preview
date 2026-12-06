# LabelDesk: rules for every change

## Design (standing rule)
- Every screen change, in the designer and on the website, on Mac and iPhone, follows Apple's Human Interface Guidelines and specifications.
- Show a mockup for Mac and iPhone before finalizing a screen change.
- One design system for the website and the designer (`public/theme.css` tokens): Apple light/dark colours, system font, buttons 36 pt (30 in toolbars, 44 on touch screens and website calls to action), 8 px corners on controls, 14 on cards and windows. Blue for the main action, grey for others, red only for delete. No orange buttons.
- Windows: title at the top with a round ✕ at the right; Cancel left of the main button, which is last on the right.
- Help lives behind a **?** on each window, not as text on the screen:
  - Mac: round ? at the bottom-left of the window; help opens as a pane beside the window's fields (never covering them).
  - iPhone: ? in the sheet's top bar, left of ✕; help opens as a half sheet that leaves the top bar visible.
  - Help text goes in `LD_HELP` (or `LD_DATA` for data sources) in `site/page.html`; map new windows in `LD_HELP_FOR`.
  - Screens keep only labels, values and real warnings (one line with an action button). Rarely used settings fold under `details.ld-more`.
- Menus: short labels, section headings, an ellipsis when a window asks for more, one level of sub-menu at most.

## Docs (standing rule)
- On any design change or update, update both `docs/LabelDesk-Manual.md` and `docs/LabelDesk-Step-by-Step-Guides.md`: the section, the version and a change-log row. Then sync both to the claude.ai Project docs.

## Security
- Secrets are Cloudflare secrets set by the owner; never in code, chat or files. Never change DESIGN_KEY once set.
