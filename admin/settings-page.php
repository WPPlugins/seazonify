<?php
if (!defined('ABSPATH')) {
    exit;
}

$seazonify_settings     = get_option('seazonify_settings', array());
$seazonify_admin        = new Seazonify_Admin();
$seazonify_status_data  = $seazonify_admin->get_connection_status();
$seazonify_api_key      = !empty($seazonify_settings['api_key'])
    ? $seazonify_settings['api_key']
    : (!empty($seazonify_status_data['api_key']) ? $seazonify_status_data['api_key'] : '');
$seazonify_is_connected = !empty($seazonify_status_data) || !empty($seazonify_settings['app_token']);
$seazonify_user_email   = !empty($seazonify_status_data['user']['email']) ? $seazonify_status_data['user']['email'] : __('Local Mode', 'seazonify');
$seazonify_plan_name    = !empty($seazonify_status_data['subscription']['plan'])
    ? $seazonify_status_data['subscription']['plan']
    : (!empty($seazonify_status_data['plan']) ? $seazonify_status_data['plan'] : __('Free (Local)', 'seazonify'));
$seazonify_auto_url     = admin_url('admin.php?page=seazonify-auto');
$seazonify_pages        = get_pages();
$seazonify_display_on   = isset($seazonify_settings['display_on']) ? $seazonify_settings['display_on'] : 'all';
$seazonify_inc_pages    = isset($seazonify_settings['include_pages']) ? array_map('absint', (array) $seazonify_settings['include_pages']) : array();
$seazonify_exc_pages    = isset($seazonify_settings['exclude_pages']) ? array_map('absint', (array) $seazonify_settings['exclude_pages']) : array();
?>

