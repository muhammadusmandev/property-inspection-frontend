<template>
    <div>
        <!-- Header -->
        <div class="d-flex justify-content-between align-items-center mb-4 mt-4 p-4 header-box">
            <div>
                <div class="shimmer skeleton-title mb-2"></div>
                <div class="shimmer skeleton-subtitle"></div>
            </div>
        </div>

        <!-- Content Box -->
        <div class="mt-5 py-5 px-4 border content-box">
            <!-- Alert -->
            <div class="shimmer skeleton-alert mb-4"></div>

            <!-- Label -->
            <div class="shimmer skeleton-label mb-2"></div>

            <!-- Input group -->
            <div class="d-flex align-items-center gap-2 input-group-skeleton mb-5">
                <div class="shimmer skeleton-icon"></div>
                <div class="shimmer skeleton-input"></div>
                <div class="shimmer skeleton-copy-btn"></div>
            </div>

            <!-- Button -->
            <div class="button-group mt-5">
                <div class="shimmer skeleton-download-btn"></div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import '../Common/skeleton.css'
</script>

<style scoped>
    .header-box {
        border: 1px solid #e0e0e0;
    }

    .content-box {
        border: 1px solid #e7e7e7;
    }

    /* Header */
    .skeleton-title {
        width: 220px;
        height: 26px;
    }

    .skeleton-subtitle {
        width: 420px;
        height: 14px;
    }

    /* Alert */
    .skeleton-alert {
        width: 520px;
        height: 28px;
        border-radius: 6px;
    }

    /* Label */
    .skeleton-label {
        width: 160px;
        height: 14px;
    }

    /* Input group */
    .skeleton-icon {
        width: 42px;
        height: 42px;
        border-radius: 6px;
    }

    .skeleton-input {
        flex: 1;
        height: 42px;
        border-radius: 6px;
    }

    .skeleton-copy-btn {
        width: 110px;
        height: 42px;
        border-radius: 6px;
    }

    /* Button */
    .skeleton-download-btn {
        width: 200px;
        height: 42px;
        border-radius: 6px;
    }

    /* Responsive */
    @media (max-width: 768px) {

        .skeleton-subtitle {
            width: 100%;
        }

        .skeleton-alert {
            width: 100%;
        }

        .input-group-skeleton {
            flex-direction: column;
            align-items: stretch;
        }

        .skeleton-copy-btn,
        .skeleton-input,
        .skeleton-icon {
            width: 100%;
        }

        .skeleton-download-btn {
            width: 100%;
        }
    }
</style>