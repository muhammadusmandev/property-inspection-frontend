<template>
    <div>
        <div class="shimmer skeleton-label mb-2"></div>
        <div class="input-group">
            <span class="input-group-text shimmer skeleton-icon textarea-icon"></span>
            <div class="form-control shimmer skeleton-textarea"></div>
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

    .textarea-icon {
        width: 45px;
        height: 120px;
        border: 0;
    }

    .skeleton-textarea {
        height: 120px;
        border: 0;
    }
</style>