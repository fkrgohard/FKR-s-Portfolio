# FKRGOHARD — design brief

**Design read.** A working fashion-tech designer's portfolio for brand owners and creative
directors who are buying visual output: they scan for range, material control and whether the
work can hold a real product launch. Emotional register is a cold studio at night, one light on.

**Concept spine — "the fitting room".** The page behaves like a dark studio: one glass form is
being turned under a single scanner-blue light, and every project card is a specimen sheet from
that same room. The object is not decoration: it is the thing being designed, and it reappears
further down as the material lab where colourways get tested.

**Delivery tier.** `spectacle` (WebGL, glass, scroll-linked 3D, second 3D beat) with a
non-animated structure: normal SSR document flow, no scroll hijack, no film scrub.

**Animation mode:** `non-animated — user picked Non-animated at intake` (brief: "NON-animated
website — do NOT use template scroll-scrub"). Motion is scroll-linked and pointer-linked 3D plus
motivated micro-motion, never a scrubbed camera journey.

**Locked palette.**
- `#050506` base void (78% of surfaces), `#0A0B0D` raised glass tint, `#101216` panel edge.
- `#F5F6F8` primary type, `#9BA1AC` secondary, `#6A7079` tertiary hairlines and captions.
- Single accent `#3B7BFF` (electric scanner blue), used only for: one hairline under the active
  nav item, the "available" marker, focus rings, the inner light of the 3D object, and one CTA
  underline. Never as a large fill.
- Defense: the client locked black + electric blue + white; the palette family
  (near-black + blue accent) is the brand's own, not a default reach. No secondary hue is
  introduced at any size; warm tones appear only inside photographic work.

**Locked type.** Display: Archivo (variable, `wght` 400-700, tight tracking, wide optical feel)
self-hosted via `@fontsource-variable/archivo`. Labels and metadata: JetBrains Mono
(`@fontsource-variable/jetbrains-mono`) at 11px with 0.02em tracking, used only for real
metadata (year, tool, role), never as a decorative eyebrow. No serif: this is a product
designer, not a magazine.

**Section plan (layout families in order, no consecutive repeats).**
1. Floating glass nav (pill, single line, 64px).
2. Hero — asymmetric split: type block left, WebGL form right, full-bleed dark. Family: split.
3. Client band — one marquee of real client names (max one per page). Family: band.
4. Capabilities — asymmetric 12-col glass mosaic (3 panels, unequal spans, 2 with real work
   imagery). Family: mosaic.
5. Work — bento grid of glass specimen cards, 9 real projects, uneven spans. Family: bento.
6. Colourway lab — 3D docks into a glass vitrine, swatches from the real Aegis Jacket. Family:
   interactive split (canvas + control rail).
7. Identity and commerce — two-column editorial split: numbered deliverables left, stacked
   glass plates right. Family: editorial split.
8. About — big statement + real role timeline in a 2-col matrix. Family: matrix.
9. Contact — one full-width glass plate, oversized email, social row. Family: plate.
10. Footer — single hairline row.

Eyebrow budget: 3 (hero location line is metadata, not an eyebrow; capabilities "01-03" are
content numbers). Only two small mono labels sit above headings across 10 sections.

**3D plan (one canvas, two acts).** One `<canvas>` fixed to the viewport, mounted only after
interactive, driven by a stage director:
- Act 1 (hero): glass torso volume (lathe, 64 segments) with `MeshPhysicalMaterial`
  transmission 1, thickness 0.85, roughness 0.06, ior 1.47, clearcoat 1; PMREM environment
  generated from a procedural dark studio (white strip above, blue panel right, dim fill left);
  three hairline white orbit rings; blue core light inside. Pointer tilts, scroll turns.
- Act 2 (lab): the same object docks into the vitrine element beside the swatches, scales down
  and recolours its inner core to the selected Aegis colourway (Scarlet, Obsidian, Storm,
  Umber).
- Budget: dpr clamped to 1.75, renderer paused when neither act is in view or the tab is
  hidden, transmission resolution scaled down, no post-processing. Poster image below the
  canvas so nothing is ever blank. Mobile / touch / low-memory / `prefers-reduced-motion`
  devices get the poster plus a CSS glass hero instead of WebGL.

**Asset plan.** Hero poster (generated, abstract, non-claiming), 16 real work images pulled from
his own published posts (Aegis Jacket scarlet + chrome, XPLORE look, WANT IT ALL, Moecharlie
SS25, Lost Nomad, Ophanim three-quarter + profile, high-top boot sculpt, Boys on Vibe tracksuit
render + lookbook + jersey flat, Kpako Roots and Butterflies, Syari visual, TOWD portrait +
falling figure), monogram mark drawn in CSS/type (FKR), OG + cover + favicon via branding run.

**CTA inventory.** Nav "Start a project" (glass capsule, pointer-tracked specular). Hero
"See the work" (text link with a moving blue rule, no fill). Hero secondary "fkrgohard@gmail.com"
(mono underline, copies on click). Work card (whole tile is a link, hover lifts the glass and
raises a blue hairline). Contact "Write to FKR" (wide glass bar with an arrow that slides).
No two CTAs share an interaction identity or an intent label.

**Copy rules.** Only verifiable facts: roles at Syari Bespoke Apparels (2023-2025), Hundr3d
(Berlin, 2024-2025), Boys on Vibe (lead designer), WearKpako, Fodwalker, Creex, Etins Records
(TOWD, artist Yarden); tools CLO3D and Blender; Lagos, Nigeria; fkrgohard@gmail.com. No invented
clients, awards, metrics or testimonials.
