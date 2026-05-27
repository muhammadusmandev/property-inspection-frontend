<template>
    <div>
        <CCardBody>
            <CRow class="mb-2 text-center statistics-row">
                <CCol class="statistics-card shimmer">
                    <CRow class="statistics-card-row">
                        <div class="statistics-card-icon">
                            
                        </div>
                        <div class="statistics-card-data">
                            <div class="text-dark fs-7 mb-1"></div>
                            <div class="fw-bold statistics-numbers"></div>
                        </div>
                    </CRow>
                </CCol>
                <CCol class="statistics-card shimmer">
                    <CRow class="statistics-card-row">
                        <div class="statistics-card-icon">
                            
                        </div>
                        <div class="statistics-card-data">
                            <div class="text-dark fs-7 mb-1"></div>
                            <div class="fw-bold statistics-numbers"></div>
                        </div>
                    </CRow>
                </CCol>
                <CCol class="statistics-card shimmer">
                    <CRow class="statistics-card-row">
                        <div class="statistics-card-icon">
                            
                        </div>
                        <div class="statistics-card-data">
                            <div class="text-dark fs-7 mb-1"></div>
                            <div class="fw-bold statistics-numbers"></div>
                        </div>
                    </CRow>
                </CCol>
                <CCol class="statistics-card shimmer">
                    <CRow class="statistics-card-row">
                        <div class="statistics-card-icon">
            
                        </div>
                        <div class="statistics-card-data">
                            <div class="text-dark fs-7 mb-1"></div>
                            <div class="fw-bold statistics-numbers"></div>
                        </div>
                    </CRow>
                </CCol>
            </CRow>
        </CCardBody>
    </div>
</template>

<style scoped>
    .dashboard-card {
        border: none !important;
    }

    .statistics-row {
        gap: 20px;
    }

    .statistics-card{
        min-height: 120px;
        border-radius: 10px;
    }

    @media (max-width: 480px) {
        .statistics-row {
            flex-direction: column !important;
        }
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