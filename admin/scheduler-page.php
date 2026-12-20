<?php
if (!defined('ABSPATH')) {
    exit;
}

$seazonify_is_pro = (bool) apply_filters('seazonify_is_pro', false);
$seazonify_auto_url = admin_url('admin.php?page=seazonify-auto');
$seazonify_thumb_base = SEAZONIFY_EFFECTS_URL . 'visual/thumbnails/';

$seazonify_scenarios = array(
    'winter' => array(
        'label' => __('Christmas & Winter', 'seazonify'),
        'context' => __('Dec 24 • New York • 1°C', 'seazonify'),
        'trigger' => __('Global Timeline (Dec 20 – Jan 02)', 'seazonify'),
        'effect' => __('Merry Christmas Snowfall', 'seazonify'),
        'result' => __('Festive warmth with zero manual setup', 'seazonify'),
        'banner' => __('Winter Holiday — Seasonal offers live through Jan 2', 'seazonify'),
        'cta' => __('Explore Offers', 'seazonify'),
        'image' => $seazonify_thumb_base . 'merry-christmas.webp',
    ),
    'newyear' => array(
        'label' => __('New Year’s Eve', 'seazonify'),
        'context' => __('Dec 31 • Tokyo • 23:55 Local', 'seazonify'),
        'trigger' => __('Global Timeline (Timezone Midnight)', 'seazonify'),
        'effect' => __('New Year Fireworks', 'seazonify'),
        'result' => __('Celebrates midnight in each visitor’s city', 'seazonify'),
        'banner' => __('Happy New Year — Ring in the new year with us', 'seazonify'),
        'cta' => __('See Highlights', 'seazonify'),
        'image' => $seazonify_thumb_base . 'happy-new-year.webp',
    ),
    'spring' => array(
        'label' => __('Spring Blossom', 'seazonify'),
        'context' => __('Apr 05 • Paris • 16°C', 'seazonify'),
        'trigger' => __('Seasonal Transition (Spring)', 'seazonify'),
        'effect' => __('Spring Bloom Petals', 'seazonify'),
        'result' => __('Fresh seasonal refresh for spring launches', 'seazonify'),
        'banner' => __('Spring Collection — Fresh arrivals for the new season', 'seazonify'),
        'cta' => __('View Collection', 'seazonify'),
        'image' => $seazonify_thumb_base . 'spring-bloom.webp',
    ),
    'autumn' => array(
        'label' => __('Autumn Leaves', 'seazonify'),
        'context' => __('Oct 18 • Toronto • 12°C', 'seazonify'),
        'trigger' => __('Seasonal Transition (Autumn)', 'seazonify'),
        'effect' => __('Autumn Leaves 3D', 'seazonify'),
        'result' => __('Warm fall atmosphere that lifts time-on-site', 'seazonify'),
        'banner' => __('Autumn Edit — Cozy essentials for cooler days', 'seazonify'),
        'cta' => __('Browse Now', 'seazonify'),
        'image' => $seazonify_thumb_base . 'autumn-leaves-3d.webp',
    ),
    'rain' => array(
        'label' => __('Rainy Weather', 'seazonify'),
        'context' => __('Live Weather • London • Rain 11°C', 'seazonify'),
        'trigger' => __('Weather Trigger (Rain / Drizzle)', 'seazonify'),
        'effect' => __('Classic Rainfall + Ambience', 'seazonify'),
        'result' => __('Reacts live to each visitor’s forecast', 'seazonify'),
        'banner' => __('Rainy Day Mood — Curated indoor picks for today', 'seazonify'),
        'cta' => __('Browse Picks', 'seazonify'),
        'image' => $seazonify_thumb_base . 'rainfall-classic.webp',
    ),
    'valentine' => array(
        'label' => __('Valentine’s Day', 'seazonify'),
        'context' => __('Feb 14 • Global • Local Time', 'seazonify'),
        'trigger' => __('Global Timeline (Feb 10 – Feb 14)', 'seazonify'),
        'effect' => __('Floating Hearts', 'seazonify'),
        'result' => __('Captures seasonal gift & promo intent', 'seazonify'),
        'banner' => __('Valentine’s Week — Thoughtful gifts & special offers', 'seazonify'),
        'cta' => __('Shop Gifts', 'seazonify'),
        'image' => $seazonify_thumb_base . 'valentine.webp',
    ),
);
?>

