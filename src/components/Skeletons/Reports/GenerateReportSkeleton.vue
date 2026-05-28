<template>
    <div>

        <!-- Header -->
        <div class="d-flex justify-content-between align-items-center mb-4 mt-4 p-4 header">
            <div>
                <div class="shimmer skeleton-title mb-2"></div>
                <div class="shimmer skeleton-subtitle"></div>
            </div>
            <div class="shimmer skeleton-btn"></div>
        </div>

        <!-- Content Box -->
        <div class="mt-5 py-5 border text-center">

            <!-- Note -->
            <div class="shimmer skeleton-text long mx-auto mb-3"></div>
            <div class="shimmer skeleton-text medium mx-auto mb-4"></div>

            <!-- Input -->
            <div class="shimmer skeleton-input mx-auto mb-4"></div>

            <!-- Progress -->
            <div class="progress-skeleton mx-auto mb-4">
                <div class="shimmer skeleton-progress"></div>
                <div class="shimmer skeleton-text small mt-2 mx-auto"></div>
            </div>

            <!-- Buttons -->
            <div class="d-flex flex-column gap-2 align-items-center">
                <div class="shimmer skeleton-btn"></div>
                <div class="shimmer skeleton-btn secondary"></div>
            </div>

        </div>

    </div>
</template>

<script setup>
    import '../Common/skeleton.css'
</script>

<style scoped>
    .header {
        border: 1px solid #e0e0e0;
    }

    .skeleton-title {
        width: 240px;
        height: 24px;
    }

    .skeleton-subtitle {
        width: 360px;
        height: 14px;
    }

    .skeleton-btn {
        width: 220px;
        height: 38px;
        border-radius: 6px;
    }

    .skeleton-btn.secondary {
        width: 200px;
        height: 34px;
    }

    .skeleton-text {
        height: 12px;
        background: #eee;
        border-radius: 6px;
    }

    .skeleton-text.long {
        width: 70%;
    }

    .skeleton-text.medium {
        width: 55%;
    }

    .skeleton-text.small {
        width: 40%;
    }

    .skeleton-input {
        width: 60%;
        height: 40px;
        border-radius: 6px;
    }

    .progress-skeleton {
        width: 50%;
    }

    .skeleton-progress {
        width: 100%;
        height: 25px;
        border-radius: 4px;
    }
</style>