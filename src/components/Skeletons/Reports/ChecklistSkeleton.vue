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
        <div v-for="i in 3" :key="i" class="mb-4 border py-3 px-4 group">

            <!-- Group Title -->
            <div class="shimmer skeleton-group-title mb-3"></div>

            <!-- Items -->
            <div v-for="j in 5" :key="j" class="d-flex justify-content-between align-items-center py-1">
                <div class="shimmer skeleton-item-text"></div>
                <div class="shimmer skeleton-switch"></div>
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

    .skeleton-item-text {
        width: 60%;
        height: 14px;
    }

    .skeleton-switch {
        width: 38px;
        height: 20px;
        border-radius: 10px;
    }
</style>