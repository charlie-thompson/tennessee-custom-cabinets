# Article guide (read before writing)

Articles live in `src/lib/articles.ts` (append to the `articles` array). They render at
`/resources/<slug>` and are listed on `/resources`. The sitemap picks them up automatically.

## Voice
Match the existing three articles: warm, confident, polished, written to the homeowner ("you"),
with natural mentions of Franklin, Brentwood, Leiper's Fork, College Grove, Nolensville and
Williamson County. Premium but not stuffy. Short paragraphs (3 to 5 sentences). No hype words
like "revolutionary" or "game-changing". No em dashes anywhere. Author is always `Charles Thompson`.

## Structure (copy the shape of the existing objects exactly)
- 900 to 1,300 words. `readTime` = words / 230, rounded, e.g. '5 min read'.
- First paragraph answers the title question directly in 2 or 3 sentences (AEO: this is the
  part AI answers and featured snippets quote).
- 4 to 6 `heading` sections, written as questions or clear statements people search for.
- 1 or 2 `image` sections plus a `heroImage`, using only photos in `public/images/projects/`.
  Do not reuse the hero image of the most recent article. Captions describe what is visible.
  These photos are Signature Custom (Amish-built) work: never caption one as Select.
- One mid-article `cta` and one closing `cta`. Use `ctaHref: '/#consultation'`, or
  `'/collections'` when the article is about choosing a collection.
- Internal links are not supported inside paragraph text, so use the CTAs and name pages in
  text ("see our collections page").
- `faqs`: 3 to 5 question/answer pairs at the end (rendered with FAQPage schema). Each answer
  is 2 to 4 plain sentences that stand on their own.
- `date` and `updated` = today's date written like 'December 1, 2026'.
- `metaTitle` under 60 characters, `metaDescription` 140 to 160 characters, both containing
  the primary keyword. `slug` = lowercase-hyphenated primary keyword phrase.
- `keywords`: 5 local phrases (primary first). `category`: one of Craftsmanship, Design,
  Buying Guide, Planning.

## SEO / AEO checklist
- One primary keyword (from the queue) in: title, slug, metaTitle, metaDescription, first
  paragraph, at least one heading. Use it naturally, never stuffed.
- Answer the searcher's real question early, then go deeper. Specific beats generic.
- Use concrete numbers the business has confirmed (below). Never invent stats, prices,
  testimonials, project details, awards or years.
- Write so each section could be quoted alone by an AI answer.

## Business facts (only these; do not invent others)
- Two collections. **Signature Custom**: Amish-built, fully custom, any size, inset or overlay,
  unlimited finishes, production about 11 weeks. **Select Semi-Custom**: all-wood,
  American-made, curated styles/finishes/sizes adjusted to fit, more accessible price,
  production 5 to 6 weeks.
- "Amish" only ever describes Signature Custom. Never say every cabinet is Amish or handmade.
- NEVER name a supplier or manufacturer (no Graber, no Kith, no Eudora).
- Both collections: all-wood construction (no particle board), soft-close doors and drawers,
  made in the USA, backed by a limited lifetime manufacturer's warranty (always "limited
  lifetime", never just "lifetime").
- Free in-home consultation; design and itemized quote in 5 to 7 business days.
- Installation is NOT included. It is a separate charge: TCC's crew can install, or the
  homeowner's builder or installer can. Never imply installation is included.
- No dollar figures or price ranges unless Charlie has added approved ranges to this file.
- 40+ years of experience. Showroom: 3110 New Hwy 7, Santa Fe, TN. Phone 931-446-8034.
- Target buyer: Williamson County homeowners in estate homes and new custom builds
  (The Grove, Governor's Club, Leiper's Fork, College Grove, Franklin).
