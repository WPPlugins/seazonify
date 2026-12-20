=== Seazonify ===
Contributors: imimofficial
Tags: seasonal, effects, snow, animations, customizer
Requires at least: 5.0
Tested up to: 7.2
Stable tag: 1.0.6
Requires PHP: 7.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Empower your site with high-performance seasonal visual and audio effects designed to boost engagement and delight visitors year-round.

== Description ==

Seazonify is the ultimate seasonal engagement and UX enrichment platform for WordPress. Whether it is the magic of falling snow in winter, the serenity of autumn leaves in the fall, or festive fireworks for a celebration, Seazonify allows you to transform your website’s atmosphere with a single click.

Unlike generic effect plugins that rely on bloated third-party libraries or slow external CDNs, **Seazonify** is built with a **100% Local-First Architecture**. Every bundled effect runs directly from the plugin package with zero external CDN dependencies.

### Why Choose Seazonify?

*   **Premium Library**: Access 45+ high-fidelity visual, audio, and campaign combo effects, including 3D maple leaves, realistic rainfall, crackling fireplaces, and holiday themes.
*   **Performance First**: Built with modern CSS3 and GPU-accelerated JavaScript, our effects are designed to be "invisible" to your site's performance, ensuring zero impact on your Core Web Vitals.
*   **Total Privacy**: Seazonify does not track your visitors, collect personal data, or use external cookies. We are 100% GDPR compliant by design.
*   **Live Customizer Integration**: Preview your seasonal transformation in real-time. Layer visual, audio, and customizable combo campaigns together in the native WordPress Customizer before your visitors ever see them.
*   **Enterprise-Grade Reliability**: Our "Self-Healing Asset Resolver" dynamically resolves file paths locally, ensuring your effects work perfectly on development, staging, and production domains without manual configuration.

== Features ==

### 1. High-Performance Visual Effects
From subtle ambient particles to cinematic overlays, our visuals use hardware-accelerated rendering:
*   **Weather**: Realistic Snow, Rain, Thunderstorms, and Mist.
*   **Nature**: 3D Maple Leaves, Cherry Blossoms, Fireflies, and Spring Blooms.
*   **Holidays**: Christmas, New Year, Ramadan, Diwali, Republic Day, and more.

### 2. Immersive Audio Soundscapes
Create a complete sensory experience by layering audio effects that play seamlessly in the background:
*   **Nature Ambience**: Forest birds, ocean waves, and gentle rain.
*   **Cozy Interiors**: Crackling fireplaces and ambient wind.
*   **Special events**: Curated audio for festive celebrations.

### 3. Customizable Campaign Combos
Run high-converting seasonal announcement bars and promo campaigns (like **Holiday Promo Banner**) with coupon copy buttons, CTAs, header-safe page push, and live Customizer controls for colors, hover states, borders, shimmer, and spacing—layered cleanly alongside any visual and audio effect.

### 4. Admin, Visibility & Accessibility Tools
*   **1-Click Activation & Live Customizer**: Activate bundled effects directly from Explore Effects or preview live in the WordPress Customizer.
*   **Visibility & Exclusions**: Exclude specific pages (like Checkout, Cart, or Account), test in Admin-Only Preview Mode, or disable on mobile devices.
*   **Accessibility & Performance**: Built-in `prefers-reduced-motion` support, low-priority script loading, and lazy asset loading so zero assets load when effects are paused.
*   **Security Built-in**: Follows strict WordPress.org coding standards, with no `eval()` or unauthorized remote calls.

== External services ==

Seazonify uses a minimal, secure connection to our backend exclusively for account lifecycle management.

