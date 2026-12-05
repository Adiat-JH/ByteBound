# Deployment & Testing Checklist

## Vercel Deployment Checklist
1. Run `npm run build` and verify `dist/` builds without errors.
2. Keep `vercel.json` in place so SPA routes rewrite cleanly to `/index.html`.
3. Deploy the project as a static frontend on Vercel.
4. Note the live Vercel URL after deployment.

## Post-Deployment Testing Checklist
- [ ] **Public Accessibility:** Open the live URL in a standard browser window and verify it loads without login blocks or errors.
- [ ] **Incognito Testing:** Open the live URL in an incognito/private browser window and confirm the app loads with default demo state.
- [ ] **All Three Portals:** Check navigation and core screens across the landing view (`/`), Farmer Portal (`/farmer`), Bank & NGO Portal (`/bank`), and Buyer Portal (`/buyer`).
- [ ] **Nested Route Refresh:** Refresh a portal route directly in the browser and verify it loads the app instead of returning a 404 page.
- [ ] **Mobile Responsiveness:** Test mobile, tablet, and desktop widths (such as `360x800`, `390x844`, `768x1024`, and `1440x900`) for readable layout and no unwanted horizontal overflow.
- [ ] **Asset Loading:** Verify `Hind Siliguri` and `Inter` fonts, SVG icons/graphics, and mock crop visuals load properly with no broken images.