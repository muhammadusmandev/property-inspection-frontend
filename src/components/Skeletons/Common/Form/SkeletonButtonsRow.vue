<template>
    <div class="form-buttons-row mt-3">
        <CButton class="shimmer skeleton-btn"></CButton>
        <CButton class="shimmer skeleton-btn ms-2"></CButton>
    </div>
</template>

<script setup>
    import './../skeleton.css'
</script>

<style scoped>
    .skeleton-btn {
        width: 180px;
        height: 46px;
        border: 0;
    }

    @media (max-width: 480px) {

        .form-buttons-row {
            display: flex;
            flex-direction: column;
        }

        .form-buttons-row .skeleton-btn:last-child {
            margin-left: 0 !important;
            margin-top: 10px;
        }
    }
</style>