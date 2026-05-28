<template>

    <div>

        <CForm class="settings-profile">

            <!-- Name -->
            <div class="form-group mb-3">

                <div class="shimmer skeleton-radius skeleton-label mb-2"></div>

                <div class="input-group input-wrapper">

                    <span class="input-group-text shimmer skeleton-icon"></span>

                    <div class="form-control shimmer skeleton-input"></div>

                </div>

            </div>

            <!-- Email -->
            <div class="form-group mb-3">

                <div class="shimmer skeleton-radius skeleton-label mb-2"></div>

                <div class="input-group input-wrapper">

                    <span class="input-group-text shimmer skeleton-icon"></span>

                    <div class="form-control shimmer skeleton-input"></div>

                </div>

            </div>

            <!-- Phone -->
            <div class="form-group mb-3">

                <div class="shimmer skeleton-radius skeleton-label mb-2"></div>

                <div class="input-group input-wrapper">

                    <span class="input-group-text shimmer skeleton-icon"></span>

                    <div class="form-control shimmer skeleton-input"></div>

                </div>

            </div>

            <!-- Gender -->
            <div class="form-group mb-3">

                <div class="shimmer skeleton-radius skeleton-label mb-2"></div>

                <div class="input-group input-wrapper">

                    <span class="input-group-text shimmer skeleton-icon"></span>

                    <div class="form-control shimmer skeleton-input"></div>

                </div>

            </div>

            <!-- DOB -->
            <div class="form-group mb-3">

                <div class="shimmer skeleton-radius skeleton-label mb-2"></div>

                <div class="input-group input-wrapper">

                    <span class="input-group-text shimmer skeleton-icon"></span>

                    <div class="form-control shimmer skeleton-input"></div>

                </div>

            </div>

            <!-- Photo -->
            <div class="form-group mb-4">

                <div class="shimmer skeleton-radius skeleton-label mb-2"></div>

                <div class="shimmer skeleton-radius skeleton-small-text mb-3"></div>

                <div class="photo-upload">

                    <div class="shimmer skeleton-radius skeleton-avatar"></div>

                    <div class="photo-actions">

                        <CButton class="shimmer skeleton-radius skeleton-photo-btn"></CButton>

                        <CButton class="shimmer skeleton-radius skeleton-photo-btn"></CButton>

                    </div>

                </div>

            </div>

            <!-- Bio -->
            <div class="form-group mb-3">

                <div class="shimmer skeleton-radius skeleton-label mb-2"></div>

                <div class="shimmer skeleton-radius skeleton-small-text mb-3"></div>

                <div class="shimmer skeleton-radius skeleton-textarea"></div>

                <div class="shimmer skeleton-radius skeleton-char-count mt-2"></div>

            </div>

            <!-- Save Button -->
            <div class="form-actions">

                <CButton class="shimmer skeleton-radius skeleton-save-btn"></CButton>

            </div>

        </CForm>

    </div>

</template>

<script setup>
    import '../Common/skeleton.css'
</script>

<style scoped>
    .settings-profile {
        border: none !important;
    }

    /* Skeleton Sizes */

    .skeleton-label {
        width: 120px;
        height: 14px;
    }

    .skeleton-small-text {
        width: 220px;
        height: 12px;
    }

    .skeleton-icon {
        width: 45px;
        border: 0;
    }

    .skeleton-input {
        height: 42px;
        border: 0;
    }

    .skeleton-avatar {
        width: 80px;
        height: 80px;
        border-radius: 50%;
    }

    .skeleton-photo-btn {
        width: 140px;
        height: 40px;
        border: 0;
    }

    .skeleton-textarea {
        width: 100%;
        height: 120px;
    }

    .skeleton-char-count {
        width: 140px;
        height: 12px;
        margin-left: auto;
    }

    .skeleton-save-btn {
        width: 180px;
        height: 46px;
        border: 0;
    }

    /* Existing Layout */

    .settings-profile .photo-upload {
        display: flex;
        align-items: center;
        gap: 20px;
    }

    .settings-profile .photo-actions {
        display: flex;
        gap: 10px;
    }

    .settings-profile .form-actions {
        padding-top: 20px;
        border-top: 1px solid #ddd;
        margin-top: 30px;
    }

    /* Responsive */

    @media (max-width: 768px) {

        .settings-profile .photo-upload {
            flex-direction: column;
            align-items: flex-start;
        }

        .settings-profile .photo-actions {
            flex-direction: column;
            width: 100%;
        }

        .skeleton-photo-btn {
            width: 100%;
        }

        .skeleton-save-btn {
            width: 100%;
        }
    }
</style>