<div class="sz-dash-wrap">
    <!-- Header -->
    <div class="sz-dash-header">
        <div>
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                <h1 class="sz-dash-title">
                    <span class="sz-brand-accent"><?php esc_html_e('Settings', 'seazonify'); ?></span>
                </h1>
                <span class="sz-ui-badge sz-ui-badge-slate">v<?php echo esc_html(SEAZONIFY_VERSION); ?></span>
            </div>
            <p class="sz-dash-subtitle">
                <?php esc_html_e('Configure visibility rules, accessibility, performance, and your Seazonify connection.', 'seazonify'); ?>
            </p>
        </div>

        <div class="sz-dash-header-actions" style="align-items:center;">
            <span id="sz-v6-save-msg" class="sz-ui-badge sz-ui-badge-green hidden">
                <?php esc_html_e('Changes Saved', 'seazonify'); ?>
            </span>
            <button type="button" id="sz-v6-save-btn" class="sz-dash-btn sz-dash-btn-primary">
                <?php esc_html_e('Save Changes', 'seazonify'); ?>
            </button>
        </div>
    </div>

    <div class="sz-settings-shell">
        <!-- Horizontal Pill Tabs (preserves .sz-v6-nav-item[data-tab] for admin.js) -->
        <div class="sz-settings-tabs" role="tablist">
            <button type="button" class="sz-v6-nav-item active" data-tab="general">
                <span class="dashicons dashicons-admin-settings"></span>
                <span><?php esc_html_e('General', 'seazonify'); ?></span>
            </button>
            <button type="button" class="sz-v6-nav-item" data-tab="visibility">
                <span class="dashicons dashicons-visibility"></span>
                <span><?php esc_html_e('Visibility', 'seazonify'); ?></span>
            </button>
            <button type="button" class="sz-v6-nav-item" data-tab="performance">
                <span class="dashicons dashicons-performance"></span>
                <span><?php esc_html_e('Performance', 'seazonify'); ?></span>
            </button>
            <button type="button" class="sz-v6-nav-item" data-tab="license">
                <span class="dashicons dashicons-cloud"></span>
                <span><?php esc_html_e('Connection', 'seazonify'); ?></span>
            </button>
        </div>

        <form method="post" action="options.php" id="sz-v6-form">
            <?php settings_fields('seazonify_settings_group'); ?>

            <!-- General Tab -->
            <section class="sz-v6-section active" id="tab-general">
                <div class="sz-dash-card">
                    <div class="sz-dash-card-head">
                        <h2><?php esc_html_e('General Controls', 'seazonify'); ?></h2>
                    </div>

                    <div class="sz-clean-list">
                        <div class="sz-clean-row">
                            <div>
                                <strong><?php esc_html_e('Master Activation', 'seazonify'); ?></strong>
                                <p><?php esc_html_e('Enable or pause all Seazonify effects across your website.', 'seazonify'); ?></p>
                            </div>
                            <label class="sz-switch">
                                <input type="checkbox" name="seazonify_settings[enabled]" value="1" <?php checked(!empty($seazonify_settings['enabled'])); ?>>
                                <span class="sz-switch-track"></span>
                            </label>
                        </div>

                        <div class="sz-clean-row">
                            <div>
                                <strong><?php esc_html_e('Visitor Controller', 'seazonify'); ?></strong>
                                <p><?php esc_html_e('Show the floating sidebar button so visitors can toggle or mute effects (Ctrl+Shift+Z or two-finger double-tap always works).', 'seazonify'); ?></p>
                            </div>
                            <label class="sz-switch">
                                <input type="checkbox" name="seazonify_settings[show_controller]" value="1" <?php checked(!empty($seazonify_settings['show_controller'])); ?>>
                                <span class="sz-switch-track"></span>
                            </label>
                        </div>

                        <div class="sz-clean-row">
                            <div>
                                <strong><?php esc_html_e('Admin-Only Preview Mode', 'seazonify'); ?></strong>
                                <p><?php esc_html_e('Only render effects for logged-in administrators while testing.', 'seazonify'); ?></p>
                            </div>
                            <label class="sz-switch">
                                <input type="checkbox" name="seazonify_settings[admin_only]" value="1" <?php checked(!empty($seazonify_settings['admin_only'])); ?>>
                                <span class="sz-switch-track"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Visibility Tab -->
            <section class="sz-v6-section" id="tab-visibility">
                <div class="sz-dash-card">
                    <div class="sz-dash-card-head">
                        <h2><?php esc_html_e('Targeting & Exclusions', 'seazonify'); ?></h2>
                    </div>

                    <div class="sz-clean-list">
                        <div class="sz-clean-row">
                            <div>
                                <strong><?php esc_html_e('Target Location', 'seazonify'); ?></strong>
                                <p><?php esc_html_e('Choose where Seazonify effects are allowed to appear.', 'seazonify'); ?></p>
                            </div>
                            <select name="seazonify_settings[display_on]" id="sz-display-on" class="sz-select-clean">
                                <option value="all" <?php selected($seazonify_display_on, 'all'); ?>><?php esc_html_e('Entire Website', 'seazonify'); ?></option>
                                <option value="homepage" <?php selected($seazonify_display_on, 'homepage'); ?>><?php esc_html_e('Homepage Only', 'seazonify'); ?></option>
                                <option value="pages" <?php selected($seazonify_display_on, 'pages'); ?>><?php esc_html_e('Specific Pages', 'seazonify'); ?></option>
                            </select>
                        </div>

                        <div class="sz-clean-row sz-v6-conditional" data-show-if="pages" style="display:block;">
                            <div style="margin-bottom:10px;">
                                <strong><?php esc_html_e('Target Pages', 'seazonify'); ?></strong>
                                <p><?php esc_html_e('Select the pages where effects should render.', 'seazonify'); ?></p>
                            </div>
                            <div class="sz-page-picker-list" style="max-height:170px;">
                                <?php foreach ($seazonify_pages as $seazonify_page) :
                                    $seazonify_is_inc = in_array((int) $seazonify_page->ID, $seazonify_inc_pages, true);
                                ?>
                                    <label class="sz-page-picker-row <?php echo $seazonify_is_inc ? 'is-selected' : ''; ?>">
                                        <span class="sz-page-picker-left">
                                            <input type="checkbox" name="seazonify_settings[include_pages][]" value="<?php echo esc_attr($seazonify_page->ID); ?>" <?php checked($seazonify_is_inc); ?>>
                                            <span class="sz-page-picker-title"><?php echo esc_html($seazonify_page->post_title); ?></span>
                                        </span>
                                        <span class="sz-page-picker-slug">/<?php echo esc_html($seazonify_page->post_name); ?></span>
                                    </label>
                                <?php endforeach; ?>
                            </div>
                        </div>

                        <div class="sz-clean-row" style="display:block;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:4px;">
                                <strong><?php esc_html_e('Exclude Pages', 'seazonify'); ?></strong>
                                <button type="button" id="sz-exclude-clear-all" class="sz-dash-link" style="background:none;border:none;cursor:pointer;padding:0;display:none;">
                                    <?php esc_html_e('Clear all', 'seazonify'); ?>
                                </button>
                            </div>
                            <p style="margin-bottom:12px;"><?php esc_html_e('Never render effects on these pages (recommended for Checkout, Cart, or Account pages).', 'seazonify'); ?></p>

                            <div id="sz-exclude-chips" class="sz-page-picker-chips"></div>

                            <input
                                type="search"
                                id="sz-exclude-search"
                                class="sz-page-picker-search"
                                placeholder="<?php esc_attr_e('Search pages to exclude (e.g. Checkout, Cart)...', 'seazonify'); ?>"
                            >

                            <div class="sz-page-picker-list" id="sz-exclude-list">
                                <?php foreach ($seazonify_pages as $seazonify_page) :
                                    $seazonify_is_ex = in_array((int) $seazonify_page->ID, $seazonify_exc_pages, true);
                                ?>
                                    <label
                                        class="sz-page-picker-row <?php echo $seazonify_is_ex ? 'is-selected' : ''; ?>"
                                        data-title="<?php echo esc_attr(strtolower($seazonify_page->post_title . ' ' . $seazonify_page->post_name)); ?>"
                                    >
                                        <span class="sz-page-picker-left">
                                            <input
                                                type="checkbox"
                                                class="sz-exclude-checkbox"
                                                name="seazonify_settings[exclude_pages][]"
                                                value="<?php echo esc_attr($seazonify_page->ID); ?>"
                                                data-label="<?php echo esc_attr($seazonify_page->post_title); ?>"
                                                <?php checked($seazonify_is_ex); ?>
                                            >
                                            <span class="sz-page-picker-title"><?php echo esc_html($seazonify_page->post_title); ?></span>
                                        </span>
                                        <span class="sz-page-picker-slug">/<?php echo esc_html($seazonify_page->post_name); ?></span>
                                    </label>
                                <?php endforeach; ?>
                            </div>
                        </div>

                        <div class="sz-clean-row">
                            <div>
                                <strong><?php esc_html_e('Disable on Mobile Devices', 'seazonify'); ?></strong>
                                <p><?php esc_html_e('Skip effects on phones and tablets to keep mobile browsing fast.', 'seazonify'); ?></p>
                            </div>
                            <label class="sz-switch">
                                <input type="checkbox" name="seazonify_settings[disable_mobile]" value="1" <?php checked(!empty($seazonify_settings['disable_mobile'])); ?>>
                                <span class="sz-switch-track"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Performance Tab -->
            <section class="sz-v6-section" id="tab-performance">
                <div class="sz-dash-card">
                    <div class="sz-dash-card-head">
                        <h2><?php esc_html_e('Accessibility & Speed', 'seazonify'); ?></h2>
                    </div>

                    <div class="sz-clean-list">
                        <div class="sz-clean-row">
                            <div>
                                <strong><?php esc_html_e('Respect Reduced Motion', 'seazonify'); ?></strong>
                                <p><?php esc_html_e('Automatically hide animations when a visitor’s OS prefers reduced motion.', 'seazonify'); ?></p>
                            </div>
                            <label class="sz-switch">
                                <input type="checkbox" name="seazonify_settings[respect_reduced_motion]" value="1" <?php checked(!empty($seazonify_settings['respect_reduced_motion'])); ?>>
                                <span class="sz-switch-track"></span>
                            </label>
                        </div>

                        <div class="sz-clean-row">
                            <div>
                                <strong><?php esc_html_e('Low-Priority Script Loading', 'seazonify'); ?></strong>
                                <p><?php esc_html_e('Defer effect script priority so hero images, fonts, and content paint first.', 'seazonify'); ?></p>
                            </div>
                            <label class="sz-switch">
                                <input type="checkbox" name="seazonify_settings[defer_load]" value="1" <?php checked(!empty($seazonify_settings['defer_load'])); ?>>
                                <span class="sz-switch-track"></span>
                            </label>
                        </div>

                        <div class="sz-clean-row">
                            <div>
                                <strong><?php esc_html_e('Cache Duration (seconds)', 'seazonify'); ?></strong>
                                <p><?php esc_html_e('How long to cache bundled effect metadata locally.', 'seazonify'); ?></p>
                            </div>
                            <input
                                type="number"
                                class="sz-num-clean"
                                name="seazonify_settings[cache_duration]"
                                value="<?php echo esc_attr(isset($seazonify_settings['cache_duration']) ? $seazonify_settings['cache_duration'] : 3600); ?>"
                                min="300"
                            >
                        </div>

                        <div class="sz-clean-row">
                            <div>
                                <strong><?php esc_html_e('Effect Cache', 'seazonify'); ?></strong>
                                <p id="sz-clear-cache-msg"><?php esc_html_e('Clear cached effect lists if you updated bundled or synced effects.', 'seazonify'); ?></p>
                            </div>
                            <button type="button" id="sz-clear-cache-btn" class="sz-dash-btn sz-dash-btn-secondary sz-dash-btn-sm">
                                <?php esc_html_e('Clear Cache', 'seazonify'); ?>
                            </button>
                        </div>

                        <div class="sz-clean-row">
                            <div>
                                <strong><?php esc_html_e('Reset Plugin Settings', 'seazonify'); ?></strong>
                                <p><?php esc_html_e('Restore all visibility, performance, and effect options to defaults.', 'seazonify'); ?></p>
                            </div>
                            <button type="button" id="sz-reset-settings-btn" class="sz-dash-btn sz-dash-btn-secondary sz-dash-btn-sm" style="color:#fca5a5; border-color:rgba(239,68,68,0.35);">
                                <?php esc_html_e('Reset to Defaults', 'seazonify'); ?>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Connection Tab -->
            <section class="sz-v6-section" id="tab-license">
                <div class="sz-dash-card">
                    <div class="sz-dash-card-head">
                        <h2><?php esc_html_e('Account & API Connection', 'seazonify'); ?></h2>
                        <span class="sz-ui-badge <?php echo $seazonify_is_connected ? 'sz-ui-badge-green' : 'sz-ui-badge-slate'; ?>">
                            <?php echo $seazonify_is_connected ? esc_html__('Connected', 'seazonify') : esc_html__('Local Mode', 'seazonify'); ?>
                        </span>
                    </div>

                    <div class="sz-clean-list">
                        <div class="sz-clean-row">
                            <div>
                                <strong><?php echo esc_html($seazonify_user_email); ?></strong>
                                <p>
                                    <?php
                                    /* translators: %s: Plan name */
                                    printf(esc_html__('Current plan: %s', 'seazonify'), esc_html($seazonify_plan_name));
                                    ?>
                                </p>
                            </div>
                            <a href="<?php echo esc_url($seazonify_auto_url); ?>" class="sz-dash-btn sz-dash-btn-secondary sz-dash-btn-sm">
                                <?php esc_html_e('View Plans', 'seazonify'); ?>
                            </a>
                        </div>

                        <div class="sz-clean-row" style="display:block;">
                            <strong style="margin-bottom:4px;"><?php esc_html_e('Auto Seazonify API / License Key', 'seazonify'); ?></strong>
                            <p style="margin-bottom:12px;"><?php esc_html_e('Paste your workspace API key to connect your site in one step.', 'seazonify'); ?></p>
                            <p style="margin-bottom:12px;">
                                <?php esc_html_e('Paste your workspace API key to connect your site in one step.', 'seazonify'); ?>
                                <a href="https://seazonify.com/integrations" target="_blank" rel="noopener noreferrer" class="sz-dash-link" style="margin-left:4px;">
                                    <?php esc_html_e('Get your key in Integrations →', 'seazonify'); ?>
                                </a>
                            </p>

                            <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
                                <input
                                    type="text"
                                    id="sz-api-key-input"
                                    class="sz-page-picker-search"
                                    style="flex:1; min-width:220px; margin-bottom:0;"
                                    value="<?php echo esc_attr($seazonify_api_key); ?>"
                                    placeholder="<?php esc_attr_e('sz_live_...', 'seazonify'); ?>"
                                >
                                <button type="button" id="sz-activate-key-btn" class="sz-dash-btn sz-dash-btn-primary sz-dash-btn-sm">
                                    <?php esc_html_e('Connect Key', 'seazonify'); ?>
                                </button>
                            </div>
                            <p id="sz-api-key-msg" style="margin-top:8px; font-size:12px;"></p>
                        </div>

                        <?php if ($seazonify_is_connected) : ?>
                            <div class="sz-clean-row">
                                <div>
                                    <strong><?php esc_html_e('Disconnect Account', 'seazonify'); ?></strong>
                                    <p><?php esc_html_e('Remove the saved connection token from this WordPress site.', 'seazonify'); ?></p>
                                </div>
                                <button type="button" id="sz-v6-deactivate" class="sz-dash-btn sz-dash-btn-secondary sz-dash-btn-sm" style="color:#fca5a5; border-color:rgba(239,68,68,0.35);">
                                    <?php esc_html_e('Disconnect', 'seazonify'); ?>
                                </button>
                            </div>
                        <?php endif; ?>
                    </div>
                </div>
            </section>

            <input type="submit" name="submit" id="sz-actual-submit" style="display:none;">
        </form>
    </div>
