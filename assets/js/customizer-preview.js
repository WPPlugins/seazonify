/**
 * Seazonify Customizer Preview
 * Real-time reactive preview without page refresh
 */

(function($, wp) {
    'use strict';
    
    // Listen for customizer ready
    wp.customize.bind('preview-ready', function() {

        // Listen for internal enable/disable
        wp.customize('seazonify_settings[enabled]', function(value) {
            value.bind(function(isEnabled) {
                if (!isEnabled) {
                    removeSeazonify();
                } else {
                    applyEffects();
                }
            });
        });

        // Listen for direct messages from the control pane (faster and more direct)
        wp.customize.preview.bind('seazonify-update-effects', function(data) {
            applyEffects(data, true); // Force apply even if globally disabled
        });

        // Live combo config updates without full page reload
        wp.customize.preview.bind('seazonify-combo-config', function(payload) {
            if (!payload || !payload.config) return;
            if (window.SeazonifyController && typeof window.SeazonifyController.setComboConfig === 'function') {
                window.SeazonifyController.setComboConfig(payload.config);
            } else {
                const script = document.getElementById('seazonify-live-controller');
                if (script) {
                    script.setAttribute('data-combo-config', JSON.stringify(payload.config));
                }
            }
        });

        // Toggle controller button visibility instantly
        wp.customize('seazonify_settings[show_controller]', function(value) {
            value.bind(function(show) {
                if (window.SeazonifyController && typeof window.SeazonifyController.setSidebarVisible === 'function') {
                    window.SeazonifyController.setSidebarVisible(show);
                    return;
                }
                const $btn = $('.szfy-sidebar-btn');
                if ($btn.length) {
                    if (show) $btn.show();
                    else $btn.hide();
                }
            });
        });
    });

    /**
     * Apply effects dynamically by injecting the controller script
     * @param {Object} data Selection data (optional)
     * @param {Boolean} force Force apply even if globally disabled (Customizer preview)
     */
    function applyEffects(data, force = false) {
        const isEnabled = wp.customize('seazonify_settings[enabled]').get();
        if (!isEnabled && !force) {
            return;
        }

        // If no data passed, get from Customizer settings
        if (!data) {
            const comboId = wp.customize('seazonify_settings[combo_effect]') ? wp.customize('seazonify_settings[combo_effect]').get() : '';
            const allComboConfigs = wp.customize('seazonify_settings[combo_configs]') ? wp.customize('seazonify_settings[combo_configs]').get() : {};
            data = {
                visual: wp.customize('seazonify_settings[visual_effect]').get(),
                audio: wp.customize('seazonify_settings[audio_effect]').get(),
                combo: comboId,
                comboConfig: (comboId && allComboConfigs && allComboConfigs[comboId]) ? allComboConfigs[comboId] : null
            };
        }

        // Remove existing scripts/effects first
        removeSeazonify();

        // If nothing selected, just return
        if (!data.visual && !data.audio && !data.combo) {
            return;
        }

        // Get direct URLs if provided, otherwise fallback to guessing
        const getAssetUrl = (id, type, providedUrl) => {
            if (providedUrl) return providedUrl;
            if (!id) return null;
            // Use the absolute effects_url passed from PHP
            return `${seazonify_preview_data.effects_url}${type}/${id}.js`;
        };

        const script = document.createElement('script');
        script.id = 'seazonify-live-controller';
        script.src = seazonify_preview_data.controller_url;
        script.defer = true;
        script.setAttribute('crossorigin', 'anonymous');

        if (seazonify_preview_data.cdn_base) {
            script.setAttribute('seazonify-base', seazonify_preview_data.cdn_base);
            script.setAttribute('seazonify-cdn', seazonify_preview_data.cdn_base);
        }
        const showCtrl = wp.customize('seazonify_settings[show_controller]')
            ? wp.customize('seazonify_settings[show_controller]').get()
            : seazonify_preview_data.show_controller;
        script.setAttribute('data-sidebar', showCtrl ? 'true' : 'false');

        if (data.combo) {
            const comboUrl = getAssetUrl(data.combo, 'combo', data.comboUrl);
            if (comboUrl) script.setAttribute('combo', comboUrl);
            if (data.comboConfig && typeof data.comboConfig === 'object' && Object.keys(data.comboConfig).length > 0) {
                script.setAttribute('data-combo-config', JSON.stringify(data.comboConfig));
            }
        }

        if (data.visual) {
            const visualUrl = getAssetUrl(data.visual, 'visual', data.visualUrl);
            if (visualUrl) script.setAttribute('visual', visualUrl);
        }
        
        if (data.audio) {
            const audioUrl = getAssetUrl(data.audio, 'audio', data.audioUrl);
            if (audioUrl) script.setAttribute('audio', audioUrl);
        }

        document.body.appendChild(script);
    }

    /**
     * Remove Seazonify scripts and DOM elements
     */
    function removeSeazonify() {
        // Remove the script tag
        $('#seazonify-live-controller').remove();
        
        // Remove common Seazonify DOM elements
        // Usually effects use these classes/IDs
        $('.seazonify-visual-container, .seazonify-audio-container, #seazonify-canvas, #szfy-combo-container, #szfy-combo, #szfy-controller-host, .szfy-sidebar-btn, #szfy-sidebar').remove();
        
        // Stop any playing audio
        if (window.SeazonifyAudio) {
            try { window.SeazonifyAudio.stop(); } catch(e) {}
        }

        // Clean up global instances if they exist
        window.SeazonifyVisual = null;
        window.SeazonifyAudio = null;
        window.SeazonifyCombo = null;
        window.SeazonifyController = null;

    }
    
})(jQuery, wp);
