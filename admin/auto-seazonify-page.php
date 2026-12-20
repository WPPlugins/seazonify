<?php
if (!defined('ABSPATH')) {
    exit;
}

$seazonify_is_pro        = (bool) apply_filters('seazonify_is_pro', false);
$seazonify_dashboard_url = admin_url('admin.php?page=seazonify');
$seazonify_settings_url  = admin_url('admin.php?page=seazonify-settings');

$seazonify_plans = array(
    array(
        'name'     => __('Seed', 'seazonify'),
        'badge'    => __('Basic', 'seazonify'),
        'price'    => '$6',
        'tagline'  => __('For personal sites', 'seazonify'),
        'featured' => false,
        'features' => array(
            __('Seasonal & holiday effects', 'seazonify'),
            __('Custom effect scheduling', 'seazonify'),
            __('Preset seasonal campaigns', 'seazonify'),
            __('1 site • 50K visitors/mo', 'seazonify'),
            __('Basic Analytics', 'seazonify'),
        ),
        'cta'      => __('Get Seed', 'seazonify'),
        'url'      => 'https://seazonify.com/signup?plan=seed',
    ),
    array(
        'name'     => __('Sprout', 'seazonify'),
        'badge'    => __('Starter', 'seazonify'),
        'price'    => '$12',
        'tagline'  => __('For blogs & growing sites', 'seazonify'),
        'featured' => false,
        'features' => array(
            __('Everything in Seed', 'seazonify'),
            __('Brand-customizable campaigns', 'seazonify'),
            __('Custom URL exclusions', 'seazonify'),
            __('Up to 3 sites • 150K visitors/mo', 'seazonify'),
            __('Campaign & Site Analytics', 'seazonify'),
        ),
        'cta'      => __('Get Sprout', 'seazonify'),
        'url'      => 'https://seazonify.com/signup?plan=sprout',
    ),
    array(
        'name'     => __('Bloom', 'seazonify'),
        'badge'    => __('Most Popular', 'seazonify'),
        'price'    => '$24',
        'tagline'  => __('For active brands & stores', 'seazonify'),
        'featured' => true,
        'features' => array(
            __('Everything in Sprout', 'seazonify'),
            __('Weather-responsive effects', 'seazonify'),
            __('Location-based intelligence', 'seazonify'),
            __('Up to 5 sites • 500K visitors/mo', 'seazonify'),
            __('Email support', 'seazonify'),
        ),
        'cta'      => __('Choose Bloom', 'seazonify'),
        'url'      => 'https://seazonify.com/signup?plan=bloom',
    ),
    array(
        'name'     => __('Thrive', 'seazonify'),
        'badge'    => __('Agency', 'seazonify'),
        'price'    => '$48',
        'tagline'  => __('For agencies & high-traffic teams', 'seazonify'),
        'featured' => false,
        'features' => array(
            __('Everything in Bloom', 'seazonify'),
            __('Custom effect uploads', 'seazonify'),
            __('White labeling & live support', 'seazonify'),
            __('Up to 10 sites • 1.5M visitors/mo', 'seazonify'),
        ),
        'cta'      => __('Get Thrive', 'seazonify'),
        'url'      => 'https://seazonify.com/signup?plan=thrive',
    ),
);
?>

