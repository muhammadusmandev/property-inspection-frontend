<template>
    <CCardHeader class="mb-3">
        <CRow>
            <CCol :sm="12">
                <h2 class="card-title mb-1 py-3 shimmer"></h2>
                <div class="text-body-secondary fs-7 py-2 shimmer"></div>
            </CCol>
        </CRow>
    </CCardHeader>
</template>

<style>
    .dashboard-card .card-header{
        min-height: 100px;
        background: #fbfbfb;
    }

    .shimmer {
        background: linear-gradient(
            90deg,
            #eeeeee 25%,
            #f5f5f5 50%,
            #eeeeee 75%
        );

        background-size: 200% 100%;
        animation: shimmer 1.5s infinite linear;
    }

    @keyframes shimmer {
        0% {
            background-position: 200% 0;
        }

        100% {
            background-position: -200% 0;
        }
    }
</style>