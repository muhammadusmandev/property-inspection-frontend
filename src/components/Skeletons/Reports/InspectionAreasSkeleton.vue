<template>
    <CRow>
        <!-- Header -->
        <div class="d-flex justify-content-between align-items-center mb-4 mt-4 p-4 inspection-header">
            <div>
                <div class="shimmer skeleton-radius skeleton-heading mb-3"></div>
                <div class="shimmer skeleton-radius skeleton-subheading"></div>
            </div>
            <div class="my-3 text-end">
                <div class="shimmer skeleton-radius skeleton-top-btn"></div>
            </div>
        </div>

        <!-- Accordions -->
        <CAccordion class="px-0">
            <CAccordionItem v-for="i in 3" :key="i" class="mb-3 accordion-item">
                <!-- Area Header -->
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="shimmer skeleton-radius skeleton-area-title"></div>
                    <div class="d-flex gap-2 align-items-center">
                        <div class="shimmer skeleton-radius skeleton-small-btn"></div>
                        <div class="shimmer skeleton-radius skeleton-dots"></div>
                    </div>
                </div>

                <!-- Area Table -->
                <CTable hover responsive class="mb-3">
                    <CTableHead>
                        <CTableRow>
                            <CTableHeaderCell>
                                <div class="shimmer skeleton-radius skeleton-th"></div>
                            </CTableHeaderCell>

                            <CTableHeaderCell>
                                <div class="shimmer skeleton-radius skeleton-th"></div>
                            </CTableHeaderCell>

                            <CTableHeaderCell>
                                <div class="shimmer skeleton-radius skeleton-th"></div>
                            </CTableHeaderCell>

                            <CTableHeaderCell>
                                <div class="shimmer skeleton-radius skeleton-th"></div>
                            </CTableHeaderCell>
                        </CTableRow>
                    </CTableHead>

                    <CTableBody>
                        <CTableRow>
                            <!-- Condition -->
                            <CTableDataCell>
                                <div class="shimmer skeleton-radius skeleton-badge mb-2"></div>
                                <div class="shimmer skeleton-radius skeleton-badge"></div>
                            </CTableDataCell>

                            <!-- Description -->
                            <CTableDataCell>
                                <div class="shimmer skeleton-radius skeleton-text mb-2"></div>
                                <div class="shimmer skeleton-radius skeleton-text short"></div>
                            </CTableDataCell>

                            <!-- Images -->
                            <CTableDataCell>
                                <div class="d-flex gap-2">
                                    <div v-for="img in 3" :key="img" class="shimmer skeleton-radius skeleton-img"></div>
                                </div>
                            </CTableDataCell>

                            <!-- Items -->
                            <CTableDataCell>
                                <div class="shimmer skeleton-radius skeleton-text mb-2"></div>
                                <div class="shimmer skeleton-radius skeleton-text short"></div>
                            </CTableDataCell>
                        </CTableRow>
                    </CTableBody>
                </CTable>

                <!-- Defects Heading -->
                <div class="d-flex justify-content-center mb-3">
                    <div class="shimmer skeleton-radius skeleton-defect-heading"></div>
                </div>

                <!-- Defects Table -->
                <CTable hover responsive>
                    <CTableHead>
                        <CTableRow>
                            <CTableHeaderCell v-for="th in 7" :key="th">
                                <div class="shimmer skeleton-radius skeleton-th"></div>
                            </CTableHeaderCell>
                        </CTableRow>
                    </CTableHead>

                    <CTableBody>
                        <CTableRow v-for="row in 2" :key="row">
                            <CTableDataCell v-for="col in 7" :key="col">
                                <template v-if="col === 6">
                                    <div class="d-flex gap-2">
                                        <div v-for="img in 2" :key="img" class="shimmer skeleton-radius skeleton-img">
                                        </div>
                                    </div>
                                </template>

                                <template v-else-if="col === 7">
                                    <div class="d-flex flex-column gap-2">
                                        <div class="shimmer skeleton-radius skeleton-action"></div>
                                        <div class="shimmer skeleton-radius skeleton-action danger"></div>
                                    </div>
                                </template>
                                <template v-else>
                                    <div class="shimmer skeleton-radius skeleton-text"></div>
                                </template>
                            </CTableDataCell>
                        </CTableRow>
                    </CTableBody>
                </CTable>

                <!-- Bottom Button -->
                <div class="d-block text-center mt-4">
                    <div class="shimmer skeleton-radius skeleton-bottom-btn mx-auto"></div>
                </div>
            </CAccordionItem>
        </CAccordion>
    </CRow>
</template>

<script setup>
    import '../Common/skeleton.css'
</script>

<style scoped>
    .accordion {
        border: none !important;
    }

    .accordion-item {
        border: 1px solid #e7e7e7 !important;
        padding: 12px 20px;
        background: #fbfbfb;
    }

    .inspection-header {
        border: 1px solid #e0e0e0;
    }

    /* Sizes */
    .skeleton-heading {
        width: 260px;
        height: 28px;
    }

    .skeleton-subheading {
        width: 380px;
        height: 14px;
    }

    .skeleton-top-btn {
        width: 180px;
        height: 40px;
    }

    .skeleton-area-title {
        width: 180px;
        height: 22px;
    }

    .skeleton-small-btn {
        width: 140px;
        height: 34px;
    }

    .skeleton-dots {
        width: 38px;
        height: 38px;
        border-radius: 50%;
    }

    .skeleton-th {
        width: 100%;
        height: 14px;
    }

    .skeleton-badge {
        width: 130px;
        height: 30px;
        border-radius: 25px;
    }

    .skeleton-text {
        width: 100%;
        height: 14px;
    }

    .skeleton-text.short {
        width: 70%;
    }

    .skeleton-img {
        width: 50px;
        height: 59px;
        border-radius: 10px;
    }

    .skeleton-defect-heading {
        width: 140px;
        height: 20px;
    }

    .skeleton-action {
        width: 28px;
        height: 24px;
    }

    .skeleton-action.danger {
        width: 28px;
        height: 24px;
    }

    .skeleton-bottom-btn {
        width: 160px;
        height: 38px;
    }

    /* Responsive */

    @media (max-width: 768px) {

        .inspection-header {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 20px;
        }

        .skeleton-heading,
        .skeleton-subheading {
            width: 100%;
        }

        .skeleton-top-btn {
            width: 100%;
        }
    }
</style>