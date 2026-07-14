<template>
    <CRow class="mx-0 dashboard-create-btns-container dashboard-create-btns-card">
        <div class="dashboard-create-btns-icon mb-3 shimmer py-3">
            
        </div>
        <div class="dashboard-create-btns-data">
            <h3 class="shimmer py-3"></h3>
            <div class="text-body-secondary fs-6 mb-1 py-2 shimmer"></div>
            <CButton color="info" class="text-white mt-3 px-5 py-3 fs-8 border-0 shimmer">
                
            </CButton>
            <CButton color="dark" class="text-white mt-3 px-5 py-3 fs-8 ms-2 border-0 shimmer">
                
            </CButton>
            <CButton color="dark" class="text-white mt-3 px-5 py-3 fs-8 ms-2 border-0 shimmer">
            
            </CButton>
        </div>
    </CRow>
</template>

<style>
    .dashboard-create-btns-container{
        min-height: 275px;
    }

    .shimmer {
        background: linear-gradient(90deg,
                #eeeeee 25%,
                #f5f5f5 50%,
                #eeeeee 75%);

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