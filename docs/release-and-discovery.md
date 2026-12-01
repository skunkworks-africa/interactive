# Interactive release and search discovery

## Publishing

1. Review the pull request, engine tests, static validation and browser regressions.
2. In repository Settings → Pages, select **GitHub Actions** as the publishing source. Preserve the custom domain `interactive.skunkworks.africa`. Verify DNS ownership and HTTPS; do not change DNS blindly.
3. Merge through the existing governance policy. The quality workflow tests the generated `dist/` folder and deploys that exact artifact on main. It then verifies every public and noindex page and key asset byte-for-byte.
4. Publish the corporate gateway cross-links only after the dedicated site has passed its production verification.
5. Roll back with a reviewed revert or known-good release commit and rerun validation/deployment. Do not revert DNS or identity settings as part of a content rollback.

## Google and Bing

- Verify the domain property using the DNS TXT values supplied by Google Search Console and Bing Webmaster Tools (or verify a URL-prefix property using the issued HTML meta token). Do not invent verification tokens.
- Optional public repository Actions variables `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` emit the corresponding meta tags during build, if populated with valid values. These verification tokens are public, not OAuth credentials.
- Submit https://interactive.skunkworks.africa/sitemap.xml in both verified webmaster properties. Inspect coverage, canonical selection and crawler errors; indexing and ranking are not guaranteed.
- The generated robots file points at the XML sitemap. Search and personalised demo routes are noindex; the public index and ecosystem manifest include only indexable routes. Do not put customer data in this static site.
- Configure the public IndexNow ownership key as Actions variable `INDEXNOW_KEY` (8–128 letters, digits or hyphens). The build publishes the matching root key file. After the production check passes, the workflow verifies the key file and submits the same public canonical URLs to the IndexNow endpoint. If absent, no notification is sent. HTTP 200/202 acknowledges receipt only.
- References: https://www.indexnow.org/documentation ; https://www.bing.com/webmasters/help/webmaster-support-24ab5ebf ; https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap ; https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Boundaries

Global login, WebGPU/WebXR, high-fidelity models, actual clinical/industrial data, payment systems, subscriptions and CRM integrations remain separate work. All initial industry examples are fictional. Theme preference is not authentication.
