// Case studies. Order here = order on the Work page and the "Next project" chain.
// `body` paragraphs are placed after the image row given by `afterRow` (1 = after the hero).
// Image layouts come from layouts.json, generated from the Figma asset frames.

export const projects = [
  {
    slug: 'databricks-content-system',
    layout: 'databricks',
    title: 'Databricks Content System',
    client: 'Databricks',
    year: '2024-2026',
    thumbnail: 'thumbnail-databricks',
    metaTitle: 'Databricks Content System | Miguel Spinola',
    description:
      "Two years of technical publications, campaign work and 120+ diagrams, produced inside Databricks' brand on templates built to hand over.",
    intro:
      "Databricks publishes constantly, and at volume. Their identity was already set, so the work was never about the brand itself, it was about producing inside it at that rate. It started with a single ebook and a request for someone who knew InDesign properly, and grew 4.5x over two years into publications, campaign work, and the technical diagrams that explain the platform.",
    credits: [
      ['Client', 'Databricks'],
      ['Year', '2024-2026'],
      ['Company', 'Superside'],
      ['Role', 'Lead Creative'],
      ['CD', 'Pedro Boreli'],
    ],
    body: [
      {
        afterRow: 1,
        text: "The diagrams ran past a hundred and twenty over two years, covering architectures, data flows, governance models and product ecosystems. Most started as engineers' sketches or as existing diagrams that needed rebuilding. There was no fixed convention at the start, so the approach was worked out across the volume until it held as a system.",
      },
      {
        afterRow: 7,
        text: 'The largest publication was the third edition of the Big Book of Data Engineering, over a hundred and fifty pages. For the first year almost all of the account came through me, and past that point the volume needed more hands. The standards went into the files, from paragraph and character styles to master pages and worked examples in InDesign, with Figma templates built so the work was replacing content rather than rebuilding it. A workshop covered the reasoning with the new designers who joined.',
      },
      {
        afterRow: 11,
        text: 'The account closed at 97% satisfaction, running on the templates and standards it had been handed.',
      },
    ],
  },
  {
    slug: 'nvidia-gtc-2026',
    layout: 'nvidia',
    title: 'GTC 2026',
    pageTitle: 'GTC 2026: Event Rollout',
    client: 'Nvidia',
    year: '2026',
    thumbnail: 'thumbnail-nvidia',
    metaTitle: 'NVIDIA GTC 2026 | Miguel Spinola',
    description:
      "NVIDIA's brand taken into physical space at scale, from handheld signage to 40-foot wraps, prepared and cleared through print on the first round.",
    intro:
      "NVIDIA's GTC brings the brand into physical space at scale, and GTC 2026 spanned the whole conference, exterior architecture down to the smallest interior fixtures. The identity came finished; the work was making it hold on real surfaces, at sizes ranging from a handheld sign to a 40-foot building wrap. Fitting the geometry to each format was the start, and taking it cleanly through print was the rest.",
    credits: [
      ['Client', 'Nvidia'],
      ['Year', '2026'],
      ['Company', 'Superside'],
      ['Role', 'Lead Creative'],
      ['CD', 'Mehdi Lakhdar'],
    ],
    body: [
      {
        afterRow: 1,
        text: 'Print work carries its own set of technical demands, and getting them right is what separates a design on screen from one that holds up at full physical scale. Every deliverable was built to its final production spec and cleared on the first round.',
      },
    ],
  },
  {
    slug: 'check-lyft-stadiums-takeover',
    layout: 'lyft',
    title: 'Check Lyft Stadiums Takeover',
    client: 'Lyft',
    year: '2025',
    thumbnail: 'thumbnail-lyft',
    metaTitle: 'Lyft Stadium Takeovers | Miguel Spinola',
    description:
      'Over 100 assets across 14 venues and 50+ formats in three weeks, built on a Figma master architecture that held every screen to spec.',
    intro:
      "The Check Lyft campaign took over 14 major sports venues: more than 100 digital assets across 50+ unique formats, from narrow ribbon boards to massive center-hung displays, delivered inside three weeks. Screens like these share nothing, not dimensions, not resolution, not how they're seen, so the creative couldn't simply be resized into place. Each format needed its own decision on how the brand sits and reads. I built the master architecture in Figma to carry those decisions: technical guardrails for every screen dimension, and component logic built around the one thing guaranteed to keep changing, the copy.",
    credits: [
      ['Client', 'Lyft'],
      ['Year', '2025'],
      ['Company', 'Superside'],
      ['Role', 'Lead Creative'],
      ['CD', 'Henrique Porto'],
      ['Motion', '1st Ave, Superside'],
    ],
    body: [
      {
        afterRow: 1,
        text: "I locked the layout for every format, then set the key frames for the screens that moved and handed those to the motion team. Where a format couldn't hold copy and stay legible, the call went back to the client, and those screens ran without it.",
      },
      {
        afterRow: 4,
        text: 'Not a single spec came back for adjustment, because the decisions were made before the first asset shipped. Every round of feedback was about copy, never format: the components absorbed the changes and the architecture did the rest.',
      },
    ],
  },
  {
    slug: 'meta-ai-2024-fair-conference',
    layout: 'meta',
    title: '2024 FAIR Conference',
    client: 'Meta AI',
    year: '2024',
    thumbnail: 'thumbnail-meta',
    metaTitle: 'Meta AI FAIR 2024 | Miguel Spinola',
    description:
      'A conference identity built from a disciplined set of AI-generated shapes, with production masters prepared to scale across the venue.',
    intro:
      "Meta's FAIR conference showcases the company's fundamental AI research, and the 2024 edition needed a visual identity for the physical space, concepted and production-ready inside three weeks. The work opened with a wide exploration of AI-generated directions, several approaches deep, until one family of abstract shapes resonated. From there the job was distillation, reading which forms the client responded to and generating the thirty final variations the whole identity would be built from.",
    credits: [
      ['Client', 'Meta AI'],
      ['Year', '2024'],
      ['Company', 'Superside'],
      ['Role', 'Lead Creative'],
      ['CD', 'Kae Neskovic, João Saúde'],
    ],
    body: [
      {
        afterRow: 1,
        text: 'The system was deliberately narrow. Thirty shapes and nothing else, with layouts built freely on top, as long as the interactions between forms held up, the shadows and depth that made the elements feel physical rather than generated. Constraint at the element level, freedom at the layout level, and a consistent identity either way.',
      },
      {
        afterRow: 4,
        text: "Every layout was prepared at the largest format it would ever need to fill, so Meta's team could take the masters to any signage size without ever scaling up. Resolution was solved once, upstream, before a single asset was produced.",
      },
    ],
  },
  {
    slug: 'reddit-rebrand-rollout',
    layout: 'reddit',
    title: 'Reddit Rebrand Rollout',
    client: 'Reddit',
    year: '2023',
    thumbnail: 'thumbnail-reddit',
    metaTitle: 'Reddit Rebrand Rollout | Miguel Spinola',
    description:
      "Rolling out Reddit's new Pentagram identity into global production, settling the calls the guidelines hadn't yet covered.",
    intro:
      "Transitioning an active brand into a new identity means making decisions before the rulebook is finished. Reddit's new visual system arrived from Pentagram as a first draft with few worked examples, while global production had to keep moving. Rolling out the first few hundred assets meant settling what the guidelines hadn't covered, from how the new elements interact to the rules that didn't exist yet.",
    credits: [
      ['Client', 'Reddit'],
      ['Year', '2023'],
      ['Company', 'Superside'],
      ['Role', 'Lead Creative'],
      ['CD', 'Caio Nery Filho'],
      ['Rebrand', 'Pentagram'],
    ],
    body: [
      {
        afterRow: 2,
        text: "Those early calls became the working system. I built the templates, grids and asset libraries that Superside's wider team produced from, with the most-used brand elements solved as adaptive components. Where usage still wasn't defined, we settled it together with Reddit's team, and those decisions became how the brand got used.",
      },
    ],
  },
  {
    slug: 'fortnite-og-season',
    layout: 'fortnite',
    title: 'Fortnite OG Season',
    client: 'Epic Games',
    year: '2023',
    thumbnail: 'thumbnail-fortnite',
    metaTitle: 'Fortnite OG Season | Miguel Spinola',
    description:
      'Over 500 assets in 13 languages on a one-week delivery, built from a deduplicated master list so nothing was produced twice.',
    intro:
      "Fortnite's OG Season was a landmark launch for the game, and the campaign behind it meant a high volume of assets against a fixed launch date. Before production started, we took the list apart: every requested size mapped and tracked, duplicates stripped out, the job cut down to its unique assets. From that base, over 500 final files shipped.",
    credits: [
      ['Client', 'Epic Games'],
      ['Year', '2023'],
      ['Company', 'Superside'],
      ['Role', 'Lead Creative'],
      ['CD', 'Caio Nery Filho, João Saúde'],
    ],
    body: [
      {
        afterRow: 1,
        text: "Everything ran in 13 languages. Epic's localization plugin handled the text, but each language's layout and logos were set manually, and every export was checked, since visual balance shifts from script to script.",
      },
    ],
  },
];

// Homepage carousel order (matches the live site).
export const homeOrder = [
  'databricks-content-system',
  'check-lyft-stadiums-takeover',
  'meta-ai-2024-fair-conference',
  'reddit-rebrand-rollout',
  'fortnite-og-season',
  'nvidia-gtc-2026',
];
