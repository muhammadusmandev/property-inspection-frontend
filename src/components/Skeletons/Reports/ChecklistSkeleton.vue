<template>
    <div>

        <!-- Header -->
        <div class="d-flex justify-content-between align-items-center mb-4 mt-4 p-4 header">
            <div>
                <div class="shimmer skeleton-title mb-2"></div>
                <div class="shimmer skeleton-subtitle"></div>
            </div>
        </div>

        <!-- Checklist Groups -->
        <div class="row">

            <div v-for="i in 6" :key="i" class="col-12 col-md-6 mb-4">
                <div class="border py-3 px-4 group h-100">

                    <!-- Group Title -->
                    <div class="shimmer skeleton-group-title mb-3"></div>

                    <!-- Items -->
                    <div v-for="j in 5" :key="j"
                        class="d-flex justify-content-between align-items-center py-2 checklist-item">
                        <div class="shimmer skeleton-item-text"></div>
                        <div class="shimmer skeleton-switch"></div>
                    </div>

                </div>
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

    .group {
        background: #fbfbfb;
    }

    .skeleton-title {
        width: 220px;
        height: 22px;
    }

    .skeleton-subtitle {
        width: 340px;
        height: 14px;
    }

    .skeleton-group-title {
        width: 160px;
        height: 18px;
    }

    .checklist-item {
        border-bottom: 1px solid #f0f0f0;
        gap: 12px;
    }

    .skeleton-item-text {
        width: 60%;
        height: 14px;
    }

    .skeleton-switch {
        width: 38px;
        height: 20px;
        border-radius: 10px;
        background-color: #e0e0e0;
        flex-shrink: 0;
    }

    /* Mobile adjustments */
    @media (max-width: 767.98px) {
        .skeleton-subtitle {
            width: 220px;
            max-width: 100%;
        }

        .skeleton-item-text {
            width: 65%;
        }
    }
</style>