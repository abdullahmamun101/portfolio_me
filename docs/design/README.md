# Portfolio design inventory

The supplied design source is a folder named `Portfolio_Design.pdf`, not a PDF file. The 20 previews are in `Portfolio_Design.pdf/Portfolio_Design_Preview/`.

## Preview inventory

| File | Screen | Theme / viewport | Layout and key elements |
|---|---|---|---|
| `01-Home-light.png` | Public Home | Light / desktop | Cream page with the floating nav and compact header; dotted dark hero with portrait label and oversized “Full Stack Developer”; intro, selected-work project cards, skills bento, decorative rings, and CTA footer. |
| `02-Home-dark.png` | Public Home | Dark / desktop | Dark-theme counterpart to Home: inverse background and light type, lime active states, dotted hero, selected projects, skills cards, rings, and CTA footer. |
| `03-Projects-light.png` | Public Projects | Light / desktop | Large editorial heading, decorative concentric rings, category filter pills, two-column project browser cards with chrome-like top bars, and a CTA footer. |
| `04-Projects-dark.png` | Public Projects | Dark / desktop | Dark-theme counterpart to Projects with the same heading, filters, project-card grid, rings, and lime highlights. |
| `05-About-light.png` | Public About | Light / desktop | Dotted dark About hero with portrait circle, diagonal tech chips, and oversized title; portrait/intro and education sections, open-to-work poster, build-process timeline, marquee, and CTA. |
| `06-About-dark.png` | Public About | Dark / desktop | Dark-theme About layout with light type, lime poster/highlights, the same profile, education, timeline, marquee, and CTA structure. |
| `07-Contact-light.png` | Public Contact | Light / desktop | Rounded bordered contact panel with large copy/email area, lime Get Started card, social links and location, large Abdullah wordmark, decorative rings, and lime footer CTA. |
| `08-Contact-dark.png` | Public Contact | Dark / desktop | Dark-theme Contact counterpart with inverse panel treatment, light type, lime action card, links, location, wordmark, rings, and CTA. |
| `09-Mobile-Home.png` | Public Home | Mobile / narrow viewport | Single-column home flow: floating nav/header, dark hero and oversized title, intro, rings, stacked selected-work cards, stacked skill cards, and CTA. |
| `10-Mobile-Projects.png` | Public Projects | Mobile / narrow viewport | Single-column Projects screen with large heading, filter pills, vertically stacked project cards, and CTA footer. |
| `11-Mobile-About.png` | Public About | Mobile / narrow viewport | Stacked About flow with tech chips and hero title, portrait/Hello content, education, open-to-work poster, process timeline, marquee, and CTA. |
| `12-Mobile-Contact.png` | Public Contact | Mobile / narrow viewport | Stacked bordered contact panel, email/copy action, lime Get Started card, links and location, large Abdullah wordmark, and lime footer. |
| `13-Admin-Dashboard-light.png` | Admin Dashboard | Light / desktop | Admin shell with left navigation rail, Dashboard heading/status rings, summary cards, quick-edit form fields and switch, latest messages/activity, and recent projects. |
| `14-Admin-Dashboard-dark.png` | Admin Dashboard | Dark / desktop | Dark-theme Dashboard shell with the same sidebar, status ornament, statistics, quick-edit controls, messages/activity, and project list. |
| `15-Admin-Projects.png` | Admin Projects | Light / desktop | Sidebar with Projects active; search and All/Published/Drafts filters, New project action, reorderable project rows, selected-work stars, Published pills, Edit and Delete controls. |
| `16-Admin-Project-editor.png` | Admin Project editor | Light / desktop overlay | Blurred Projects page behind a right-side editor drawer; close control, title/category/status fields, description and overview textareas, tech-stack chips, link fields, cover-image area, and fixed Save/Cancel/Duplicate/Delete actions. |
| `17-Admin-Skills.png` | Admin Skills | Light / desktop | Sidebar with Skills active; add-group action and long stack of bordered editable skill-group cards, each with title, description, technology chips, move controls, and Delete. |
| `18-Admin-Profile.png` | Admin Profile | Light / desktop | Two-column profile editor with Intro form, portrait/CV status, education card, and Availability card containing a lime switch and text field. |
| `19-Admin-Messages.png` | Admin Messages | Light / desktop | Inbox shell with sample-message banner, searchable/filterable message list on the left, selected message detail card on the right, unread indicators, and reply/mark-unread/delete actions. |
| `20-Admin-Site-settings.png` | Admin Site settings | Light / desktop | Two-column settings layout with Contact and links fields, data export/import panel, Search appearance card, textareas, and lime/outlined actions. |

## Shared visual details

- **Grid and spacing:** public desktop content uses a centered max-width container around 1440px with generous 56px side padding; tablet uses about 32px and mobile about 20px. The header is 56px tall. Sections use large vertical breathing room and repeated editorial separators. Admin screens use a fixed left rail and a broad content column with large gaps between cards.
- **Type:** Barlow Condensed is the only typeface. Labels are uppercase, approximately 12px with 0.1em tracking. Body copy is approximately 16px with 1.5 line-height. Lead copy is roughly 22–30px. Desktop display headings are very large, around 96px or more on hero screens; section headings are around 64px; mobile headings reduce to roughly 40–44px.
- **Radius:** project cards are about 20px; skill and admin content cards are about 24px; form controls are about 12px; actions and navigation use full pill radii. Borders are thin and quiet rather than heavy.
- **Navbar:** one centered floating inverse pill, about 54px high with 6px internal padding. It contains 40px icon cells, a lime active item with icon plus label, a divider, and a theme icon. The foundation behavior is top-of-page then bottom-of-viewport after scrolling; the screenshots show the top state. Icons are outlined and compact, with labels hidden for inactive items.
- **Buttons and filters:** lime filled buttons carry the primary action and use pill geometry; outlined neutral buttons carry secondary/destructive actions. Project filters are compact pills, with an active light/surface state. Circular or rounded action badges are used for links and “Get Started” treatments.
- **Public cards:** project cards have a browser-window-like top bar and a large media/preview area; skills use a bento grid with pale surface cards, lime accents, icon badges, and technology chips. Decorative concentric rings, dotted grids, and small technical line ornaments recur across pages.
- **Form fields:** admin inputs and textareas are large, lightly bordered, and rounded about 12px. Labels sit above controls in muted text. Selects, toggles, chips, search fields, and helper text share the same quiet border and spacing system. The project editor is a right-side drawer over a dimmed/blurred page with a persistent action row.
- **Lists and tables:** admin project rows are full-width bordered rows with reorder controls, a project monogram tile, title/meta, selected star, status pill, and Edit/Delete controls. Messages use a split list/detail layout with separators, avatars/initials, timestamps, unread markers, and action buttons. About’s process is a ruled timeline/grid with horizontal task bars rather than a conventional table.
- **Side panel and admin shell:** the admin rail is wide, quiet, and vertical, with an `AM.` mark at the top and icon/text navigation. The selected route is a lime rounded row; message counts are lime or dark circular badges. Main content begins well to the right of the rail and keeps the same rings/line ornaments as the public site.
- **Light theme:** background `#F7F7F1`, text `#0A0A0A`, muted text `#6F7780`, borders/plates `#C9D0D6`, surface `#EBECE6`, accent `#D9FA60`.
- **Dark theme:** background `#0A0A0A`, text `#F7F7F1`, muted text `#C9D0D6`, borders/plates `#6F7780`, surface `#181816`, accent remains `#D9FA60`.
