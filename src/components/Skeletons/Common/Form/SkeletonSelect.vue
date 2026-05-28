<template>
    <div>
        <div class="shimmer skeleton-label mb-2"></div>
        <div class="input-group">
            <span class="input-group-text shimmer skeleton-icon"></span>
            <div class="form-control shimmer skeleton-input"></div>
        </div>
    </div>
</template>

<script setup>
    import './../skeleton.css'
</script>

<style scoped>
    .skeleton-label {
        width: 140px;
        height: 14px;
    }

    .skeleton-icon {
        width: 45px;
        border: 0;
    }

    .skeleton-input {
        height: 42px;
        border: 0;
    }
</style>