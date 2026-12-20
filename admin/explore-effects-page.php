<?php
if (!defined('ABSPATH')) {
    exit;
}

$seazonify_settings      = get_option('seazonify_settings', array());
$seazonify_active_v      = !empty($seazonify_settings['visual_effect']) ? (string) $seazonify_settings['visual_effect'] : '';
$seazonify_active_a      = !empty($seazonify_settings['audio_effect']) ? (string) $seazonify_settings['audio_effect'] : '';
$seazonify_active_c      = !empty($seazonify_settings['combo_effect']) ? (string) $seazonify_settings['combo_effect'] : '';
$seazonify_combo_configs = !empty($seazonify_settings['combo_configs']) && is_array($seazonify_settings['combo_configs']) ? $seazonify_settings['combo_configs'] : array();

$seazonify_initial = Seazonify_Effects::get_initial_effects();
$seazonify_effects = array();

$seazonify_type_map = array(
    'visual' => __('Visual', 'seazonify'),
    'audio' => __('Audio', 'seazonify'),
    'combos' => __('Combo', 'seazonify'),
);

foreach ($seazonify_type_map as $seazonify_key => $seazonify_label) {
    if (!empty($seazonify_initial[$seazonify_key]) && is_array($seazonify_initial[$seazonify_key])) {
        foreach ($seazonify_initial[$seazonify_key] as $seazonify_item) {
            $seazonify_item['_category_key'] = $seazonify_key;
            $seazonify_item['_category_label'] = $seazonify_label;
            $seazonify_effects[] = $seazonify_item;
        }
    }
}

$seazonify_total_count = count($seazonify_effects);
$seazonify_customizer_url = admin_url('customize.php?autofocus[section]=seazonify_section');
$seazonify_auto_url = admin_url('admin.php?page=seazonify-auto');
?>

