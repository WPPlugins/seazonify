<?php
if (!defined('ABSPATH')) {
    exit;
}

$seazonify_settings = get_option('seazonify_settings', array());
$seazonify_admin = new Seazonify_Admin();
$seazonify_conn = $seazonify_admin->get_connection_status();
$seazonify_is_pro = (bool) apply_filters('seazonify_is_pro', false);

$seazonify_engine_enabled = !empty($seazonify_settings['enabled']);
$seazonify_visual_id = !empty($seazonify_settings['visual_effect']) ? $seazonify_settings['visual_effect'] : '';
$seazonify_combo_id = !empty($seazonify_settings['combo_effect']) ? $seazonify_settings['combo_effect'] : '';
$seazonify_audio_id = !empty($seazonify_settings['audio_effect']) ? $seazonify_settings['audio_effect'] : '';

$seazonify_visual_data = $seazonify_visual_id
    ? Seazonify_Effects::get_effect($seazonify_visual_id, 'visual')
    : ($seazonify_combo_id ? Seazonify_Effects::get_effect($seazonify_combo_id, 'combo') : null);
$seazonify_audio_data = $seazonify_audio_id ? Seazonify_Effects::get_effect($seazonify_audio_id, 'audio') : null;

$seazonify_active_v_id = $seazonify_visual_id ? $seazonify_visual_id : $seazonify_combo_id;
$seazonify_visual_name = !empty($seazonify_visual_data['name']) ? $seazonify_visual_data['name'] : ($seazonify_active_v_id ? $seazonify_active_v_id : __('None selected', 'seazonify'));
$seazonify_visual_desc = !empty($seazonify_visual_data['description']) ? $seazonify_visual_data['description'] : __('Choose falling snow, autumn leaves, fireworks, or festive lights.', 'seazonify');
$seazonify_visual_thumb = !empty($seazonify_visual_data['thumbnail']) ? $seazonify_visual_data['thumbnail'] : '';

$seazonify_audio_name = !empty($seazonify_audio_data['name']) ? $seazonify_audio_data['name'] : ($seazonify_audio_id ? $seazonify_audio_id : __('None selected', 'seazonify'));
$seazonify_audio_desc = !empty($seazonify_audio_data['description']) ? $seazonify_audio_data['description'] : __('Optional ambient soundscape with a mute button for visitors.', 'seazonify');
$seazonify_audio_thumb = !empty($seazonify_audio_data['thumbnail']) ? $seazonify_audio_data['thumbnail'] : '';

$seazonify_user_name = !empty($seazonify_conn['user']['name']) ? $seazonify_conn['user']['name'] : __('Guest User', 'seazonify');
$seazonify_user_email = !empty($seazonify_conn['user']['email']) ? $seazonify_conn['user']['email'] : __('Local mode', 'seazonify');
$seazonify_plan_name = !empty($seazonify_conn['plan']) ? $seazonify_conn['plan'] : __('Free (Local)', 'seazonify');
$seazonify_connected_at = !empty($seazonify_conn['connected_at'])
    ? date_i18n(get_option('date_format'), strtotime($seazonify_conn['connected_at']))
    : __('N/A', 'seazonify');
$seazonify_is_connected = !empty($seazonify_conn) || !empty($seazonify_settings['app_token']);

$seazonify_customizer_url = admin_url('customize.php?autofocus[section]=seazonify_section');
$seazonify_explore_url = admin_url('admin.php?page=seazonify-explore');
$seazonify_auto_url = admin_url('admin.php?page=seazonify-auto');
$seazonify_scheduler_url = admin_url('admin.php?page=seazonify-scheduler');
$seazonify_settings_url = admin_url('admin.php?page=seazonify-settings');
$seazonify_site_url = home_url('/');
?>