<div class="sz-dash-wrap">
    <!-- Header -->
    <div class="sz-dash-header">
        <div>
            <h1 class="sz-dash-title">
                <?php esc_html_e('Seasonal ', 'seazonify'); ?><span
                    class="sz-brand-accent"><?php esc_html_e('Scheduler', 'seazonify'); ?></span>
            </h1>
            <p class="sz-dash-subtitle">
                <?php esc_html_e('Preview how Auto Seazonify’s Global Timeline, weather triggers, and custom campaigns appear on a live site.', 'seazonify'); ?>
            </p>
        </div>

        <?php if (!$seazonify_is_pro): ?>
            <div class="sz-dash-header-actions">
                <a href="<?php echo esc_url($seazonify_auto_url); ?>" class="sz-dash-btn sz-dash-btn-primary">
                    <span class="dashicons dashicons-lock"></span>
                    <?php esc_html_e('Unlock Scheduler', 'seazonify'); ?>
                </a>
            </div>
        <?php endif; ?>
    </div>

    <?php if ($seazonify_is_pro): ?>
        <?php do_action('seazonify_scheduler_pro_content'); ?>
    <?php else: ?>
        <div class="sz-dash-card">
            <div class="sz-dash-card-head">
                <h2><?php esc_html_e('Simulated Campaign Presets', 'seazonify'); ?></h2>
                <span
                    class="sz-ui-badge sz-ui-badge-indigo"><?php esc_html_e('Requires Auto Seazonify', 'seazonify'); ?></span>
            </div>

            <!-- Worldwide Preset Switcher -->
            <div class="sz-sim-bar" id="sz-sim-bar">
                <?php $seazonify_first = true;
                foreach ($seazonify_scenarios as $seazonify_key => $seazonify_sc): ?>
                    <button type="button" class="sz-sim-btn <?php echo $seazonify_first ? 'is-active' : ''; ?>"
                        data-scenario="<?php echo esc_attr($seazonify_key); ?>">
                        <?php echo esc_html($seazonify_sc['label']); ?>
                    </button>
                        <?php $seazonify_first = false; endforeach; ?>
            </div>

            <!-- Realistic Browser Simulation -->
            <div class="sz-browser-frame">
                <div class="sz-browser-top">
                    <div class="sz-browser-dots"><span></span><span></span><span></span></div>
                    <span class="sz-browser-url">yourwebsite.com</span>
                    <span style="width:42px;"></span>
                </div>

                <div class="sz-browser-viewport">
                    <img id="sz-sim-img" class="sz-browser-bg"
                        src="<?php echo esc_url($seazonify_scenarios['winter']['image']); ?>"
                        alt="<?php esc_attr_e('Campaign Preview', 'seazonify'); ?>">
                </div>
            </div>

            <!-- 3-Cell Summary Strip -->
            <div class="sz-sim-proof-row">
                <div class="sz-sim-proof-cell">
                    <span><?php esc_html_e('Trigger', 'seazonify'); ?></span>
                    <strong id="sz-sim-trigger"><?php echo esc_html($seazonify_scenarios['winter']['trigger']); ?></strong>
                </div>
                <div class="sz-sim-proof-cell">
                    <span><?php esc_html_e('Matched Effect', 'seazonify'); ?></span>
                    <strong id="sz-sim-effect"><?php echo esc_html($seazonify_scenarios['winter']['effect']); ?></strong>
                </div>
                <div class="sz-sim-proof-cell">
                    <span><?php esc_html_e('Result', 'seazonify'); ?></span>
                    <strong id="sz-sim-result"><?php echo esc_html($seazonify_scenarios['winter']['result']); ?></strong>
                </div>
            </div>

            <div class="sz-inline-links"
                style="justify-content:space-between; align-items:center; margin-top:4px; padding-top:12px;">
                <span style="font-size:12.5px; color:#94a3b8;">
                    <?php esc_html_e('Global Timeline runs automatically year-round; Scheduler adds custom rules.', 'seazonify'); ?>
                </span>
                <a href="<?php echo esc_url($seazonify_auto_url); ?>" class="sz-dash-link">
                    <?php esc_html_e('View Auto Seazonify Plans →', 'seazonify'); ?>
                </a>
            </div>
        </div>

        <script>
            (function () {
                var scenarios = <?php echo wp_json_encode($seazonify_scenarios); ?>;
                var btns = document.querySelectorAll('#sz-sim-bar .sz-sim-btn');
                var imgEl = document.getElementById('sz-sim-img');
                var triggerEl = document.getElementById('sz-sim-trigger');
                var effectEl = document.getElementById('sz-sim-effect');
                var resultEl = document.getElementById('sz-sim-result');

                btns.forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        var key = btn.getAttribute('data-scenario');
                        var sc = scenarios[key];
                        if (!sc) return;
                        btns.forEach(function (b) { b.classList.remove('is-active'); });
                        btn.classList.add('is-active');
                        if (imgEl) imgEl.src = sc.image;
                        if (triggerEl) triggerEl.textContent = sc.trigger;
                        if (effectEl) effectEl.textContent = sc.effect;
                        if (resultEl) resultEl.textContent = sc.result;
                    });
                });
            })();
        </script>
    <?php endif; ?>
</div>