<div class="sz-dash-wrap">
    <!-- Header -->
    <div class="sz-dash-header">
        <div>
            <h1 class="sz-dash-title">
                <?php esc_html_e('Seasonal Campaigns on ', 'seazonify'); ?><span class="sz-brand-accent"><?php esc_html_e('Autopilot', 'seazonify'); ?></span>
            </h1>
            <p class="sz-dash-subtitle">
                <?php esc_html_e('Static websites feel forgettable. Auto Seazonify turns every holiday, festival, and weather shift into a memorable visitor experience that lifts engagement—with zero manual upkeep.', 'seazonify'); ?>
            </p>
        </div>

        <div class="sz-dash-header-actions">
            <a href="https://seazonify.com/auto-seazonify" target="_blank" rel="noopener noreferrer" class="sz-dash-btn sz-dash-btn-primary">
                <?php esc_html_e('Start Seasonal Campaigns', 'seazonify'); ?>
            </a>
            <a href="<?php echo esc_url($seazonify_dashboard_url); ?>" class="sz-dash-btn sz-dash-btn-secondary">
                <?php esc_html_e('Dashboard', 'seazonify'); ?>
            </a>
        </div>
    </div>

    <!-- Why Seasonal Campaigns Matter (Product Outcomes) -->
    <div class="sz-section-head">
        <h2><?php esc_html_e('Why Seasonal Campaigns Work', 'seazonify'); ?></h2>
        <span class="sz-ui-badge sz-ui-badge-slate"><?php esc_html_e('Global Timeline + Custom Scheduler + Analytics', 'seazonify'); ?></span>
    </div>

    <div class="sz-matrix-4">
        <div class="sz-auto-feature-card">
            <span class="dashicons dashicons-heart"></span>
            <h3><?php esc_html_e('Memorable First Impressions', 'seazonify'); ?></h3>
            <p><?php esc_html_e('Atmosphere makes your site feel alive and cared for—keeping visitors exploring longer instead of bouncing.', 'seazonify'); ?></p>
        </div>
        <div class="sz-auto-feature-card">
            <span class="dashicons dashicons-megaphone"></span>
            <h3><?php esc_html_e('Higher Campaign Conversions', 'seazonify'); ?></h3>
            <p><?php esc_html_e('Match seasonal promotions, launches, and holidays with timely visual & audio cues that drive action.', 'seazonify'); ?></p>
        </div>
        <div class="sz-auto-feature-card">
            <span class="dashicons dashicons-admin-site-alt3"></span>
            <h3><?php esc_html_e('Local Cultural & Weather Fit', 'seazonify'); ?></h3>
            <p><?php esc_html_e('Celebrate each visitor’s regional festivals and live weather automatically in their own timezone.', 'seazonify'); ?></p>
        </div>
        <div class="sz-auto-feature-card">
            <span class="dashicons dashicons-performance"></span>
            <h3><?php esc_html_e('Zero Speed Penalty', 'seazonify'); ?></h3>
            <p><?php esc_html_e('Lightweight 60fps effects that never block content, hurt Core Web Vitals, or require manual cleanup.', 'seazonify'); ?></p>
        </div>
    </div>

    <!-- Pricing Matrix -->
    <div class="sz-section-head">
        <h2>
            <?php esc_html_e('Simple, Transparent ', 'seazonify'); ?><span class="sz-brand-accent"><?php esc_html_e('Pricing', 'seazonify'); ?></span>
        </h2>
        <a href="https://seazonify.com/pricing" target="_blank" rel="noopener noreferrer" class="sz-dash-link">
            <?php esc_html_e('Yearly (2 months free) & INR on seazonify.com →', 'seazonify'); ?>
        </a>
    </div>

    <div class="sz-matrix-4" style="margin-bottom: 22px;">
        <?php foreach ($seazonify_plans as $seazonify_plan) : ?>
            <div class="sz-auto-plan-card <?php echo $seazonify_plan['featured'] ? 'is-featured' : ''; ?>">
                <div>
                    <span class="sz-ui-badge <?php echo $seazonify_plan['featured'] ? 'sz-ui-badge-indigo' : 'sz-ui-badge-slate'; ?>">
                        <?php echo esc_html($seazonify_plan['badge']); ?>
                    </span>
                </div>
                <h3><?php echo esc_html($seazonify_plan['name']); ?></h3>
                <div class="sz-auto-plan-price">
                    <strong><?php echo esc_html($seazonify_plan['price']); ?></strong>
                    <span><?php esc_html_e('/ month', 'seazonify'); ?></span>
                </div>
                <p class="sz-auto-plan-tagline"><?php echo esc_html($seazonify_plan['tagline']); ?></p>
                <ul class="sz-auto-plan-list">
                    <?php foreach ($seazonify_plan['features'] as $seazonify_feat) : ?>
                        <li>
                            <span class="dashicons dashicons-yes"></span>
                            <span><?php echo esc_html($seazonify_feat); ?></span>
                        </li>
                    <?php endforeach; ?>
                </ul>
                <a
                    href="<?php echo esc_url($seazonify_plan['url']); ?>"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="sz-dash-btn <?php echo $seazonify_plan['featured'] ? 'sz-dash-btn-primary' : 'sz-dash-btn-secondary'; ?> sz-dash-btn-full"
                >
                    <?php echo esc_html($seazonify_plan['cta']); ?>
                </a>
            </div>
        <?php endforeach; ?>
    </div>

    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; font-size:13px; color:#94a3b8;">
        <span>
            <?php echo $seazonify_is_pro
                ? esc_html__('Auto Seazonify is active on this site.', 'seazonify')
                : esc_html__('Already have an Auto Seazonify account?', 'seazonify'); ?>
        </span>
        <a href="<?php echo esc_url($seazonify_settings_url); ?>" class="sz-dash-link"><?php esc_html_e('Manage Connection in Settings →', 'seazonify'); ?></a>
    </div>
</div>