<div class="sz-dash-wrap">
    <!-- Header -->
    <div class="sz-dash-header">
        <div>
            <h1 class="sz-dash-title">
                <?php esc_html_e('Explore ', 'seazonify'); ?><span
                    class="sz-brand-accent"><?php esc_html_e('Effects', 'seazonify'); ?></span>
            </h1>
            <p class="sz-dash-subtitle">
                <?php
                /* translators: %d: Number of bundled effects */
                echo esc_html(sprintf(__('%d bundled effects ready to preview and activate in the WordPress Customizer.', 'seazonify'), $seazonify_total_count));
                ?>
            </p>
        </div>

        <div class="sz-dash-header-actions">
            <a href="<?php echo esc_url($seazonify_customizer_url); ?>" class="sz-dash-btn sz-dash-btn-primary">
                <span class="dashicons dashicons-admin-customizer"></span>
                <?php esc_html_e('Open Live Customizer', 'seazonify'); ?>
            </a>
        </div>
    </div>

    <!-- Filter Toolbar -->
    <div class="sz-explore-toolbar">
        <div class="sz-explore-tabs" role="tablist"
            aria-label="<?php esc_attr_e('Filter effects by type', 'seazonify'); ?>">
            <button type="button" class="sz-explore-tab is-active" data-filter="all">
                <?php
                /* translators: %d: Total number of effects */
                echo esc_html(sprintf(__('All (%d)', 'seazonify'), $seazonify_total_count));
                ?>
            </button>
            <button type="button" class="sz-explore-tab" data-filter="visual">
                <?php
                /* translators: %d: Number of visual effects */
                echo esc_html(sprintf(__('Visual (%d)', 'seazonify'), count($seazonify_initial['visual'] ?? array())));
                ?>
            </button>
            <button type="button" class="sz-explore-tab" data-filter="audio">
                <?php
                /* translators: %d: Number of audio effects */
                echo esc_html(sprintf(__('Audio (%d)', 'seazonify'), count($seazonify_initial['audio'] ?? array())));
                ?>
            </button>
            <button type="button" class="sz-explore-tab" data-filter="combos">
                <?php
                /* translators: %d: Number of combo effects */
                echo esc_html(sprintf(__('Combos (%d)', 'seazonify'), count($seazonify_initial['combos'] ?? array())));
                ?>
            </button>
        </div>

        <input type="search" id="sz-explore-search" class="sz-explore-search"
            placeholder="<?php esc_attr_e('Search effects...', 'seazonify'); ?>">
    </div>

    <!-- Effects Grid -->
    <div class="sz-explore-grid" id="sz-explore-grid">
        <?php foreach ($seazonify_effects as $seazonify_effect): ?>
            <?php
            $seazonify_id = !empty($seazonify_effect['id']) ? (string) $seazonify_effect['id'] : '';
            $seazonify_name = !empty($seazonify_effect['name']) ? $seazonify_effect['name'] : __('Untitled Effect', 'seazonify');
            $seazonify_desc = !empty($seazonify_effect['description']) ? $seazonify_effect['description'] : '';
            $seazonify_thumb = !empty($seazonify_effect['thumbnail']) ? $seazonify_effect['thumbnail'] : '';
            $seazonify_icon = !empty($seazonify_effect['icon']) ? $seazonify_effect['icon'] : '✨';
            $seazonify_cat = $seazonify_effect['_category_key'];
            $seazonify_is_cur = ($seazonify_id !== '' && ($seazonify_id === $seazonify_active_v || $seazonify_id === $seazonify_active_a || $seazonify_id === $seazonify_active_c));
            $seazonify_badge_class = $seazonify_cat === 'visual' ? 'sz-ui-badge-indigo' : ($seazonify_cat === 'audio' ? 'sz-ui-badge-green' : 'sz-ui-badge-amber');
            ?>
            <div class="sz-effect-card <?php echo $seazonify_is_cur ? 'is-current' : ''; ?>"
                data-category="<?php echo esc_attr($seazonify_cat); ?>"
                data-search="<?php echo esc_attr(strtolower($seazonify_name . ' ' . $seazonify_desc)); ?>">
                <div class="sz-effect-main">
                    <div class="sz-effect-thumb">
                        <?php if (!empty($seazonify_thumb)): ?>
                            <img src="<?php echo esc_url($seazonify_thumb); ?>" alt="<?php echo esc_attr($seazonify_name); ?>"
                                loading="lazy">
                        <?php else: ?>
                            <span class="sz-effect-emoji"><?php echo esc_html($seazonify_icon); ?></span>
                        <?php endif; ?>
                        <?php if ($seazonify_is_cur): ?>
                            <span class="sz-effect-active-tag"><?php esc_html_e('Active', 'seazonify'); ?></span>
                        <?php endif; ?>
                    </div>
                    <div class="sz-effect-body">
                        <div class="sz-effect-top">
                            <h3 class="sz-effect-name" title="<?php echo esc_attr($seazonify_name); ?>">
                                <?php echo esc_html($seazonify_name); ?></h3>
                            <span class="sz-ui-badge <?php echo esc_attr($seazonify_badge_class); ?>">
                                <?php echo esc_html($seazonify_effect['_category_label']); ?>
                            </span>
                        </div>
                        <p class="sz-effect-desc" title="<?php echo esc_attr($seazonify_desc); ?>">
                            <?php echo esc_html($seazonify_desc); ?></p>
                    </div>
                </div>
                <div class="sz-effect-footer" style="gap: 8px;">
                    <button
                        type="button"
                        class="sz-dash-btn <?php echo $seazonify_is_cur ? 'sz-dash-btn-secondary' : 'sz-dash-btn-primary'; ?> sz-dash-btn-sm sz-activate-btn"
                        data-effect-id="<?php echo esc_attr($seazonify_id); ?>"
                        data-category="<?php echo esc_attr($seazonify_cat); ?>"
                        style="flex:1;"
                        <?php echo $seazonify_is_cur ? 'disabled' : ''; ?>
                    >
                        <?php echo $seazonify_is_cur ? esc_html__('Active', 'seazonify') : esc_html__('Activate', 'seazonify'); ?>
                    </button>
                    <?php if (!empty($seazonify_effect['schema']) && is_array($seazonify_effect['schema'])) : ?>
                        <button
                            type="button"
                            class="sz-dash-btn sz-dash-btn-secondary sz-dash-btn-sm sz-open-combo-customizer"
                            data-effect-id="<?php echo esc_attr($seazonify_id); ?>"
                            data-effect-name="<?php echo esc_attr($seazonify_name); ?>"
                            data-schema="<?php echo esc_attr(wp_json_encode($seazonify_effect['schema'])); ?>"
                        >
                            <?php esc_html_e('Customize', 'seazonify'); ?>
                        </button>
                    <?php else : ?>
                        <a href="<?php echo esc_url($seazonify_customizer_url); ?>" class="sz-dash-btn sz-dash-btn-secondary sz-dash-btn-sm">
                            <?php esc_html_e('Customize', 'seazonify'); ?>
                        </a>
                    <?php endif; ?>
                </div>
            </div>
        <?php endforeach; ?>
    </div>

    <!-- Empty Search State -->
    <div class="sz-explore-empty" id="sz-explore-empty">
        <p><?php esc_html_e('No bundled effects match your search.', 'seazonify'); ?></p>
        <button type="button" id="sz-explore-reset" class="sz-dash-btn sz-dash-btn-secondary sz-dash-btn-sm">
            <?php esc_html_e('Reset filters', 'seazonify'); ?>
        </button>
    </div>

    <!-- Clean Cloud Library Footer -->
    <div class="sz-promo-bar" style="margin-bottom: 0;">
        <div>
            <h2 style="margin-top:0;"><?php esc_html_e('Want the full cloud library & automation?', 'seazonify'); ?>
            </h2>
            <p><?php esc_html_e('Upgrade to Auto Seazonify for continuously updated cloud effects, weather triggers, and holiday schedules.', 'seazonify'); ?>
            </p>
        </div>
        <div class="sz-promo-actions">
            <a href="<?php echo esc_url($seazonify_auto_url); ?>" class="sz-dash-btn sz-dash-btn-primary">
                <?php esc_html_e('Explore Auto Seazonify', 'seazonify'); ?>
            </a>
        </div>
    </div>
