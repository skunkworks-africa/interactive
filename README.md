# Skunkworks Interactive

**Your business. Beyond the screen.**

Skunkworks Africa's browser-native interactive experience platform. The proposed production domain is https://interactive.skunkworks.africa/. The corporate gateway remains https://www.skunkworks.africa/interactive/.

## Foundation release

- Twelve versioned industry manifests and eight solution routes.
- Self-service builder: business name, industry, highlight colour, optional local logo, feature selection.
- Native WebGL schematic 3D scenes, rotation and asset selection; SVG fallback with context-loss/restoration handling.
- Static, searchable public pages, canonical URLs and generated sitemap.
- Approved Skunkworks logo variants and design tokens. See https://brand.skunkworks.africa/.
- Fictional examples only. No accounts, telemetry, CRM, billing or production customer data. The personalised builder is not indexed and sends nothing to a backend.

## Development

Node.js 22+ (CI uses Node 24). No runtime third-party packages.

```sh
npm test
npm run build
npm run check
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:4173/. Browser tests use the pinned Playwright version in the quality workflow.

## Architecture

```text
templates/<industry>/manifest.json   # Versioned source of truth
schemas/template.schema.json        # Template contract
src/catalog.mjs                     # Registry and solution mapping
src/config.mjs                      # Validation and normalisation
src/renderer.mjs                    # WebGL + SVG
src/app.mjs                         # Browser interaction and local preview
scripts/build.mjs                   # Static site and sitemap
scripts/check.mjs                   # Route and asset validation
tests/                              # Engine + browser regressions
dist/                               # Generated deployment artifact
```

The renderer uses schematic box geometry, not photorealistic models. Configuration is data-only; customer input never becomes executable code. The builder does not persist information and uses a local object URL for optional logo preview. Requesting a quotation opens an email draft with the industry only.

## Release and deployment

Quality CI validates and retains the built site artifact. On main it also deploys the validated dist/ artifact using GitHub Pages. Set Settings → Pages → Source to GitHub Actions and retain the custom domain. After switching the source, run Interactive quality on main if necessary. The deployment job checks that public URLs serve generated HTML rather than the README. Verify DNS ownership, the existing CNAME, HTTPS and all public routes before linking the corporate gateway to the subdomain. See https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site.

WebGPU, Canvas 2D, WebXR, high-fidelity models, account authentication, persistence, quotation/CRM integration and subscriptions are future implementation phases. Do not treat proposed routes as active customer services. Keep real healthcare, resident and commercial data out of public demonstrations.

## Discovery release

The build now generates 32 navigable routes, including 30 public indexable pages, page-specific metadata, structured data, official icon variants, search and sitemaps. WebGL viewers play a short 4.2-second rotation with pause and reduced-motion controls; industry pages include concept illustrations. Advanced models and rendering adapters remain separate work. The static demos do not claim to implement live services.

The twelve templates now have distinct three-step fictional business workflows and unique schematic illustrations. Canvas 2D supplies a supplementary progress visual; the native progress indicator remains accessible without Canvas. Theme preference is shared with the corporate site on the same parent domain, not an authentication session. WebGPU and WebXR are still future work.

Release configuration and Google/Bing/IndexNow instructions: [release and discovery guide](docs/release-and-discovery.md).
