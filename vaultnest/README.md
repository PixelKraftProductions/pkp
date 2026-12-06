# VaultNest public website

Static, GitHub Pages ready pages for the VaultNest prototype. The visual system uses the app's muted ivory, ink, and teal palette, app icon, responsive layout, CSS artwork/animation, light/dark theme switch, mobile menu, scroll reveals, reading progress, and expandable FAQ. No build step or external JavaScript is required. Fonts use system fallbacks so the site does not need a third-party font request.

## Pages

- `index.html` — product landing page
- `about.html` — app concept and principles
- `how-to-use.html` — planned product walkthrough
- `privacy-policy.html` — detailed pre-release privacy policy draft
- `terms.html` — terms draft
- `developer.html` — Pixel Kraft Productions profile

## Publish with GitHub Pages

The included `../.github/workflows/pages.yml` publishes this `site/` directory. Put the contents of the `VaultNest` folder at the root of its own GitHub repository, push to the `main` branch, then open **Settings → Pages** and choose **GitHub Actions** as the source. The workflow will publish changes to `site/` automatically. If the GitHub repository root is the parent `Apps` folder instead, move the workflow to that repository's `.github/workflows/` and change the artifact path from `site` to `VaultNest/site`.

The site includes its own copy of the app icon at `site/assets/brand/`, so the pages and icon deploy together.

## Before public launch

1. Replace all bracketed email/address/jurisdiction placeholders with verified, monitored details. Search with `rg '\[(ADD|SELECT)'`.
2. Review every privacy-policy statement against the shipped app, storage implementation, permissions, actual Google OAuth scopes and Drive location, and every included SDK. Keep the policy, in-app privacy link/disclosures, and Play Console Data safety answers consistent.
3. Verify encryption, backup/restore, biometric behavior, and deletion/retention in code. Current security descriptions are design goals, not proof of shipped protection or audit status.
4. Have counsel review the privacy policy and terms for launch jurisdictions. Google Play requires an app-specific public privacy policy link and in-app access; an accurate policy and matching Data safety disclosures are necessary, but do not guarantee review approval.
5. Review links after choosing the final repository layout and GitHub Pages URL.

The privacy-policy draft was prepared using the app's current product/security documents and checked against [Google Play's privacy policy requirements](https://support.google.com/googleplay/android-developer/answer/9859455) and [User Data policy](https://support.google.com/googleplay/android-developer/answer/10144311) on 13 November 2026. Policies can change; check them again before submission.
