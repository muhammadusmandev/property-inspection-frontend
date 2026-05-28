<template>
    <div class="mb-4">
        <div class="shimmer skeleton-heading"></div>
        <div class="shimmer skeleton-description"></div>
    </div>
</template>

<script setup>
    import './../skeleton.css'
</script>

<style scoped>
    .skeleton-heading {
        width: 260px;
        height: 40px;
        margin-bottom: 12px;
    }

    .skeleton-description {
        width: 420px;
        height: 16px;
    }
</style>