= 1. Seazonify API (https://api.seazonify.com) =

This is our authentication and connectivity bridge. It is used ONLY for the initial connection between your WordPress site and your Seazonify account.

**Key Technical Details:**
*   **OTP-Based Auth (Optional)**: Securely connect using a one-time password (OTP) instead of sharing sensitive account credentials—or skip and use Local Mode.
*   **Connectivity Status**: When connected, the plugin occasionally pings the `/api/plugin/v1/status` endpoint to verify your account status and sync your active API key on paid plans.
*   **ZERO Local Data Export**: No visitor data, site content, or administrative logs are ever sent to our API.
*   **Bundled Assets**: NO effect metadata, scripts, images, or audio files are fetched from this API. 100% of the libraries are bundled locally for maximum speed and security.

**Service Documents:**
*   [Terms of Service](https://seazonify.com/terms)
*   [Privacy Policy](https://seazonify.com/privacy)

== Source Code & Build Tools ==

Seazonify is fully committed to the Open Source spirit of the WordPress community. While we include minified assets for production efficiency, we maintain 100% source code transparency.

*   **Official GitHub**: [https://github.com/akhtarx/seazonify](https://github.com/akhtarx/seazonify)
*   **Transparency Mapping**: Every minified production asset in `dist/` maps directly to its human-readable counterpart in `src/` (and the frontend controller is shipped directly in `admin/js/seazonify.js`).

== Installation ==

Seazonify is designed for a frictionless setup process:

1.  Download the plugin from the WordPress repository.
2.  Upload the `seazonify` folder to your `/wp-content/plugins/` directory.
3.  Activate the plugin through the **'Plugins'** menu in WordPress.
4.  Navigate to the new **Seazonify** menu in your admin sidebar.
5.  Follow the simple on-screen instructions to connect your Seazonify account (or skip to use Local Mode) and start exploring the effects library.

== Frequently Asked Questions ==

= Does this plugin affect my SEO or page load speed? =
No. Seazonify is built with performance as a primary goal. It uses native browser APIs and GPU acceleration. We also utilize lazy-loading so that if no effect is active, zero secondary assets are loaded.

= Is it mobile-friendly? =
Yes! All visual effects are responsive. We also include a "Disable on Mobile" toggle for sites that prefer a more traditional mobile experience.

= Can I use it on a Multisite network? =
Absolutely. Seazonify is fully compatible with WordPress Multisite installations.

= Do I need to connect an account? =
No—you can skip onboarding and use all bundled local effects in Local Mode right away. Connecting your Seazonify account lets you link your site, auto-sync your API key on paid plans, and unlock Auto Seazonify’s Global Timeline, weather triggers, and Scheduler.

== Screenshots ==

1. **Secure Connectivity**: Connect your site using our modern, OTP-based authentication system.
2. **Real-Time Preview**: Our Live Customizer integration allows you to see the "Magic" before you publish it.
3. **The Effects Library**: Browse through 45+ high-quality visual, audio, and combo effects with ease.
4. **Advanced Controls**: Fine-tune your plugin behavior with global settings and performance toggles.

== Changelog ==

= 1.0.6 =
* **Admin UI Redesign**: Unified dark slate interface across Dashboard, Explore Effects, Scheduler, Settings, Auto Seazonify, and Onboarding.
* **Customizable Combos & Layering**: Added customizable **Holiday Promo Banner (`v1.0.2`)** with live Customizer controls (colors, hover states, borders, shimmer, spacing), Shadow DOM style isolation, and simultaneous Visual + Audio + Combo support.
* **Expanded Local Library**: Synced 38 visual, 8 audio, and 1 combo effect locally with zero external CDN dependencies.
* **1-Click Controls**: Added direct effect activation from Explore Effects, 1-click live toggle on the Dashboard, and Local Mode skip + OTP resend cooldown in Onboarding.
* **Visibility & Accessibility**: Added searchable Exclude Pages picker, Admin-Only Preview Mode, Disable on Mobile, Respect Reduced Motion (`prefers-reduced-motion`), Low-Priority Script Loading, Clear Cache, and Reset to Defaults.
* **Updated Controller**: Upgraded to `admin/js/seazonify.js` with Shadow DOM UI isolation, `data-sidebar` support (hidden by default unless enabled), `Ctrl+Shift+Z` / `Cmd+Shift+Z`, and two-finger double-tap.
* **WordPress Compatibility**: Tested up to WordPress 7.2.

= 1.0.5 =
* **Compliance Hardening**: Removed all remaining remote CDN references flagged in the latest review pass.
* **Source Transparency**: Added explicit mapping and documentation for all minified production assets.
* **Architecture**: Unified the dynamic asset resolver for 100% local, environment-agnostic loading.

= 1.0.4 =
* **Ultimate Localization**: Transitioned to a 100% bundled, local-first architecture. Our entire effects library is now part of the plugin package.
* **Self-Healing Path Resolver**: Implemented dynamic site-aware pathing to prevent broken assets on migrations.
* **Security**: Total elimination of external CDN dependencies (jsDelivr/GitHub).
* **Fixes**: Resolved asset path issues in "International Women's Day" and "Autumn Leaves 3D".

= 1.0.3 =
* Refined rate limiter transient prefixes for repository compliance.
* Extensive documentation updates.

= 1.0.2 =
* Localized main engine and removed inline styling.

= 1.0.0 =
* Initial public release.

== Upgrade Notice ==

= 1.0.6 =
Major admin UI refresh, 1-click effect activation, page exclusions, reduced-motion accessibility, updated controller, and WordPress 7.2 compatibility.

= 1.0.5 =
Critical update for full repository compliance and improved local performance. Ensures all assets load correctly in all WordPress environments.
