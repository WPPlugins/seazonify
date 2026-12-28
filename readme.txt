=== Seazonify ===
Contributors: imimofficial
Tags: seasonal, snow, christmas, holiday, animations
Requires at least: 5.0
Tested up to: 7.2
Stable tag: 1.0.7
Requires PHP: 7.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Add falling snow, Christmas lights, autumn leaves, fireworks, ambient audio, and promo banners to WordPress—100% local, fast, and GDPR-friendly.

== Description ==

Seazonify is the ultimate seasonal engagement and UX enrichment platform for WordPress. Whether you want a realistic **falling snow effect** for winter, **twinkling Christmas lights**, drifting **autumn leaves**, **cherry blossoms**, festive **fireworks**, calming **background audio**, or a customizable **holiday announcement bar**, Seazonify lets you transform your website’s atmosphere in one click.

Unlike generic snow, confetti, or holiday decoration plugins that rely on bloated third-party libraries or slow external CDNs, **Seazonify** is built with a **100% Local-First Architecture**. Every bundled CSS and JavaScript effect runs directly from the plugin package with zero external CDN dependencies.

### Why Store Owners & Creators Love Seazonify

*   **Ready-to-Use Seasonal Effects**: Instantly add falling snow, twinkling Christmas lights, 3D autumn leaves, spring blossoms, gentle rain, cozy fireplace audio, festive fireworks, holiday promo banners, countdowns, and a spin-to-win mystery wheel.
*   **Fast & Lightweight**: Only the effect you turn on is loaded, keeping your site smooth and responsive for every visitor.
*   **Privacy-Friendly by Design**: No visitor tracking, no advertising cookies, and no personal data collection.
*   **Live Preview Before Publishing**: Test how your site looks and sounds inside the WordPress Customizer before visitors ever see it.
*   **Zero Coding Needed**: Activate effects in one click, exclude checkout or cart pages, and turn everything off anytime.

== Features ==

### 1. Eye-Catching Visual Effects
Transform the mood of your site for any season or celebration:
*   **Weather**: Falling Snow, Gentle Rain, Thunderstorms, and Soft Mist.
*   **Nature**: Autumn Maple Leaves, Cherry Blossoms, Fireflies, and Spring Blooms.
*   **Holidays**: Christmas, New Year, Ramadan, Diwali, Republic Day, and more.

### 2. Relaxing Background Audio
Pair visuals with soft ambient soundscapes visitors can enjoy (and mute anytime):
*   **Nature Ambience**: Forest birds, ocean waves, and soft rainfall.
*   **Cozy Vibes**: Crackling fireplaces and gentle winter wind.
*   **Celebrations**: Curated festive audio for special events.

### 3. Holiday Promo Banners & Sales Combos
Promote seasonal offers with clean, customizable announcement bars (like **Holiday Promo Banner**) featuring one-click coupon copy, call-to-action buttons, custom brand colors, and smooth spacing that keeps your navigation menu clear.

### 4. Built for Everyday Site Owners
*   **1-Click On/Off & Live Preview**: Browse the library, turn effects on with one click, and preview changes live.
*   **Smart Page Controls**: Hide effects on Checkout, Cart, Account, or any page you choose, preview in Admin-Only mode, or turn them off on mobile.
*   **Visitor-Friendly & Accessible**: Automatically respects visitors who prefer reduced motion and stays lightweight when paused.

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

= How do I add falling snow or holiday lights to WordPress? =
Install and activate Seazonify, open **Seazonify > Explore Effects**, and activate any winter snow, snowfall, Christmas lights, autumn leaves, or holiday effect in one click—no coding or theme edits required. You can preview everything live inside the WordPress Customizer before publishing.

= Does it work with WooCommerce, Elementor, Divi, and other page builders? =
Yes. Seazonify layers effects safely over any WordPress theme or page builder—including WooCommerce, Gutenberg, Elementor, and Divi—with built-in page exclusions (Cart, Checkout, Account) and Shadow DOM isolation for campaign banners so your site CSS never breaks.

= Do I need to connect an account? =
No—you can skip onboarding and use all bundled local effects in Local Mode right away. Connecting your Seazonify account lets you link your site, auto-sync your API key on paid plans, and unlock Auto Seazonify’s Global Timeline, weather triggers, and Scheduler.

== Screenshots ==

1. **Quick Setup**: Get started in seconds with Local Mode or connect your Seazonify account.
2. **Live Preview**: See your seasonal effects in real time before showing them to visitors.
3. **Seasonal Effects Library**: Browse visual, ambient audio, and interactive campaign effects (promo banners, countdowns, and mystery wheel) in one place.
4. **Simple Controls**: Hide effects on checkout pages, toggle mobile visibility, and manage preferences easily.

== Changelog ==

= 1.0.7 =
* **New Seasonal Effects**: Added Crystal Snowfall (with interactive snow-dusted edges) and the spin-to-win Seasonal Mystery Wheel campaign effect.
* **Cleaner, Faster Local Library**: Streamlined the bundled effects library so everything included matches the live Seazonify collection.
* **Upgraded Free Controller**: Improved audio fade-in, timestamp resume across page loads, true visual effect cleanup on toggle off, and smoother keyboard/touch accessibility.

= 1.0.6 =
* **Fresh, Cleaner Dashboard**: Redesigned every screen (Dashboard, Explore Effects, Scheduler, Settings, and Onboarding) so everything feels faster and easier to use.
* **Customizable Holiday Promo Banner**: Launch seasonal sale bars with coupon copy buttons, call-to-action links, and full color/style controls—layered right alongside your favorite visual and audio effects.
* **Effects Included Locally**: Visual effects, ambient audio tracks, and interactive campaign effects ready to activate right away with no external loading.
* **Faster 1-Click Controls**: Turn effects on or off straight from the Explore page or Dashboard, and start instantly without creating an account.
* **Better Page & Visitor Controls**: Easily hide effects on Cart/Checkout pages, test privately in Admin-Only mode, turn effects off on mobile, and support visitors who prefer reduced motion.
* **WordPress 7.2 Ready**: Tested and ready for the latest version of WordPress.

= 1.0.5 =
* **Faster, Cleaner Loading**: All effects now load directly from your site for a smoother, more reliable visitor experience.
* **Improved Compatibility**: Better support across local, staging, and live WordPress sites.

= 1.0.4 =
* **Built-In Effects Library**: Bundled the full seasonal effects library directly inside the plugin for instant setup and better speed.
* **Reliability Fixes**: Fixed display issues in "International Women's Day" and "Autumn Leaves 3D".

= 1.0.3 =
* Stability improvements and clearer documentation.

= 1.0.2 =
* Faster loading and cleaner styling compatibility with WordPress themes.

= 1.0.0 =
* First public release of Seazonify.

== Upgrade Notice ==

= 1.0.7 =
Adds Crystal Snowfall and Seasonal Mystery Wheel, streamlines the local library, and upgrades the free controller with smoother audio and cleaner toggling.

= 1.0.6 =
Enjoy a brand-new dashboard, 1-click effect activation, customizable Holiday Promo Banners, page exclusions, and WordPress 7.2 support.

= 1.0.5 =
Recommended update for faster, more reliable loading across all WordPress sites.