<div class="sz-dash-wrap">
    <!-- 1. Clear Product Header -->
    <div class="sz-dash-header">
        <div>
            <h1 class="sz-dash-title">
                <?php esc_html_e('Welcome to ', 'seazonify'); ?><span
                    class="sz-brand-accent"><?php esc_html_e('Seazonify', 'seazonify'); ?></span>
            </h1>
            <p class="sz-dash-subtitle">
                <?php esc_html_e('Seasonal animations and ambient audio for your WordPress site.', 'seazonify'); ?>
            </p>
        </div>

        <div class="sz-dash-header-actions">
            <a href="<?php echo esc_url($seazonify_explore_url); ?>" class="sz-dash-btn sz-dash-btn-primary">
                <?php esc_html_e('Choose an Effect', 'seazonify'); ?>
            </a>
            <a href="<?php echo esc_url($seazonify_customizer_url); ?>" class="sz-dash-btn sz-dash-btn-secondary">
                <?php esc_html_e('Live Preview', 'seazonify'); ?>
            </a>
        </div>
    </div>

    <!-- 2. How Seazonify Works (3 Clear Steps for New Users) -->
    <div class="sz-how-grid">
        <div class="sz-how-step">
            <div>
                <div class="sz-how-num"><?php esc_html_e('Step 01', 'seazonify'); ?></div>
                <h3><?php esc_html_e('Pick an Effect', 'seazonify'); ?></h3>
                <p><?php esc_html_e('Activate a bundled visual or audio effect in one click.', 'seazonify'); ?></p>
            </div>
            <a href="<?php echo esc_url($seazonify_explore_url); ?>"
                class="sz-dash-link"><?php esc_html_e('Browse Effects →', 'seazonify'); ?></a>
        </div>

        <div class="sz-how-step">
            <div>
                <div class="sz-how-num"><?php esc_html_e('Step 02', 'seazonify'); ?></div>
                <h3><?php esc_html_e('Set Visibility', 'seazonify'); ?></h3>
                <p><?php esc_html_e('Preview in Customizer or exclude checkout and account pages.', 'seazonify'); ?></p>
            </div>
            <a href="<?php echo esc_url($seazonify_settings_url); ?>"
                class="sz-dash-link"><?php esc_html_e('Settings →', 'seazonify'); ?></a>
        </div>

        <div class="sz-how-step">
            <div>
                <div class="sz-how-num"><?php esc_html_e('Step 03', 'seazonify'); ?></div>
                <h3><?php esc_html_e('Automate', 'seazonify'); ?></h3>
                <p><?php esc_html_e('Sync holidays, weather, and campaigns with Auto Seazonify.', 'seazonify'); ?></p>
            </div>
            <a href="<?php echo esc_url($seazonify_scheduler_url); ?>"
                class="sz-dash-link"><?php esc_html_e('See Preview →', 'seazonify'); ?></a>
        </div>
    </div>

    <!-- 3. Currently Active on Your Website -->
    <div class="sz-stage-card">
        <div class="sz-stage-split">
            <div class="sz-stage-slot">
                <div class="sz-stage-thumb">
                    <?php if (!empty($seazonify_visual_thumb)): ?>
                        <img src="<?php echo esc_url($seazonify_visual_thumb); ?>"
                            alt="<?php echo esc_attr($seazonify_visual_name); ?>">
                    <?php else: ?>
                        <span class="dashicons dashicons-sparkles"></span>
                    <?php endif; ?>
                </div>
                <div class="sz-stage-info">
                    <div class="sz-stage-label"><?php esc_html_e('Visual Effect', 'seazonify'); ?></div>
                    <h2 class="sz-stage-name" title="<?php echo esc_attr($seazonify_visual_name); ?>">
                        <?php echo esc_html($seazonify_visual_name); ?>
                    </h2>
                    <p class="sz-stage-desc" title="<?php echo esc_attr($seazonify_visual_desc); ?>">
                        <?php echo esc_html($seazonify_visual_desc); ?>
                    </p>
                </div>
                <a href="<?php echo esc_url($seazonify_explore_url); ?>"
                    class="sz-dash-btn sz-dash-btn-secondary sz-dash-btn-sm">
                    <?php echo $seazonify_active_v_id ? esc_html__('Change', 'seazonify') : esc_html__('Pick One', 'seazonify'); ?>
                </a>
            </div>

            <div class="sz-stage-slot">
                <div class="sz-stage-thumb">
                    <?php if (!empty($seazonify_audio_thumb)): ?>
                        <img src="<?php echo esc_url($seazonify_audio_thumb); ?>"
                            alt="<?php echo esc_attr($seazonify_audio_name); ?>">
                    <?php else: ?>
                        <span class="dashicons dashicons-format-audio"></span>
                    <?php endif; ?>
                </div>
                <div class="sz-stage-info">
                    <div class="sz-stage-label"><?php esc_html_e('Audio Ambience', 'seazonify'); ?></div>
                    <h2 class="sz-stage-name" title="<?php echo esc_attr($seazonify_audio_name); ?>">
                        <?php echo esc_html($seazonify_audio_name); ?>
                    </h2>
                    <p class="sz-stage-desc" title="<?php echo esc_attr($seazonify_audio_desc); ?>">
                        <?php echo esc_html($seazonify_audio_desc); ?>
                    </p>
                </div>
                <a href="<?php echo esc_url($seazonify_explore_url); ?>"
                    class="sz-dash-btn sz-dash-btn-secondary sz-dash-btn-sm">
                    <?php echo $seazonify_audio_id ? esc_html__('Change', 'seazonify') : esc_html__('Add Audio', 'seazonify'); ?>
                </a>
            </div>
        </div>

        <div class="sz-stage-footer">
            <div class="sz-stage-status">
                <button type="button" id="sz-toggle-engine-btn"
                    class="sz-dash-pill <?php echo $seazonify_engine_enabled ? 'is-on' : 'is-off'; ?>"
                    style="border:none; cursor:pointer;"
                    title="<?php esc_attr_e('Click to turn effects on or off', 'seazonify'); ?>">
                    <?php echo $seazonify_engine_enabled ? esc_html__('Effects Active', 'seazonify') : esc_html__('Effects Paused', 'seazonify'); ?>
                </button>
                <span id="sz-engine-status-text">
                    <?php echo $seazonify_engine_enabled
                        ? esc_html__('Visible to visitors', 'seazonify')
                        : esc_html__('Hidden from visitors', 'seazonify'); ?>
                </span>
            </div>

            <div class="sz-stage-footer-links">
                <a href="<?php echo esc_url($seazonify_customizer_url); ?>"
                    class="sz-dash-link"><?php esc_html_e('Customizer', 'seazonify'); ?></a>
                <a href="<?php echo esc_url($seazonify_site_url); ?>" target="_blank" rel="noopener noreferrer"
                    class="sz-dash-link"><?php esc_html_e('View Site →', 'seazonify'); ?></a>
            </div>
        </div>
    </div>

    <?php do_action('seazonify_dashboard_pro_banner'); ?>

    <!-- 4. Upgrade & Account -->
    <div class="sz-dash-grid">
        <?php if (!$seazonify_is_pro): ?>
            <div class="sz-auto-card">
                <span class="sz-ui-badge sz-ui-badge-indigo"><?php esc_html_e('Auto Seazonify', 'seazonify'); ?></span>
                <h2>
                    <?php esc_html_e('Turn seasonal moments into ', 'seazonify'); ?><span
                        class="sz-brand-accent"><?php esc_html_e('engagement', 'seazonify'); ?></span>
                </h2>
                <p>
                    <?php esc_html_e('Automate seasonal campaigns with Global Timeline, weather triggers, and analytics.', 'seazonify'); ?>
                </p>

                <div class="sz-promo-actions">
                    <a href="<?php echo esc_url($seazonify_auto_url); ?>" class="sz-dash-btn sz-dash-btn-primary">
                        <?php esc_html_e('Explore Auto Seazonify', 'seazonify'); ?>
                    </a>
                    <a href="https://seazonify.com/pricing" target="_blank" rel="noopener noreferrer"
                        class="sz-dash-btn sz-dash-btn-secondary">
                        <?php esc_html_e('See Pricing', 'seazonify'); ?>
                    </a>
                </div>

                <div class="sz-inline-links"
                    style="justify-content:space-between; align-items:center; margin-top:16px; padding-top:14px;">
                    <span
                        style="font-size:12.5px; color:#94a3b8;"><?php esc_html_e('Pro add-on (active plan required)', 'seazonify'); ?></span>
                    <a href="https://seazonify.com/apps" target="_blank" rel="noopener noreferrer" class="sz-dash-link">
                        <?php esc_html_e('Download Full Version →', 'seazonify'); ?>
                    </a>
                </div>
            </div>
        <?php else: ?>
            <div class="sz-auto-card">
                <span
                    class="sz-ui-badge sz-ui-badge-green"><?php esc_html_e('Auto Seazonify Active', 'seazonify'); ?></span>
                <h2><?php esc_html_e('Cloud automation is connected', 'seazonify'); ?></h2>
                <p><?php esc_html_e('Manage your weather rules, holiday schedules, and analytics from your Seazonify workspace.', 'seazonify'); ?>
                </p>
                <a href="https://app.seazonify.com" target="_blank" rel="noopener noreferrer"
                    class="sz-dash-btn sz-dash-btn-primary">
                    <?php esc_html_e('Open Cloud Workspace', 'seazonify'); ?>
                </a>
            </div>
        <?php endif; ?>

        <!-- Account -->
        <div class="sz-dash-card">
            <div class="sz-dash-card-head">
                <h2><?php esc_html_e('Account', 'seazonify'); ?></h2>
                <span
                    class="sz-ui-badge <?php echo $seazonify_is_connected ? 'sz-ui-badge-green' : 'sz-ui-badge-slate'; ?>">
                    <?php echo $seazonify_is_connected ? esc_html__('Connected', 'seazonify') : esc_html__('Local Mode', 'seazonify'); ?>
                </span>
            </div>

            <div class="sz-dash-account-row">
                <div class="sz-dash-avatar">
                    <?php echo esc_html(strtoupper(substr($seazonify_user_name, 0, 1))); ?>
                </div>
                <div class="sz-dash-account-info">
                    <strong><?php echo esc_html($seazonify_user_name); ?></strong>
                    <span><?php echo esc_html($seazonify_user_email); ?></span>
                </div>
            </div>

            <div class="sz-account-kv">
                <span><?php esc_html_e('Plan', 'seazonify'); ?></span>
                <strong><?php echo esc_html($seazonify_plan_name); ?></strong>
            </div>
            <div class="sz-account-kv">
                <span><?php esc_html_e('Connected', 'seazonify'); ?></span>
                <strong><?php echo esc_html($seazonify_connected_at); ?></strong>
            </div>

            <div style="margin-top: 14px; display:flex; flex-direction:column; gap:8px;">
                <a href="<?php echo esc_url($seazonify_settings_url); ?>"
                    class="sz-dash-btn sz-dash-btn-secondary sz-dash-btn-full">
                    <?php esc_html_e('Manage Settings', 'seazonify'); ?>
                </a>
                <?php if ($seazonify_is_connected): ?>
                    <form method="post" action="" style="margin:0;">
                        <?php wp_nonce_field('seazonify_disconnect_action', 'seazonify_disconnect_nonce'); ?>
                        <input type="hidden" name="seazonify_disconnect" value="1">
                        <button type="submit" class="sz-dash-btn sz-dash-btn-secondary sz-dash-btn-full"
                            style="color:#fca5a5 !important; border-color:rgba(239,68,68,0.35);"
                            onclick="return window.confirm('<?php echo esc_js(__('Log out and disconnect your Seazonify account from this site?', 'seazonify')); ?>');">
                            <?php esc_html_e('Log out', 'seazonify'); ?>
                        </button>
                    </form>
                <?php endif; ?>
            </div>
        </div>
    </div>

    <!-- 5. Clean Bottom Resources Strip -->
    <div class="sz-footer-strip">
        <span style="font-size:12.5px; color:#64748b;"><?php esc_html_e('Resources & Community', 'seazonify'); ?></span>
        <div class="sz-quick-links-grid"
            style="margin-top:0; padding-top:0; border-top:none; display:flex; flex-wrap:wrap; gap:8px;">
            <a href="https://seazonify.com/blog" target="_blank" rel="noopener noreferrer" class="sz-quick-link-pill">
                <span class="dashicons dashicons-media-document"></span>
                <span><?php esc_html_e('Blog & Guides', 'seazonify'); ?></span>
            </a>
            <a href="https://seazonify.com/feedback" target="_blank" rel="noopener noreferrer"
                class="sz-quick-link-pill">
                <span class="dashicons dashicons-lightbulb"></span>
                <span><?php esc_html_e('Request Effect', 'seazonify'); ?></span>
            </a>
            <a href="https://discord.gg/j6zJ866R" target="_blank" rel="noopener noreferrer" class="sz-quick-link-pill">
                <span class="dashicons dashicons-format-chat"></span>
                <span><?php esc_html_e('Discord', 'seazonify'); ?></span>
            </a>
            <a href="https://x.com/seazonify" target="_blank" rel="noopener noreferrer" class="sz-quick-link-pill">
                <span class="dashicons dashicons-megaphone"></span>
                <span><?php esc_html_e('Updates on X', 'seazonify'); ?></span>
            </a>
        </div>
    </div>
