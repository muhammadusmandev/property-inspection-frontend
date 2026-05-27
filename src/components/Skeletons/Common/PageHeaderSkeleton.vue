<template>
    <div class="datatable-header-top row align-items-center justify-between">

        <div class="page-heading col-md-6">
            <h2 class="shimmer skeleton-title"></h2>
            <p class="shimmer skeleton-text"></p>
        </div>

        <div class="text-end pb-4 col-md-6 btns-row">
            <CButton class="px-4 shimmer skeleton-btn"></CButton>
            <CButton class="ms-2 px-4 shimmer skeleton-btn"></CButton>
        </div>

    </div>
</template>

<style scoped>
    .shimmer {
        background: linear-gradient(90deg,
                #eeeeee 25%,
                #f5f5f5 50%,
                #eeeeee 75%);

        background-size: 200% 100%;
        animation: shimmer 1.5s infinite linear;
        border-radius: 6px;
    }

    @keyframes shimmer {
        0% {
            background-position: 200% 0;
        }

        100% {
            background-position: -200% 0;
        }
    }

    .skeleton-title {
        width: 220px;
        height: 38px;
        margin-bottom: 10px;
    }

    .skeleton-text {
        width: 350px;
        height: 16px;
    }

    .skeleton-btn {
        width: 180px;
        height: 45px;
        border: 0;
    }
</style>