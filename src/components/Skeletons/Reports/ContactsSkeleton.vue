<template>
    <div>

        <!-- Header -->
        <div class="d-flex justify-content-between align-items-center mb-4 mt-4 p-4 header">
            <div>
                <div class="shimmer skeleton-title mb-2"></div>
                <div class="shimmer skeleton-subtitle"></div>
            </div>
        </div>

        <!-- Table -->
        <div class="mt-5 py-4 px-4 border">

            <CTable responsive>
                <CTableHead>
                    <CTableRow>
                        <CTableHeaderCell v-for="i in 6" :key="i">
                            <div class="shimmer skeleton-th"></div>
                        </CTableHeaderCell>
                    </CTableRow>
                </CTableHead>

                <CTableBody>

                    <CTableRow v-for="r in 5" :key="r">

                        <!-- Inputs / Text -->
                        <CTableDataCell v-for="c in 6" :key="c">

                            <template v-if="c === 5">
                                <div class="shimmer skeleton-checkbox mx-auto"></div>
                            </template>

                            <template v-else-if="c === 6">
                                <div class="d-flex gap-2 justify-content-center">
                                    <div v-for="i in 3" :key="i" class="shimmer skeleton-action"></div>
                                </div>
                            </template>

                            <template v-else>
                                <div class="shimmer skeleton-text"></div>
                            </template>

                        </CTableDataCell>

                    </CTableRow>

                    <!-- Add Button Row -->
                    <CTableRow>
                        <CTableDataCell colspan="6">
                            <div class="shimmer skeleton-add-btn mx-auto"></div>
                        </CTableDataCell>
                    </CTableRow>

                </CTableBody>
            </CTable>

        </div>

    </div>
</template>

<script setup>
    import '../Common/skeleton.css'
</script>

<style scoped>
    .header {
        border: 1px solid #e0e0e0;
    }

    .skeleton-title {
        width: 200px;
        height: 22px;
    }

    .skeleton-subtitle {
        width: 320px;
        height: 14px;
    }

    .skeleton-th {
        width: 100%;
        height: 14px;
    }

    .skeleton-text {
        width: 80%;
        height: 14px;
    }

    .skeleton-checkbox {
        width: 18px;
        height: 18px;
        border-radius: 4px;
    }

    .skeleton-action {
        width: 26px;
        height: 22px;
        border-radius: 4px;
    }

    .skeleton-add-btn {
        width: 180px;
        height: 34px;
        border-radius: 6px;
    }
</style>