</div>
<script>
    (function () {
        var btn = document.getElementById('sz-toggle-engine-btn');
        var txt = document.getElementById('sz-engine-status-text');
        if (!btn || typeof window.seazonifyAdmin === 'undefined') return;
        btn.addEventListener('click', function () {
            btn.disabled = true;
            var data = new FormData();
            data.append('action', 'seazonify_toggle_engine');
            data.append('nonce', window.seazonifyAdmin.nonce);
            fetch(window.seazonifyAdmin.ajax_url, { method: 'POST', body: data, credentials: 'same-origin' })
                .then(function (r) { return r.json(); })
                .then(function (res) {
                    if (res && res.success && res.data) {
                        var on = !!res.data.enabled;
                        btn.classList.toggle('is-on', on);
                        btn.classList.toggle('is-off', !on);
                        btn.textContent = on ? '<?php echo esc_js(__('Effects Active', 'seazonify')); ?>' : '<?php echo esc_js(__('Effects Paused', 'seazonify')); ?>';
                        if (txt) {
                            txt.textContent = on
                                ? '<?php echo esc_js(__('Visible to visitors', 'seazonify')); ?>'
                                : '<?php echo esc_js(__('Hidden from visitors', 'seazonify')); ?>';
                        }
                    }
                })
                .finally(function () { btn.disabled = false; });
        });
    })();
</script>