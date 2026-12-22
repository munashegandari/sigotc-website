# SIGOTC website: handover

Site: `website/` (Next.js 16, static export). Run `npm run build` and upload `website/out/`.

## The idea

**We follow one spare part from the manufacturer to a mine in Zambia.** One crate on a flatbed
travels through five stops while the world changes behind it:

1. **Manufacturer's floor**: assembly bench, robot, crane, test bench
2. **Consolidation**: racks of boxes from many makers, stretch-wrap, container
3. **14129 Kafue Road, Lusaka**: office with the SIGOTC sign, store, jacarandas
4. **Mine workshop** (dusk): haul truck in for service, the gearbox on the hoist
5. **Open-pit copper mine** (dusk): benches, shovel, haul truck, light towers

Between stops the passage is the road north through the bush. The opening grows the orange
slash from the logo to fill the page. **See the layers** lifts each scene to show the parts
underneath (orange) and the supply line beneath that (navy, routes from many makers to one hub).

Other journeys considered: *one enquiry, phone call to delivery* (less visual), and
*one haul truck back to work* (puts a customer's machine at the centre). If the client
prefers either, the site structure stays the same; only the scenes and captions change.

## TO CONFIRM with the client

| Item | Where | Why |
|---|---|---|
| Logo | `public/brand/` | Taken from the PDF at 449×118 px. Need the original vector (SVG/AI/EPS) |
| Profile photos (trucks, PLC, pumps, tractor, excavators) | `/photos`, Divisions section | Source and usage rights unknown; several show other makers' equipment |
| Customer names | Home "Selected mining customers", Mining page | Shown as text only, with the profile's own wording. Confirm customers are happy to be named online |
| "European sourcing network … through Sigma Enterprises" | Consolidation page | The profile lists both facts, but doesn't link them. Confirm the wording |
| Brand list disclaimer | Brands page | Our wording: listing a brand ≠ appointed distributor. Confirm or replace |
| "Our Lusaka team will come back to you" | Contact section | Reasonable reading of the profile; confirm |
| Domain `www.sigotc-industrial.co.zm` | `layout.tsx` `metadataBase` | From the profile; confirm it is live and where it will be hosted |
| Scenes are illustrations | Footer note | The Lusaka office, sign and workshop are invented. Real photos of the office/team would strengthen the About page |
| Phone numbers, email, address | `src/content/site.ts` | Copied from the profile; confirm before launch |

## Checks done

- `tools/check-site.mjs`: no faults on desktop 1440, laptop 1180, phones 390 and 360, reduced motion and no JavaScript (home, a stop page, About, Brands). Screenshots reviewed.
- Layers, the rail ride, and going to an inner page and back (the tour restarts at the right stop, with no errors) were tested in a browser script.
- All stills under 120 KB.
- **Weight:** the first view is about 312 KB gzipped before the 3D library (153 KB, loaded afterwards). The skill's budget is 250 KB; about 140 KB of the first view is the Next.js runtime itself.
- **Not done:** a test on a real mid-range Android phone. Do this before launch.

## Not copied

Nothing on the site is taken from the jmigroup.co.za benchmark or from the Onadiamonds starter story.
The code method (stage, scroll numbers, check scripts) comes from the starter kit; models, words,
colours and type (Archivo, SIGOTC navy and orange) are new.
