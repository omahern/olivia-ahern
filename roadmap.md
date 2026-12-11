# Roadmap

## Done
- [x] Homepage restyle per uploaded notes (colors, typography, banner, hero, about, project cards, CV, spacing)
- [x] Antarctic banner: full-width top of homepage, 200px mobile / 340px desktop, object-cover 70% 30%, requested alt text
- [x] Colors: card/popover #FFFDF8, muted-foreground #655B52, accent #82601F, border/input #E5DDCF, questions band bg-secondary, numbers + Interests/Education labels text-accent, no text-slate-*
- [x] Typography: body 18px/1.65, p+li text-lg, .prose-content 18px, .small-text 16px, headings text-3xl md:text-4xl, card titles text-2xl, h1 text-4xl md:text-5xl, role/affiliation text-lg muted, tagline text-xl, "Research projects"
- [x] Hero: portrait 240px rounded left, text right; email + icons under tagline (left on desktop, centered on mobile)
- [x] About: two columns 2fr/1fr with Interests + Education stacked right; list items text-base; stacked on mobile
- [x] Projects: cards rounded-2xl, 1px border, bg-card, p-5 md:p-8, 24-32px apart; alternating 42% media column, vertically centered; media w-full h-auto max-h-300px object-contain rounded-xl; "See all" whitespace-nowrap
- [x] CV: standalone Google Scholar section removed, Scholar link with icon added to the CV button row, thin top border
- [x] Spacing: every homepage section py-10 md:py-12
- [x] Memory updated for the new palette/typography/banner rules
- [x] Verified: 15 tests pass, build OK, Playwright checks at 1280 and 390
- [x] Phone banner: whole porthole crop, 242px tall on phones, desktop unchanged at 340px
- [x] Hero photo: uncropped full frame at natural 3:2 aspect, ~320px wide on desktop
- [x] Square edges site-wide: radius scale set to zero, so photos, cards, buttons, icon links and pills are all square
- [x] Phone banner: taller crop with the whole porthole plus full height above and below, 359px on phones

## Open
- [x] Generate and check the GitHub Pages sitemap
- [x] Prerender public pages and verify content with JavaScript disabled
- [x] Submit the sitemap address to the verified Search Console property (Google accepted submission)
- [ ] Confirm Google can fetch the sitemap after GitHub Pages deploys this commit
- [ ] Request indexing in Search Console (requires the user's direct action)
- [x] Add the supplied WHOI, MBL and CBIOMES search references without hidden links
