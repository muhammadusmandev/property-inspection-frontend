<template>
    <div>
        <CCardBody class="pt-0">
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

            <div class="report-overview-skeleton mt-4">
                <!-- Header Skeleton -->
                <div class="d-flex justify-content-between align-items-center flex-wrap mb-4">
                    <div>
                        <div class="skeleton-title shimmer mb-2"></div>
                        <div class="skeleton-subtitle shimmer"></div>
                    </div>

                    <div class="skeleton-badge shimmer mt-2"></div>
                </div>

                <!-- Table Skeleton -->
                <div class="table-responsive">
                    <table class="table table-bordered report-status-table mb-0">
                        <thead>
                            <tr>
                                <th v-for="column in 6" :key="column">
                                    <div class="skeleton-header shimmer"></div>
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr v-for="row in 4" :key="row">
                                <td v-for="column in 6" :key="column">
                                    <div class="skeleton-cell shimmer" :class="{ 'skeleton-type': column === 1 }"></div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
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

    .statistics-card {
        min-height: 120px;
        border-radius: 10px;
    }

    @media (max-width: 480px) {
        .statistics-row {
            flex-direction: column !important;
        }
    }

    .report-overview-skeleton {
        background: #fff;
        border: 1px solid #e9ecef;
        border-radius: 10px;
        padding: 22px;
        border: 1px solid #ebebeb;
        box-shadow: 0 2px 6px 0 rgb(241 241 241 / 65%), 0 2px 6px 0 rgb(214 214 242 / 54%);
    }

    .report-status-table {
        min-width: 750px;
        border-color: #e9ecef;
    }

    .report-status-table th,
    .report-status-table td {
        padding: 13px 12px;
        vertical-align: middle;
    }

    .skeleton-title {
        height: 22px;
        width: 210px;
        border-radius: 5px;
    }

    .skeleton-subtitle {
        height: 13px;
        width: 280px;
        border-radius: 4px;
    }

    .skeleton-badge {
        height: 28px;
        width: 115px;
        border-radius: 6px;
    }

    .skeleton-header {
        height: 13px;
        width: 75%;
        margin: auto;
        border-radius: 4px;
    }

    .skeleton-cell {
        height: 27px;
        width: 30px;
        margin: auto;
        border-radius: 5px;
    }

    .skeleton-type {
        width: 85%;
        margin-left: 0;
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