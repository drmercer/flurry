/** The site's name, as shown in the header, the footer and page titles. `scripts/init.ts` sets it. */
export const SITE_NAME = "Flurry";

/** The description pages use when they don't give their own, for search results and link previews. */
export const SITE_DESCRIPTION = "Effortlessly focus on one task at a time";

/**
 * The site's brand color, for the web app manifest and the background of the generated icons
 * (pwa-assets.config.ts). Keep it the same as `$themeColor` in `src/styles/theme.scss` and the
 * square in `public/favicon.svg`; `scripts/init.ts` sets all three.
 */
export const THEME_COLOR = "#403ebb";

/**
 * The Worker's workers.dev address: `<worker name>.<account subdomain>.workers.dev`. Pull requests'
 * previews are served beside it, at `<preview>-<worker name>.<account subdomain>.workers.dev`.
 * Sign-in emails link only to the site's own addresses (src/utils/authAllowedHosts.ts), and these
 * are among them. `scripts/init.ts` sets it.
 */
export const WORKERS_DEV_HOST = "flurry.drmercer.workers.dev";