</div>

<form id="sz-v6-disconnect-form" method="post" action="" style="display:none;">
    <?php wp_nonce_field('seazonify_disconnect_action', 'seazonify_disconnect_nonce'); ?>
    <input type="hidden" name="seazonify_disconnect" value="1">
</form>

<script>
(function() {
    var clearBtn = document.getElementById('sz-clear-cache-btn');
    var clearMsg = document.getElementById('sz-clear-cache-msg');
    if (clearBtn && typeof window.seazonifyAdmin !== 'undefined') {
        clearBtn.addEventListener('click', function() {
            clearBtn.disabled = true;
            var data = new FormData();
            data.append('action', 'seazonify_clear_cache');
            data.append('nonce', window.seazonifyAdmin.nonce);
            fetch(window.seazonifyAdmin.ajax_url, { method: 'POST', body: data, credentials: 'same-origin' })
                .then(function(r) { return r.json(); })
                .then(function(res) {
                    if (clearMsg) {
                        clearMsg.textContent = (res && res.success && res.data && res.data.message)
                            ? res.data.message
                            : '<?php echo esc_js(__('Cache cleared.', 'seazonify')); ?>';
                    }
                })
                .finally(function() { clearBtn.disabled = false; });
        });
    }

    var searchEl = document.getElementById('sz-exclude-search');
    var chipsEl = document.getElementById('sz-exclude-chips');
    var clearAllEl = document.getElementById('sz-exclude-clear-all');
    var rows = document.querySelectorAll('#sz-exclude-list .sz-page-picker-row');
    var boxes = document.querySelectorAll('#sz-exclude-list .sz-exclude-checkbox');

    function syncExcludeUI() {
        if (!chipsEl) return;
        chipsEl.innerHTML = '';
        var count = 0;
        boxes.forEach(function(cb) {
            var row = cb.closest('.sz-page-picker-row');
            if (row) row.classList.toggle('is-selected', cb.checked);
            if (!cb.checked) return;
            count++;
            var chip = document.createElement('span');
            chip.className = 'sz-page-chip';
            var txt = document.createElement('span');
            txt.textContent = cb.getAttribute('data-label') || '';
            var rm = document.createElement('button');
            rm.type = 'button';
            rm.setAttribute('aria-label', 'Remove');
            rm.textContent = '×';
            rm.addEventListener('click', function() {
                cb.checked = false;
                syncExcludeUI();
            });
            chip.appendChild(txt);
            chip.appendChild(rm);
            chipsEl.appendChild(chip);
        });
        chipsEl.style.display = count > 0 ? 'flex' : 'none';
        if (clearAllEl) clearAllEl.style.display = count > 0 ? 'inline' : 'none';
    }

    boxes.forEach(function(cb) {
        cb.addEventListener('change', syncExcludeUI);
    });

    if (clearAllEl) {
        clearAllEl.addEventListener('click', function() {
            boxes.forEach(function(cb) { cb.checked = false; });
            syncExcludeUI();
        });
    }

    if (searchEl) {
        searchEl.addEventListener('input', function() {
            var q = searchEl.value.trim().toLowerCase();
            rows.forEach(function(row) {
                var hay = row.getAttribute('data-title') || '';
                row.style.display = (!q || hay.indexOf(q) !== -1) ? 'flex' : 'none';
            });
        });
    }

    syncExcludeUI();

    var resetSettingsBtn = document.getElementById('sz-reset-settings-btn');
    if (resetSettingsBtn && typeof window.seazonifyAdmin !== 'undefined') {
        resetSettingsBtn.addEventListener('click', function() {
            if (!window.confirm('<?php echo esc_js(__('Reset all Seazonify settings to defaults?', 'seazonify')); ?>')) {
                return;
            }
            resetSettingsBtn.disabled = true;
            var data = new FormData();
            data.append('action', 'seazonify_reset_settings');
            data.append('nonce', window.seazonifyAdmin.nonce);
            fetch(window.seazonifyAdmin.ajax_url, { method: 'POST', body: data, credentials: 'same-origin' })
                .then(function(r) { return r.json(); })
                .then(function(res) {
                    if (res && res.success) {
                        window.location.reload();
                    } else {
                        resetSettingsBtn.disabled = false;
                    }
                })
                .catch(function() { resetSettingsBtn.disabled = false; });
        });
    }

    var activateKeyBtn = document.getElementById('sz-activate-key-btn');
    var apiKeyInput = document.getElementById('sz-api-key-input');
    var apiKeyMsg = document.getElementById('sz-api-key-msg');
    if (activateKeyBtn && apiKeyInput && typeof window.seazonifyAdmin !== 'undefined') {
        activateKeyBtn.addEventListener('click', function() {
            var key = apiKeyInput.value.trim();
            if (!key) {
                if (apiKeyMsg) apiKeyMsg.textContent = '<?php echo esc_js(__('Please enter a valid API or license key.', 'seazonify')); ?>';
                return;
            }
            activateKeyBtn.disabled = true;
            var data = new FormData();
            data.append('action', 'seazonify_save_api_key');
            data.append('nonce', window.seazonifyAdmin.nonce);
            data.append('api_key', key);
            fetch(window.seazonifyAdmin.ajax_url, { method: 'POST', body: data, credentials: 'same-origin' })
                .then(function(r) { return r.json(); })
                .then(function(res) {
                    if (res && res.success) {
                        if (apiKeyMsg) apiKeyMsg.textContent = res.data.message;
                        window.location.reload();
                    } else {
                        if (apiKeyMsg) apiKeyMsg.textContent = (res && res.data && res.data.message) ? res.data.message : '<?php echo esc_js(__('Could not save key.', 'seazonify')); ?>';
                        activateKeyBtn.disabled = false;
                    }
                })
                .catch(function() { activateKeyBtn.disabled = false; });
        });
    }
})();
</script>
