<template>
    <div class="datatable-container">

        <!-- Header Top -->
        <div class="datatable-header-top row align-items-center justify-between">
            <div class="page-heading col-md-6">
                <h2 class="shimmer skeleton-title"></h2>
                <p class="shimmer skeleton-text"></p>
            </div>

            <div class="text-end pb-4 col-md-6 btns-row">
                <CButton class="px-4 fs-8 shimmer skeleton-btn"></CButton>
                <CButton class="ms-2 px-4 fs-8 shimmer skeleton-btn"></CButton>
            </div>
        </div>

        <!-- Search Area -->
        <div class="px-3 mb-4 mt-3 datatable-header-search">
            <div class="row align-items-center justify-between">
                <div class="col-md-9">
                    <div class="d-flex search-columns-inputs gap-4 mt-0">

                        <CCol md="7">
                            <div class="shimmer skeleton-label mb-2"></div>

                            <CInputGroup class="mb-3">
                                <CInputGroupText class="shimmer skeleton-input-icon"></CInputGroupText>

                                <div class="form-control shimmer skeleton-input"></div>
                            </CInputGroup>
                        </CCol>

                        <CCol md="5">
                            <div class="shimmer skeleton-label mb-2"></div>

                            <CInputGroup class="mb-3">
                                <CInputGroupText class="shimmer skeleton-input-icon"></CInputGroupText>

                                <div class="form-control shimmer skeleton-input"></div>
                            </CInputGroup>
                        </CCol>

                    </div>
                </div>

                <div class="text-end col-md-3 search-btn">
                    <CButton class="px-4 fs-8 shimmer skeleton-search-btn"></CButton>
                </div>
            </div>
        </div>

        <!-- Table -->
        <div class="datatable-table-wrapper">

            <!-- Table Header -->
            <div class="table-header row mx-0">
                <div class="col shimmer table-header-item"></div>
                <div class="col shimmer table-header-item"></div>
                <div class="col shimmer table-header-item"></div>
                <div class="col shimmer table-header-item"></div>
                <div class="col shimmer table-header-item"></div>
            </div>

            <!-- Table Rows -->
            <div class="table-row row mx-0 align-items-center" v-for="i in 6" :key="i">
                <div class="col">
                    <div class="shimmer table-cell-sm"></div>
                </div>

                <div class="col">
                    <div class="shimmer table-cell"></div>
                </div>

                <div class="col">
                    <div class="shimmer table-cell"></div>
                </div>

                <div class="col">
                    <div class="shimmer badge-skeleton"></div>
                </div>

                <div class="col d-flex gap-2">
                    <div class="shimmer action-skeleton"></div>
                    <div class="shimmer action-skeleton"></div>
                </div>
            </div>

            <!-- Pagination -->
            <div class="row align-items-center justify-content-between mt-4 px-2">
                <div class="col-md-2">
                    <div class="shimmer pagination-btn"></div>
                </div>

                <div class="col-md-4 text-center">
                    <div class="shimmer pagination-text"></div>
                </div>

                <div class="col-md-2 text-end">
                    <div class="shimmer pagination-btn ms-auto"></div>
                </div>
            </div>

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

    .page-heading h2 {
        color: #4b4949;
        font-weight: 700;
        font-size: 2.3rem;
    }

    .page-heading p {
        color: #9b9b9b;
        font-size: 1.08rem;
    }

    .datatable-header-search {
        background-color: #f1f4f9;
        padding-top: 20px;
        padding-bottom: 20px;
        border-radius: 10px;
        border: 1px solid #e9e7e7;
        box-shadow: 0 10px 12px 0 rgba(218, 218, 253, 0.65),
            0 2px 5px 0 rgba(206, 206, 238, 0.6);
    }

    .skeleton-title {
        width: 220px;
        height: 38px;
        margin-bottom: 10px;
    }

    .skeleton-text {
        width: 360px;
        height: 16px;
    }

    .skeleton-btn {
        height: 46px;
        width: 180px;
        border: 0;
    }

    .skeleton-label {
        width: 180px;
        height: 14px;
    }

    .skeleton-input-icon {
        width: 45px;
        border: 0;
    }

    .skeleton-input {
        height: 38px;
        border-radius: 0 6px 6px 0;
        border: 0;
    }

    .skeleton-search-btn {
        height: 46px;
        width: 180px;
        border: 0;
        margin-top: 30px;
    }

    .datatable-table-wrapper {
        margin-top: 25px;
        background: #fff;
        border-radius: 10px;
        padding: 20px;
        border: 1px solid #ececec;
    }

    .table-header {
        margin-bottom: 20px;
    }

    .table-header-item {
        height: 18px;
        margin-right: 10px;
    }

    .table-row {
        padding: 18px 0;
        border-bottom: 1px solid #f1f1f1;
    }

    .table-cell {
        width: 100%;
        height: 16px;
    }

    .table-cell-sm {
        width: 40px;
        height: 16px;
    }

    .badge-skeleton {
        width: 110px;
        height: 28px;
        border-radius: 30px;
    }

    .action-skeleton {
        width: 28px;
        height: 28px;
        border-radius: 4px;
    }

    .pagination-btn {
        width: 100px;
        height: 38px;
    }

    .pagination-text {
        width: 220px;
        height: 18px;
        margin: auto;
    }
</style>