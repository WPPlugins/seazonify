<?php
/**
 * Welcome Page Template (Onboarding)
 */

if (!defined('ABSPATH')) {
    exit;
}

$seazonify_current_user = wp_get_current_user();
$seazonify_admin_email  = $seazonify_current_user->user_email;
$seazonify_admin_name   = $seazonify_current_user->display_name;
?>

<div class="wrap seazonify-admin-wrap seazonify-welcome-wrap">
    <div class="seazonify-welcome-container">
        <!-- Static Clean Header -->
        <div class="seazonify-welcome-header">
            <div class="seazonify-logo">
                <img src="<?php echo esc_url(SEAZONIFY_LOGO_URL); ?>" alt="Seazonify" class="seazonify-logo-img">
                <p class="tagline"><?php esc_html_e('Seasonal campaigns, effects, and ambient audio for WordPress.', 'seazonify'); ?></p>
            </div>
        </div>

        <div class="seazonify-onboarding-card">
            <!-- Minimal Progress Pill Bar -->
            <div class="seazonify-steps-indicator">
                <div class="step-dot active" data-step="1"></div>
                <div class="step-line"></div>
                <div class="step-dot" data-step="2"></div>
                <div class="step-line registration-line" style="display:none;"></div>
                <div class="step-dot registration-dot" data-step="3" style="display:none;"></div>
            </div>

            <!-- Step 1: Email Entry -->
            <div class="onboarding-step active" id="step-1">
                <h2><?php esc_html_e('Connect Your Account', 'seazonify'); ?></h2>
                <p class="step-description"><?php esc_html_e('Enter your email to verify and link this WordPress site to Seazonify, or skip to use bundled local effects right away.', 'seazonify'); ?></p>

                <div class="form-group">
                    <label for="seazonify-email"><?php esc_html_e('Work or Admin Email', 'seazonify'); ?></label>
                    <input type="email" id="seazonify-email" value="<?php echo esc_attr($seazonify_admin_email); ?>" placeholder="you@example.com">
                    <p class="description"><?php esc_html_e('We’ll send a one-time 6-digit verification code—no password required to sign in.', 'seazonify'); ?></p>
                </div>

                <div class="step-actions">
                    <button type="button" id="btn-init-connect" class="button button-primary button-hero">
                        <?php esc_html_e('Continue with Email', 'seazonify'); ?>
                        <span class="sz-spinner"></span>
                    </button>
                    <button type="button" id="btn-skip-onboarding" class="button button-link">
                        <?php esc_html_e('Skip for now — continue in Local Mode', 'seazonify'); ?>
                    </button>
                </div>
            </div>

            <!-- Step 2: OTP Verification -->
            <div class="onboarding-step" id="step-2">
                <h2><?php esc_html_e('Check Your Inbox', 'seazonify'); ?></h2>
                <p class="step-description"><?php esc_html_e('Enter the 6-digit verification code sent to', 'seazonify'); ?> <strong id="display-email" style="color:#fff;"></strong>.</p>

                <div class="otp-input-container">
                    <input type="text" class="otp-digit" maxlength="1" pattern="\d*">
                    <input type="text" class="otp-digit" maxlength="1" pattern="\d*">
                    <input type="text" class="otp-digit" maxlength="1" pattern="\d*">
                    <input type="text" class="otp-digit" maxlength="1" pattern="\d*">
                    <input type="text" class="otp-digit" maxlength="1" pattern="\d*">
                    <input type="text" class="otp-digit" maxlength="1" pattern="\d*">
                </div>
                <input type="hidden" id="seazonify-otp">

                <div class="step-actions">
                    <button type="button" id="btn-verify-otp" class="button button-primary button-hero" disabled>
                        <?php esc_html_e('Verify & Connect', 'seazonify'); ?>
                        <span class="sz-spinner"></span>
                    </button>
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; margin-top:4px;">
                        <button type="button" id="btn-resend-otp" class="button button-link" disabled>
                            <?php esc_html_e('Resend code in 60s', 'seazonify'); ?>
                        </button>
                        <button type="button" id="btn-back-to-1" class="button button-link"><?php esc_html_e('Use a different email', 'seazonify'); ?></button>
                    </div>
                </div>
            </div>

            <!-- Step 3: Registration (New Users) -->
            <div class="onboarding-step" id="step-3">
                <h2><?php esc_html_e('Finish Setting Up', 'seazonify'); ?></h2>
                <p class="step-description"><?php esc_html_e('Create your Seazonify profile to sync this site.', 'seazonify'); ?></p>

                <div class="form-group">
                    <label for="seazonify-name"><?php esc_html_e('Full Name', 'seazonify'); ?></label>
                    <input type="text" id="seazonify-name" value="<?php echo esc_attr($seazonify_admin_name); ?>" placeholder="Your Name">
                </div>

                <div class="form-group">
                    <label for="seazonify-password"><?php esc_html_e('Password', 'seazonify'); ?></label>
                    <input type="password" id="seazonify-password" placeholder="Choose a secure password">
                </div>

                <div class="step-actions">
                    <button type="button" id="btn-complete-reg" class="button button-primary button-hero">
                        <?php esc_html_e('Complete & Connect', 'seazonify'); ?>
                        <span class="sz-spinner"></span>
                    </button>
                </div>
            </div>

            <!-- Feedback Messages -->
            <div id="onboarding-feedback" class="feedback-message"></div>
        </div>

        <div class="seazonify-welcome-footer">
            <p>&copy; <?php echo esc_html(gmdate('Y')); ?> <a href="https://seazonify.com" target="_blank" rel="noopener noreferrer"><?php esc_html_e('Seazonify', 'seazonify'); ?></a> &bull; <a href="https://seazonify.com/blog" target="_blank" rel="noopener noreferrer"><?php esc_html_e('Blog & Guides', 'seazonify'); ?></a> &bull; <a href="https://discord.gg/j6zJ866R" target="_blank" rel="noopener noreferrer"><?php esc_html_e('Discord', 'seazonify'); ?></a></p>
        </div>
    </div>
</div>
<?php
// Inline styles and scripts moved to admin.css and admin.js
?>