</div>

<!-- Combo Customizer Modal -->
<div class="sz-modal-backdrop" id="sz-combo-modal" aria-hidden="true">
    <div class="sz-modal-panel" role="dialog" aria-modal="true" aria-labelledby="sz-combo-modal-title">
        <div class="sz-modal-head">
            <h2 id="sz-combo-modal-title"><?php esc_html_e('Customize Combo', 'seazonify'); ?></h2>
            <button type="button" class="sz-modal-close" id="sz-combo-modal-close" aria-label="<?php esc_attr_e('Close', 'seazonify'); ?>">&times;</button>
        </div>
        <div class="sz-modal-body" id="sz-combo-modal-body"></div>
        <div class="sz-modal-foot">
            <button type="button" class="sz-dash-btn sz-dash-btn-secondary sz-dash-btn-sm" id="sz-combo-reset-btn">
                <?php esc_html_e('Reset to Defaults', 'seazonify'); ?>
            </button>
            <div style="display:flex; align-items:center; gap:10px;">
                <span id="sz-combo-save-msg" style="font-size:12px; color:#6ee7b7;"></span>
                <button type="button" class="sz-dash-btn sz-dash-btn-primary sz-dash-btn-sm" id="sz-combo-save-btn">
                    <?php esc_html_e('Save & Activate', 'seazonify'); ?>
                </button>
            </div>
        </div>
    </div>
</div>

