/**
 * Seazonify Customizer Controls
 * With progressive loading and smart client-side search
 */

(function ($, wp) {
    'use strict';

    // Current selections (only one per type)
    let selectedVisual = '';
    let selectedAudio = '';
    let selectedCombo = seazonifyEffects.selected_combo || '';
    let comboConfigs = {};

    // Global cache for effect details (to look up URLs for preview)
    const effectsCache = {};

    // Loaded effects (all effects loaded so far)
    let loadedEffects = {
        visual: [],
        audio: [],
        combos: []
    };

    // Pagination state
    let currentPage = {
        visual: 0,
        audio: 0,
        combos: 0
    };

    let totalPages = {
        visual: 1,
        audio: 1,
        combos: 1
    };

    let isLoading = {
        visual: false,
        audio: false,
        combos: false
    };

    // Search state
    let searchQuery = '';
    let searchPage = {
        visual: 1,
        audio: 1,
        combos: 1
    };
    let isSearching = false;

    // Wait for customizer to be ready
    // Use the official WordPress Customizer pattern to wait for the section
    wp.customize.section('seazonify_section', function (section) {

        // Build the custom interface when section is expanded
        section.expanded.bind(function (isExpanded) {
            if (isExpanded && !section.customInterfaceBuilt) {
                buildCustomInterface(section);
                section.customInterfaceBuilt = true;
            }
        });
    });

    function buildCustomInterface(section) {
        const $section = $('#accordion-section-seazonify_section .accordion-section-content');

        // Hide default controls
        $('#customize-control-seazonify_visual_effect, #customize-control-seazonify_audio_effect, #customize-control-seazonify_combo_effect').hide();

        // Get current settings
        const visualSetting = wp.customize('seazonify_settings[visual_effect]');
        const audioSetting = wp.customize('seazonify_settings[audio_effect]');
        const comboSetting = wp.customize('seazonify_settings[combo_effect]');
        const comboConfigsSetting = wp.customize('seazonify_settings[combo_configs]');

        // Get current selections
        selectedVisual = visualSetting.get() || '';
        selectedAudio = audioSetting.get() || '';
        selectedCombo = comboSetting.get() || '';
        const rawConfigs = comboConfigsSetting ? comboConfigsSetting.get() : {};
        comboConfigs = (rawConfigs && typeof rawConfigs === 'object' && !Array.isArray(rawConfigs))
            ? JSON.parse(JSON.stringify(rawConfigs))
            : {};

        // Load initial effects from localized data
        loadedEffects.visual = seazonifyEffects.visual || [];
        loadedEffects.audio = seazonifyEffects.audio || [];
        loadedEffects.combos = seazonifyEffects.combos || [];

        // Set total pages from localized pagination data
        totalPages.visual = parseInt(seazonifyPagination.visual) || 1;
        totalPages.audio = parseInt(seazonifyPagination.audio) || 1;
        totalPages.combos = parseInt(seazonifyPagination.combos) || 1;

        // Create 3-tab interface HTML with search
        const html = `
            <div class="seazonify-customizer-interface">
                <div class="seazonify-description-area">
                    <p class="seazonify-plain-description">Seazonify empowers your WordPress site with high-performance seasonal visual and audio effects designed to increase visitor engagement and delight your audience throughout the year.</p>
                </div>
                <div class="seazonify-search-box">
                    <input type="text" id="seazonify-search-input" placeholder="Search effects..." />
                    <svg class="search-icon" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                </div>

                <div class="seazonify-tabs">
                    <div class="seazonify-tab active" data-tab="visual">Visual</div>
                    <div class="seazonify-tab" data-tab="audio">Audio</div>
                    <div class="seazonify-tab" data-tab="combos">Combos</div>
                </div>

                <div class="seazonify-panes">
                    <div class="seazonify-pane active" data-pane="visual">
                        <div class="seazonify-effects-list" id="seazonify-visual-list" data-type="visual"></div>
                        <div class="seazonify-loading-more" id="seazonify-visual-loading" style="display:none;">Loading more...</div>
                    </div>
                    <div class="seazonify-pane" data-pane="audio">
                        <div class="seazonify-effects-list" id="seazonify-audio-list" data-type="audio"></div>
                        <div class="seazonify-loading-more" id="seazonify-audio-loading" style="display:none;">Loading more...</div>
                    </div>
                    <div class="seazonify-pane" data-pane="combos">
                        <div class="seazonify-effects-list" id="seazonify-combos-list" data-type="combos"></div>
                        <div class="seazonify-loading-more" id="seazonify-combos-loading" style="display:none;">Loading more...</div>
                    </div>
                </div>
            </div>
        `;

        // Insert after the enable control so the toggle is on top
        $('#customize-control-seazonify_enabled').after(html);

        // Render initial loading state for the active tab
        renderEffects('visual', [], false, true);

        // Initial marker check
        updateTabMarkers();

        // ONLY load the active tab initially (visual)
        loadMoreEffects('visual');

        // Tab switching - use event delegation
        $(document).on('click', '.seazonify-tab', function (e) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();

            const tab = $(this).data('tab');

            $('.seazonify-tab').removeClass('active');
            $(this).addClass('active');
            $('.seazonify-pane').removeClass('active');
            $(`.seazonify-pane[data-pane="${tab}"]`).addClass('active');

            // Trigger search or initial load for the new tab
            try {
                const $targetList = $(`#seazonify-${tab}-list`);

                if (isSearching && searchQuery) {
                    renderEffects(tab, [], false, true);
                    searchPage[tab] = 0;
                    executeSearch(tab, searchQuery);
                } else if (loadedEffects[tab].length === 0) {
                    // ABSOLUTE FORCE: Ensure call is never skipped for the first visit
                    isLoading[tab] = false;
                    currentPage[tab] = 0;
                    renderEffects(tab, [], false, true);
                    loadMoreEffects(tab);
                }
            } catch (err) {
                loadMoreEffects(tab);
            }

            return false;
        });

        // Search functionality
        $('#seazonify-search-input').on('input', debounce(handleSearch, 300));

        // Infinite scroll for each list
        $('.seazonify-effects-list').on('scroll', function () {
            const $list = $(this);
            const type = $list.data('type');

            // Check if scrolled near bottom (80%)
            const scrollTop = $list.scrollTop();
            const scrollHeight = $list[0].scrollHeight;
            const clientHeight = $list.height();

            if (scrollTop + clientHeight >= scrollHeight * 0.8) {
                if (searchQuery) {
                    loadMoreSearchResults(type);
                } else {
                    loadMoreEffects(type);
                }
            }
        });
    }

    function renderEffects(type, effects, append = false, isInitial = false) {
        const listId = `#seazonify-${type}-list`;
        const $list = $(listId);

        if (!append) {
            $list.empty();
        }

        if (effects.length === 0 && !append) {
            if (isInitial) {
                $list.html('<div class="seazonify-loading"><div class="spinner"></div><p>Loading effects...</p></div>');
            } else {
                $list.html('<p class="seazonify-no-effects">No effects available</p>');
            }
            return;
        }

        effects.forEach(effect => {
            // Cache the effect for preview lookups
            effectsCache[effect.id] = effect;

            let isSelected = false;
            if (type === 'visual') isSelected = String(selectedVisual) === String(effect.id);
            else if (type === 'audio') isSelected = String(selectedAudio) === String(effect.id);
            else if (type === 'combos') isSelected = String(selectedCombo) === String(effect.id);

            // Premium Card Structure mirroring Workspace
            const $card = $('<div class="seazonify-effect-card"></div>')
                .toggleClass('selected', isSelected)
                .attr('data-effect-id', effect.id)
                .attr('data-effect-type', type);

            const $cardTop = $('<div class="card-top"></div>');

            // Preview Area (Image or Icon)
            const $preview = $('<div class="effect-visual-preview"></div>');
            if (effect.thumbnail) {
                $preview.append(`<img src="${effect.thumbnail}" alt="${effect.name}" />`);
            } else {
                $preview.append(`<span class="effect-icon-fallback">${effect.icon || '✨'}</span>`);
            }

            // Info Area
            const $info = $('<div class="effect-info"></div>');
            $info.append(`<div class="effect-name">${effect.name}</div>`);
            $info.append(`<div class="effect-description">${effect.description || ''}</div>`);

            // Selection Checkmark
            const $check = $('<div class="effect-select-icon"></div>');
            if (isSelected) {
                // Check circle icon matching Workspace
                $check.html('<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>');
            }

            $cardTop.append($preview).append($info).append($check);

            // Metadata Row (Match Workspace: Author, Rating, Info Icon with Tag Tooltip)
            const $cardBottom = $('<div class="card-bottom effect-meta"></div>');
            const $metaLeft = $('<div class="meta-left"></div>');

            // Author
            $metaLeft.append(`<span class="meta-author">${effect.author || 'Seazonify'}</span>`);

            // Rating
            const ratingNumber = parseFloat(effect.rating);
            const ratingText = (ratingNumber > 0) ? ratingNumber.toFixed(1) : 'New';
            $metaLeft.append(`<span class="meta-rating"><svg class="rating-star" viewBox="0 0 24 24" width="12" height="12"><path fill="currentColor" stroke="none" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>${ratingText}</span>`);

            if (type === 'combos' && effect.schema && Object.keys(effect.schema).length > 0) {
                $metaLeft.append('<span class="meta-customizable-badge">Customizable</span>');
            }

            // Info Icon & Tag Tooltip (Right side)
            const $metaRight = $('<div class="meta-right"></div>');
            const $infoWrapper = $('<div class="effect-info-wrapper"></div>');
            const $infoIcon = $('<div class="info-icon"><svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg></div>');

            const $metaTags = $('<div class="meta-tags-tooltip"></div>');
            const tagsList = (effect.tags && Array.isArray(effect.tags) && effect.tags.length > 0) ? effect.tags : [type === 'combos' ? 'combo' : type];

            tagsList.forEach(tag => {
                $metaTags.append(`<span class="tag">${tag}</span>`);
            });

            $infoWrapper.append($infoIcon).append($metaTags);
            $metaRight.append($infoWrapper);

            $cardBottom.append($metaLeft).append($metaRight);
            $card.append($cardTop).append($cardBottom);

            $card.on('click', function () {
                toggleEffect(effect.id, type);
            });

            $list.append($card);
        });

        if (type === 'combos') {
            renderComboCustomizer(selectedCombo);
        }
    }

    function loadMoreEffects(type) {
        // Special case: if we have 0 effects, always allow loading the first page once
        const isFirstLoad = (loadedEffects[type].length === 0 && currentPage[type] === 0);

        // Don't load if already loading or no more pages (unless it's the very first load)
        if (isLoading[type] || (!isFirstLoad && currentPage[type] >= totalPages[type] && totalPages[type] > 0)) {
            return;
        }

        isLoading[type] = true;

        // Only show "Loading more..." at bottom if not the first page
        if (currentPage[type] > 0) {
            $(`#seazonify-${type}-loading`).show();
        }

        const nextPage = (currentPage[type] || 0) + 1;

        $.ajax({
            url: seazonifyAjax.ajax_url,
            type: 'POST',
            cache: false, // Manual jQuery cache bust
            data: {
                action: 'seazonify_load_page',
                type: type,
                page: nextPage,
                nonce: seazonifyAjax.nonce,
                _cache_bust: Date.now() // Forced unique request ID
            },
            success: function (response) {
                if (response.success) {
                    // Add to loaded effects
                    loadedEffects[type] = loadedEffects[type].concat(response.data.effects);

                    // Render new effects (append if not first page)
                    renderEffects(type, response.data.effects, currentPage[type] > 0);

                    // Update page counter
                    currentPage[type] = nextPage;

                    // Update total pages if returned
                    if (response.data.total_pages) {
                        totalPages[type] = response.data.total_pages;
                    }
                }
            },
            error: function (xhr, status, error) {
            },
            complete: function () {
                isLoading[type] = false;
                $(`#seazonify-${type}-loading`).hide();
            }
        });
    }

    function handleSearch() {
        searchQuery = $('#seazonify-search-input').val().trim();
        const activeTab = $('.seazonify-tab.active').data('tab');

        if (!searchQuery) {
            // No search query - restore original loaded effects for ALL tabs
            isSearching = false;
            ['visual', 'audio', 'combos'].forEach(type => {
                renderEffects(type, loadedEffects[type]);
            });
            return;
        }

        isSearching = true;

        // Clear only the current tab and show loading
        const $list = $(`#seazonify-${activeTab}-list`);
        $list.html('<div class="seazonify-loading"><div class="spinner"></div><p>Searching effects...</p></div>');

        // Reset search pages for this query
        searchPage[activeTab] = 0; // Will be incremented in searchInNextPage

        executeSearch(activeTab, searchQuery);
    }

    function executeSearch(type, query) {
        // Don't load if already loading or no more pages
        if (isLoading[type] || (searchPage[type] > 0 && searchPage[type] >= totalPages[type])) {
            return;
        }

        isLoading[type] = true;
        const nextPage = (searchPage[type] || 0) + 1;
        $(`#seazonify-${type}-loading`).show();

        $.ajax({
            url: seazonifyAjax.ajax_url,
            type: 'POST',
            data: {
                action: 'seazonify_search_effects',
                type: type,
                page: nextPage,
                query: query,
                nonce: seazonifyAjax.nonce
            },
            success: function (response) {
                if (response.success && response.data.effects) {
                    // Render effects (append if page > 1)
                    renderEffects(type, response.data.effects, nextPage > 1);

                    searchPage[type] = nextPage;
                    totalPages[type] = response.data.total_pages || 1;

                    if (response.data.effects.length === 0 && nextPage === 1) {
                        $(`#seazonify-${type}-list`).html('<p class="seazonify-no-effects">No matches found for "' + query + '"</p>');
                    }
                }
            },
            complete: function () {
                isLoading[type] = false;
                $(`#seazonify-${type}-loading`).hide();
            }
        });
    }



    function searchInNextPage(type) {
        if (!isSearching || !searchQuery) return;
        executeSearch(type, searchQuery);
    }

    function loadMoreSearchResults(type) {
        executeSearch(type, searchQuery);
    }

    function toggleEffect(effectId, type) {
        if (type === 'combos' || type === 'combo') {
            selectedCombo = (String(selectedCombo) === String(effectId)) ? '' : effectId;
        } else if (type === 'visual') {
            selectedVisual = (String(selectedVisual) === String(effectId)) ? '' : effectId;
        } else if (type === 'audio') {
            selectedAudio = (String(selectedAudio) === String(effectId)) ? '' : effectId;
        }

        // Update WordPress settings
        wp.customize('seazonify_settings[enabled]').set(true);
        wp.customize('seazonify_settings[visual_effect]').set(selectedVisual);
        wp.customize('seazonify_settings[audio_effect]').set(selectedAudio);
        wp.customize('seazonify_settings[combo_effect]').set(selectedCombo);

        // Update UI for ALL cards
        updateAllCards();

        // Update tab markers
        updateTabMarkers();

        // Update Combo Customizer panel
        renderComboCustomizer(selectedCombo);

        // Notify preview
        notifyPreview();
    }

    function updateAllCards() {
        const checkSvg = '<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>';
        $('.seazonify-effect-card').each(function () {
            const $card = $(this);
            const effectId = $card.data('effect-id');
            const effectType = $card.data('effect-type');

            let isSelected = false;
            if (effectType === 'visual') isSelected = String(effectId) === String(selectedVisual);
            else if (effectType === 'audio') isSelected = String(effectId) === String(selectedAudio);
            else if (effectType === 'combos') isSelected = String(effectId) === String(selectedCombo);

            $card.toggleClass('selected', isSelected);
            $card.find('.effect-select-icon').html(isSelected ? checkSvg : '');
        });
    }

    function escapeHtmlAttr(val) {
        return String(val === undefined || val === null ? '' : val)
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    const sendComboConfigToPreview = debounce(function (comboId, config) {
        if (wp.customize && wp.customize.previewer && typeof wp.customize.previewer.send === 'function') {
            wp.customize.previewer.send('seazonify-combo-config', {
                comboId: comboId,
                config: config
            });
        }
    }, 120);

    function syncComboConfigSetting(comboId, config, immediate) {
        comboConfigs[comboId] = config;
        const setting = wp.customize && wp.customize('seazonify_settings[combo_configs]');
        if (setting) {
            setting.set(JSON.parse(JSON.stringify(comboConfigs)));
        }
        if (immediate) {
            if (wp.customize && wp.customize.previewer && typeof wp.customize.previewer.send === 'function') {
                wp.customize.previewer.send('seazonify-combo-config', {
                    comboId: comboId,
                    config: config
                });
            }
        } else {
            sendComboConfigToPreview(comboId, config);
        }
    }

    let comboCustomizerOpen = true;

    function renderComboCustomizer(comboId) {
        $('#seazonify-combos-list .seazonify-combo-customizer').remove();

        if (!comboId) {
            return;
        }

        const $card = $('#seazonify-combos-list .seazonify-effect-card').filter(function () {
            return String($(this).data('effect-id')) === String(comboId);
        }).first();

        if (!$card.length) {
            return;
        }

        const effect = effectsCache[comboId] || (loadedEffects.combos || []).find(e => String(e.id) === String(comboId));
        if (!effect || !effect.schema || typeof effect.schema !== 'object') {
            return;
        }

        const rawSchema = effect.schema;
        const schemaList = Array.isArray(rawSchema)
            ? rawSchema
            : Object.keys(rawSchema).map(k => Object.assign({ key: k }, rawSchema[k]));

        if (schemaList.length === 0) {
            return;
        }

        const $panel = $('<div class="seazonify-combo-customizer"></div>');
        $panel.on('click mousedown pointerdown keydown', function (e) {
            e.stopPropagation();
        });

        const defaults = {};
        schemaList.forEach(field => {
            if (field && field.key) {
                defaults[field.key] = field.default !== undefined ? field.default : '';
            }
        });

        const currentConfig = Object.assign({}, defaults, comboConfigs[comboId] || {});

        // Group fields by field.group
        const groups = {};
        schemaList.forEach(field => {
            if (!field || !field.key) return;
            const groupName = field.group || 'General';
            if (!groups[groupName]) groups[groupName] = [];
            groups[groupName].push({ key: field.key, field });
        });

        $panel.empty();

        $panel.toggleClass('open', comboCustomizerOpen);

        const resetSvg = '<svg viewBox="0 0 24 24" width="13" height="13" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>';
        const $header = $(`
            <div class="szfy-cc-header" role="button" tabindex="0" aria-expanded="${comboCustomizerOpen ? 'true' : 'false'}">
                <div class="szfy-cc-title-wrap">
                    <span class="szfy-cc-chevron szfy-cc-header-chevron">&#9662;</span>
                    <span class="szfy-cc-title">Customize</span>
                </div>
                <button type="button" class="szfy-cc-reset-btn" title="Reset to defaults" aria-label="Reset to defaults">${resetSvg}</button>
            </div>
        `);

        $header.on('click', function (e) {
            if ($(e.target).closest('.szfy-cc-reset-btn').length) return;
            comboCustomizerOpen = !comboCustomizerOpen;
            $panel.toggleClass('open', comboCustomizerOpen);
            $header.attr('aria-expanded', comboCustomizerOpen ? 'true' : 'false');
        });

        $header.on('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                $header.trigger('click');
            }
        });

        $header.find('.szfy-cc-reset-btn').on('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            const resetCopy = JSON.parse(JSON.stringify(defaults));
            syncComboConfigSetting(comboId, resetCopy, true);
            renderComboCustomizer(comboId);
        });

        $panel.append($header);

        const $groupsWrap = $('<div class="szfy-cc-groups"></div>');

        Object.keys(groups).forEach((groupName, groupIdx) => {
            const $group = $('<div class="szfy-cc-group"></div>');
            if (groupIdx === 0) $group.addClass('open');

            const $groupHeader = $(`
                <button type="button" class="szfy-cc-group-toggle">
                    <span>${escapeHtmlAttr(groupName)}</span>
                    <span class="szfy-cc-chevron">&#9662;</span>
                </button>
            `);
            $groupHeader.on('click', function (e) {
                e.preventDefault();
                $group.toggleClass('open');
            });

            const $groupBody = $('<div class="szfy-cc-group-body"></div>');

            groups[groupName].forEach(({ key, field }) => {
                const val = currentConfig[key] !== undefined ? currentConfig[key] : '';
                const label = field.label || key;
                const type = (field.type || 'text').toLowerCase();
                const $row = $('<div class="szfy-cc-field"></div>');

                if (type === 'toggle' || type === 'boolean') {
                    const checked = Boolean(val);
                    const $toggleLabel = $(`
                        <label class="szfy-cc-toggle-row">
                            <span class="szfy-cc-label">${escapeHtmlAttr(label)}</span>
                            <span class="szfy-cc-switch">
                                <input type="checkbox" class="szfy-cc-checkbox" ${checked ? 'checked' : ''} />
                                <span class="szfy-cc-slider"></span>
                            </span>
                        </label>
                    `);
                    $toggleLabel.find('input').on('change', function () {
                        currentConfig[key] = $(this).is(':checked');
                        syncComboConfigSetting(comboId, currentConfig, true);
                    });
                    $row.append($toggleLabel);
                } else if (type === 'color') {
                    $row.append(`<label class="szfy-cc-label">${escapeHtmlAttr(label)}</label>`);
                    const $colorWrap = $(`
                        <div class="szfy-cc-color-wrap">
                            <input type="color" class="szfy-cc-color-picker" value="${escapeHtmlAttr(val || '#000000')}" />
                            <input type="text" class="szfy-cc-input szfy-cc-color-text" value="${escapeHtmlAttr(val)}" />
                        </div>
                    `);
                    const $picker = $colorWrap.find('.szfy-cc-color-picker');
                    const $text = $colorWrap.find('.szfy-cc-color-text');
                    $picker.on('input', function () {
                        const v = $(this).val();
                        $text.val(v);
                        currentConfig[key] = v;
                        syncComboConfigSetting(comboId, currentConfig, false);
                    });
                    $text.on('input', function () {
                        const v = $(this).val();
                        if (/^#[0-9a-fA-F]{6}$/.test(v)) $picker.val(v);
                        currentConfig[key] = v;
                        syncComboConfigSetting(comboId, currentConfig, false);
                    });
                    $row.append($colorWrap);
                } else if (type === 'select' && Array.isArray(field.options)) {
                    $row.append(`<label class="szfy-cc-label">${escapeHtmlAttr(label)}</label>`);
                    const $select = $('<select class="szfy-cc-select"></select>');
                    field.options.forEach(opt => {
                        const optVal = typeof opt === 'object' ? opt.value : opt;
                        const optLabel = typeof opt === 'object' ? opt.label : opt;
                        const selectedAttr = String(val) === String(optVal) ? 'selected' : '';
                        $select.append(`<option value="${escapeHtmlAttr(optVal)}" ${selectedAttr}>${escapeHtmlAttr(optLabel)}</option>`);
                    });
                    $select.on('change', function () {
                        currentConfig[key] = $(this).val();
                        syncComboConfigSetting(comboId, currentConfig, true);
                    });
                    $row.append($select);
                } else if (type === 'range') {
                    const min = field.min !== undefined ? field.min : 0;
                    const max = field.max !== undefined ? field.max : 100;
                    const step = field.step !== undefined ? field.step : 1;
                    const unit = field.unit || '';
                    const $rangeHeader = $(`<div class="szfy-cc-range-header"><label class="szfy-cc-label">${escapeHtmlAttr(label)}</label><span class="szfy-cc-range-val">${escapeHtmlAttr(val)}${escapeHtmlAttr(unit)}</span></div>`);
                    const $range = $(`<input type="range" class="szfy-cc-range" min="${min}" max="${max}" step="${step}" value="${escapeHtmlAttr(val)}" />`);
                    $range.on('input', function () {
                        const num = parseFloat($(this).val());
                        $rangeHeader.find('.szfy-cc-range-val').text(num + unit);
                        currentConfig[key] = num;
                        syncComboConfigSetting(comboId, currentConfig, false);
                    });
                    $row.append($rangeHeader).append($range);
                } else if (type === 'textarea') {
                    $row.append(`<label class="szfy-cc-label">${escapeHtmlAttr(label)}</label>`);
                    const $ta = $(`<textarea class="szfy-cc-textarea" rows="2">${escapeHtmlAttr(val)}</textarea>`);
                    $ta.on('input', function () {
                        currentConfig[key] = $(this).val();
                        syncComboConfigSetting(comboId, currentConfig, false);
                    });
                    $row.append($ta);
                } else {
                    const inputType = (type === 'number' || type === 'url' || type === 'date' || type === 'datetime-local') ? type : 'text';
                    $row.append(`<label class="szfy-cc-label">${escapeHtmlAttr(label)}</label>`);
                    const $inp = $(`<input type="${inputType}" class="szfy-cc-input" value="${escapeHtmlAttr(val)}" placeholder="${escapeHtmlAttr(field.placeholder || '')}" />`);
                    $inp.on('input', function () {
                        currentConfig[key] = inputType === 'number' ? parseFloat($(this).val() || 0) : $(this).val();
                        syncComboConfigSetting(comboId, currentConfig, false);
                    });
                    $row.append($inp);
                }

                $groupBody.append($row);
            });

            $group.append($groupHeader).append($groupBody);
            $groupsWrap.append($group);
        });

        $panel.append($groupsWrap);
        $card.append($panel);
    }

    function updateTabMarkers() {
        $('.seazonify-tab').each(function () {
            const $tab = $(this);
            const tabType = $tab.data('tab');
            let hasSelection = false;

            if (tabType === 'visual') hasSelection = !!selectedVisual;
            else if (tabType === 'audio') hasSelection = !!selectedAudio;
            else if (tabType === 'combos') hasSelection = !!selectedCombo;

            $tab.toggleClass('has-selection', hasSelection);
        });
    }

    function notifyPreview() {
        // Send current selections to preview
        // To ensure the script is flawlessly injected into the live page without
        // DOM timing issues, we rely on the PHP injection by refreshing the preview frame.
        if (wp.customize && wp.customize.previewer && typeof wp.customize.previewer.refresh === 'function') {
            wp.customize.previewer.refresh();
        }
    }

    // Debounce helper
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

})(jQuery, wp);
