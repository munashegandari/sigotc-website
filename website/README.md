# SIGOTC Industrial website

Next.js site for SIGOTC Industrial Zambia Limited. The home page is a scroll tour:
**we follow one spare part from the manufacturer to a mine in Zambia**, through five
stops (manufacturer, consolidation, Kafue Road in Lusaka, the mine workshop, the open pit).

Built with the `scroll-tour-sites` method: native scrolling for the words, a live
Three.js model that eases after the scroll, a poster image that paints first, and a
complete illustrated page when 3D or JavaScript is unavailable.

## Commands

```bash
npm install
npm run dev                              # http://localhost:3000
npm run build                            # static export to out/ — upload that folder to any host
node tools/capture-stills.mjs            # re-render posters and close-ups after changing a model
node tools/capture-stills.mjs pit,road   # just some of them
node tools/check-site.mjs out shots      # after a build: desktop, laptop, tablets (portrait and landscape),
                                         # phones (upright and sideways), reduced motion, no JavaScript
```

`tools/` needs Playwright's Chromium once: `npx playwright install chromium-headless-shell`.

## Where things are

| Path | What it is |
|---|---|
| `src/content/site.ts` | Every fact and caption. Edit words here |
| `src/data/brands.json` | The 2,003 brands, from `Brand List complete.xlsx` |
| `src/tour/scenes.js` | The five 3D scenes, the road between them and the flatbed |
| `src/tour/stage.js` | Renderer and camera. Change `HEIGHT` if a scene grows |
| `src/tour/tour.js` | Scroll position → CSS numbers; the picture reel |
| `src/tour/site.js` | Header, menu, panels, tabs |
| `src/app/globals.css` | All styling. Colours are in the first `:root` block |
| `tools/shots.json` | Which stills to render, and from where |

Rules when editing: the number of stops in `site.ts` must equal `builders` in `scenes.js`
and `HEIGHT` in `stage.js`. In `tick` functions set positions from `t` alone so the
posters match the live model. If you change the camera in `stage.js`, recalculate the
poster width in `.stage img` (see the skill's `references/3d-models.md`).

## Screen sizes

The tour has three compositions, chosen in `draw()` in `stage.js` and mirrored in `globals.css`:
wide screens (model right, words left; squarer tablets pull the camera back), upright phones
(model above, words below) and upright tablets 600px and wider (a larger model above). The poster
width in `.stage img` is worked out from the same numbers, so if you change one, change the other.