<script>
    (function () {
        var tabs = document.querySelectorAll('.sz-explore-tab');
        var searchInput = document.getElementById('sz-explore-search');
        var cards = document.querySelectorAll('#sz-explore-grid .sz-effect-card');
        var emptyState = document.getElementById('sz-explore-empty');
        var resetBtn = document.getElementById('sz-explore-reset');
        var activeFilter = 'all';

        function applyFilter() {
            var query = (searchInput ? searchInput.value : '').trim().toLowerCase();
            var visibleCount = 0;

            cards.forEach(function (card) {
                var cat = card.getAttribute('data-category');
                var hay = card.getAttribute('data-search') || '';
                var matchCat = (activeFilter === 'all' || cat === activeFilter);
                var matchQuery = (!query || hay.indexOf(query) !== -1);
                var show = matchCat && matchQuery;
                card.style.display = show ? '' : 'none';
                if (show) visibleCount++;
            });

            if (emptyState) {
                emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
            }
        }

        tabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                tabs.forEach(function (t) { t.classList.remove('is-active'); });
                tab.classList.add('is-active');
                activeFilter = tab.getAttribute('data-filter') || 'all';
                applyFilter();
            });
        });

        if (searchInput) {
            searchInput.addEventListener('input', applyFilter);
        }

        if (resetBtn) {
            resetBtn.addEventListener('click', function () {
                activeFilter = 'all';
                if (searchInput) searchInput.value = '';
                tabs.forEach(function (t) {
                    t.classList.toggle('is-active', t.getAttribute('data-filter') === 'all');
                });
                applyFilter();
            });
        }

        document.querySelectorAll('.sz-activate-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                if (typeof window.seazonifyAdmin === 'undefined') return;
                var effectId = btn.getAttribute('data-effect-id');
                var cat = btn.getAttribute('data-category');
                var isAudio = (cat === 'audio');
                btn.disabled = true;
                btn.textContent = '<?php echo esc_js(__('Activating...', 'seazonify')); ?>';

                var data = new FormData();
                data.append('action', 'seazonify_activate_effect');
                data.append('nonce', window.seazonifyAdmin.nonce);
                data.append('effect_id', effectId);
                data.append('category', cat);

                fetch(window.seazonifyAdmin.ajax_url, { method: 'POST', body: data, credentials: 'same-origin' })
                    .then(function (r) { return r.json(); })
                    .then(function (res) {
                        if (!res || !res.success) {
                            btn.disabled = false;
                            btn.textContent = '<?php echo esc_js(__('Activate', 'seazonify')); ?>';
                            return;
                        }
                        cards.forEach(function (card) {
                            var cardCat = card.getAttribute('data-category');
                            var sameBucket = isAudio ? (cardCat === 'audio') : (cardCat !== 'audio');
                            if (!sameBucket) return;
                            var cBtn = card.querySelector('.sz-activate-btn');
                            var oldTag = card.querySelector('.sz-effect-active-tag');
                            if (cBtn && cBtn.getAttribute('data-effect-id') === effectId) {
                                card.classList.add('is-current');
                                cBtn.classList.remove('sz-dash-btn-primary');
                                cBtn.classList.add('sz-dash-btn-secondary');
                                cBtn.textContent = '<?php echo esc_js(__('Active', 'seazonify')); ?>';
                                cBtn.disabled = true;
                                if (!oldTag) {
                                    var tag = document.createElement('span');
                                    tag.className = 'sz-effect-active-tag';
                                    tag.textContent = '<?php echo esc_js(__('Active', 'seazonify')); ?>';
                                    card.querySelector('.sz-effect-thumb').appendChild(tag);
                                }
                            } else if (cBtn) {
                                card.classList.remove('is-current');
                                cBtn.classList.remove('sz-dash-btn-secondary');
                                cBtn.classList.add('sz-dash-btn-primary');
                                cBtn.textContent = '<?php echo esc_js(__('Activate', 'seazonify')); ?>';
                                cBtn.disabled = false;
                                if (oldTag) oldTag.remove();
                            }
                        });
                    })
                    .catch(function () {
                        btn.disabled = false;
                        btn.textContent = '<?php echo esc_js(__('Activate', 'seazonify')); ?>';
                    });
            });
        });

        // Combo Customizer Modal
        var savedComboConfigs = <?php echo wp_json_encode($seazonify_combo_configs); ?> || {};
        var modalEl = document.getElementById('sz-combo-modal');
        var modalTitle = document.getElementById('sz-combo-modal-title');
        var modalBody = document.getElementById('sz-combo-modal-body');
        var closeBtn = document.getElementById('sz-combo-modal-close');
        var resetComboBtn = document.getElementById('sz-combo-reset-btn');
        var saveComboBtn = document.getElementById('sz-combo-save-btn');
        var comboSaveMsg = document.getElementById('sz-combo-save-msg');
        var currentComboId = '';
        var currentSchema = [];
        var currentValues = {};

        function renderComboFields() {
            if (!modalBody) return;
            modalBody.innerHTML = '';
            var groups = {};
            currentSchema.forEach(function (field) {
                var g = field.group || 'General';
                if (!groups[g]) groups[g] = [];
                groups[g].push(field);
            });

            Object.keys(groups).forEach(function (groupName) {
                var box = document.createElement('div');
                box.className = 'sz-schema-group';
                var title = document.createElement('h3');
                title.className = 'sz-schema-group-title';
                title.textContent = groupName;
                box.appendChild(title);

                var fieldsWrap = document.createElement('div');
                fieldsWrap.className = 'sz-schema-fields';

                groups[groupName].forEach(function (f) {
                    var row = document.createElement('div');
                    row.className = 'sz-schema-field';
                    var val = currentValues.hasOwnProperty(f.key) ? currentValues[f.key] : f.default;

                    if (f.type === 'toggle') {
                        row.style.display = 'flex';
                        row.style.alignItems = 'center';
                        row.style.justifyContent = 'space-between';
                        var lbl = document.createElement('label');
                        lbl.style.marginBottom = '0';
                        lbl.textContent = f.label;
                        var sw = document.createElement('label');
                        sw.className = 'sz-switch';
                        var cb = document.createElement('input');
                        cb.type = 'checkbox';
                        cb.checked = !!val;
                        cb.addEventListener('change', function () { currentValues[f.key] = cb.checked; });
                        var tr = document.createElement('span');
                        tr.className = 'sz-switch-track';
                        sw.appendChild(cb);
                        sw.appendChild(tr);
                        row.appendChild(lbl);
                        row.appendChild(sw);
                    } else if (f.type === 'color') {
                        var clbl = document.createElement('label');
                        clbl.textContent = f.label;
                        var cwrap = document.createElement('div');
                        cwrap.className = 'sz-schema-color-wrap';
                        var picker = document.createElement('input');
                        picker.type = 'color';
                        picker.value = val || '#0f172a';
                        var hex = document.createElement('input');
                        hex.type = 'text';
                        hex.className = 'sz-schema-input';
                        hex.value = val || '';
                        picker.addEventListener('input', function () { hex.value = picker.value; currentValues[f.key] = picker.value; });
                        hex.addEventListener('input', function () { currentValues[f.key] = hex.value; if (/^#[0-9a-f]{6}$/i.test(hex.value)) picker.value = hex.value; });
                        cwrap.appendChild(picker);
                        cwrap.appendChild(hex);
                        row.appendChild(clbl);
                        row.appendChild(cwrap);
                    } else if (f.type === 'select') {
                        var slbl = document.createElement('label');
                        slbl.textContent = f.label;
                        var sel = document.createElement('select');
                        sel.className = 'sz-select-clean';
                        sel.style.width = '100%';
                        (f.options || []).forEach(function (opt) {
                            var o = document.createElement('option');
                            o.value = typeof opt === 'object' ? opt.value : opt;
                            o.textContent = typeof opt === 'object' ? opt.label : opt;
                            if (String(o.value) === String(val)) o.selected = true;
                            sel.appendChild(o);
                        });
                        sel.addEventListener('change', function () { currentValues[f.key] = sel.value; });
                        row.appendChild(slbl);
                        row.appendChild(sel);
                    } else if (f.type === 'range') {
                        var rlbl = document.createElement('label');
                        var rname = document.createElement('span');
                        rname.textContent = f.label;
                        var rval = document.createElement('span');
                        rval.style.color = '#a78bfa';
                        rval.textContent = val + (f.unit || '');
                        rlbl.appendChild(rname);
                        rlbl.appendChild(rval);
                        var rng = document.createElement('input');
                        rng.type = 'range';
                        rng.style.width = '100%';
                        rng.min = f.min !== undefined ? f.min : 0;
                        rng.max = f.max !== undefined ? f.max : 100;
                        rng.step = f.step !== undefined ? f.step : 1;
                        rng.value = val;
                        rng.addEventListener('input', function () {
                            var num = Number(rng.value);
                            currentValues[f.key] = num;
                            rval.textContent = num + (f.unit || '');
                        });
                        row.appendChild(rlbl);
                        row.appendChild(rng);
                    } else {
                        var tlbl = document.createElement('label');
                        tlbl.textContent = f.label;
                        var inp = document.createElement('input');
                        inp.type = f.type === 'url' ? 'url' : (f.type === 'number' ? 'number' : 'text');
                        inp.className = 'sz-schema-input';
                        inp.value = val !== undefined && val !== null ? val : '';
                        if (f.placeholder) inp.placeholder = f.placeholder;
                        inp.addEventListener('input', function () {
                            currentValues[f.key] = f.type === 'number' ? Number(inp.value) : inp.value;
                        });
                        row.appendChild(tlbl);
                        row.appendChild(inp);
                    }

                    fieldsWrap.appendChild(row);
                });

                box.appendChild(fieldsWrap);
                modalBody.appendChild(box);
            });
        }

        document.querySelectorAll('.sz-open-combo-customizer').forEach(function (btn) {
            btn.addEventListener('click', function () {
                currentComboId = btn.getAttribute('data-effect-id') || '';
                var name = btn.getAttribute('data-effect-name') || 'Combo';
                try { currentSchema = JSON.parse(btn.getAttribute('data-schema') || '[]'); } catch (e) { currentSchema = []; }
                currentValues = {};
                currentSchema.forEach(function (f) { currentValues[f.key] = f.default; });
                if (savedComboConfigs[currentComboId]) {
                    Object.assign(currentValues, savedComboConfigs[currentComboId]);
                }
                if (modalTitle) modalTitle.textContent = 'Customize ' + name;
                if (comboSaveMsg) comboSaveMsg.textContent = '';
                renderComboFields();
                if (modalEl) modalEl.classList.add('is-open');
            });
        });

        if (closeBtn && modalEl) {
            closeBtn.addEventListener('click', function () { modalEl.classList.remove('is-open'); });
            modalEl.addEventListener('click', function (e) { if (e.target === modalEl) modalEl.classList.remove('is-open'); });
        }

        if (resetComboBtn) {
            resetComboBtn.addEventListener('click', function () {
                currentValues = {};
                currentSchema.forEach(function (f) { currentValues[f.key] = f.default; });
                renderComboFields();
            });
        }

        if (saveComboBtn) {
            saveComboBtn.addEventListener('click', function () {
                if (typeof window.seazonifyAdmin === 'undefined' || !currentComboId) return;
                saveComboBtn.disabled = true;
                var data = new FormData();
                data.append('action', 'seazonify_save_combo_config');
                data.append('nonce', window.seazonifyAdmin.nonce);
                data.append('effect_id', currentComboId);
                data.append('config', JSON.stringify(currentValues));

                fetch(window.seazonifyAdmin.ajax_url, { method: 'POST', body: data, credentials: 'same-origin' })
                    .then(function (r) { return r.json(); })
                    .then(function (res) {
                        if (res && res.success) {
                            savedComboConfigs[currentComboId] = Object.assign({}, currentValues);
                            if (comboSaveMsg) comboSaveMsg.textContent = res.data.message || 'Saved!';
                            setTimeout(function () { window.location.reload(); }, 500);
                        } else {
                            saveComboBtn.disabled = false;
                        }
                    })
                    .catch(function () { saveComboBtn.disabled = false; });
            });
        }
    })();
</script>