<template>
    <div class="px-3 mb-4 mt-3 datatable-header-search">

        <div class="row align-items-center justify-between">

            <div class="col-md-9">

                <div class="d-flex search-columns-inputs gap-4 mt-0">

                    <CCol md="7">

                        <div class="shimmer skeleton-label mb-2"></div>

                        <CInputGroup class="mb-3">

                            <CInputGroupText class="shimmer skeleton-icon"></CInputGroupText>

                            <div class="form-control shimmer skeleton-input"></div>

                        </CInputGroup>

                    </CCol>

                    <CCol md="5">

                        <div class="shimmer skeleton-label mb-2"></div>

                        <CInputGroup class="mb-3">

                            <CInputGroupText class="shimmer skeleton-icon"></CInputGroupText>

                            <div class="form-control shimmer skeleton-input"></div>

                        </CInputGroup>

                    </CCol>

                </div>

            </div>

            <div class="text-end col-md-3 search-btn">
                <CButton class="px-4 shimmer skeleton-search-btn"></CButton>
            </div>

        </div>

    </div>
</template>

<style scoped>
    .datatable-header-search {
        background-color: #f1f4f9;
        padding-top: 20px;
        padding-bottom: 20px;
        border-radius: 10px;
        border: 1px solid #e9e7e7;
        box-shadow: 0 10px 12px 0 rgba(218, 218, 253, 0.65),
            0 2px 5px 0 rgba(206, 206, 238, 0.6);
    }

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

    .skeleton-label {
        width: 180px;
        height: 14px;
    }

    .skeleton-icon {
        width: 45px;
        border: 0;
    }

    .skeleton-input {
        height: 38px;
        border-radius: 0 6px 6px 0;
        border: 0;
    }

    .skeleton-search-btn {
        width: 180px;
        height: 45px;
        border: 0;
        margin-top: 30px;
    }
</style>