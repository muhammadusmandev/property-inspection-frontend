<template>
    <div>
        <!-- Header -->
        <div class="d-flex justify-content-between align-items-center mb-4 mt-4 p-4 header-box">
            <div>
                <div class="shimmer skeleton-title mb-2"></div>
                <div class="shimmer skeleton-subtitle"></div>
            </div>
        </div>

        <!-- Signature Overview -->
        <div class="section-card mb-4">
            <div class="shimmer skeleton-heading mb-4"></div>

            <div class="row g-3">
                <div class="col-md-3 col-6" v-for="item in 4" :key="item">
                    <div class="stat-card">
                        <div class="shimmer skeleton-stat-icon mb-3"></div>
                        <div class="shimmer skeleton-stat-number mb-2"></div>
                        <div class="shimmer skeleton-stat-label"></div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Contact Signatures -->
        <div class="section-card mb-4">
            <div class="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <div class="shimmer skeleton-heading mb-2"></div>
                    <div class="shimmer skeleton-subtitle"></div>
                </div>
                <div class="shimmer skeleton-badge"></div>
            </div>

            <!-- Table -->
            <div class="table-responsive">
                <table class="table">
                    <thead>
                        <tr>
                            <th v-for="item in 5" :key="item">
                                <div class="shimmer skeleton-table-heading"></div>
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr v-for="item in 3" :key="item">
                            <td>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="shimmer skeleton-avatar"></div>
                                    <div>
                                        <div class="shimmer skeleton-name mb-2"></div>
                                        <div class="shimmer skeleton-email"></div>
                                    </div>
                                </div>
                            </td>
                            <td>
                                <div class="shimmer skeleton-cell"></div>
                            </td>
                            <td>
                                <div class="shimmer skeleton-status"></div>
                            </td>
                            <td>
                                <div class="shimmer skeleton-cell"></div>
                            </td>
                            <td>
                                <div class="shimmer skeleton-cell"></div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Final Signed Report -->
        <div class="section-card mb-4">
            <div class="shimmer skeleton-heading mb-2"></div>
            <div class="shimmer skeleton-subtitle mb-4"></div>

            <div class="document-card">
                <div class="d-flex align-items-center gap-3 mb-4">
                    <div class="shimmer skeleton-document-icon"></div>
                    <div class="flex-grow-1">
                        <div class="shimmer skeleton-name mb-2"></div>
                        <div class="shimmer skeleton-email"></div>
                    </div>
                    <div class="shimmer skeleton-badge"></div>
                </div>

                <div class="shimmer skeleton-label mb-2"></div>

                <div class="d-flex gap-2 input-group-skeleton">
                    <div class="shimmer skeleton-input"></div>
                    <div class="shimmer skeleton-copy-btn"></div>
                </div>

                <div class="d-flex justify-content-end mt-4">
                    <div class="shimmer skeleton-download-btn"></div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import '../Common/skeleton.css'
</script>

<style scoped>
    .header-box,
    .section-card {
        border: 1px solid #e7e7e7;
        border-radius: 7px;
        padding: 24px;
        background: #fff;
    }

    .skeleton-title {
        width: 280px;
        height: 26px;
    }

    .skeleton-subtitle {
        width: 300px;
        height: 14px;
    }

    .skeleton-heading {
        width: 190px;
        height: 21px;
    }

    .stat-card {
        background: #fafbfc;
        border: 1px solid #eee;
        border-radius: 7px;
        padding: 18px;
        height: 115px;
    }

    .skeleton-stat-icon {
        width: 38px;
        height: 38px;
        border-radius: 7px;
    }

    .skeleton-stat-number {
        width: 45px;
        height: 25px;
    }

    .skeleton-stat-label {
        width: 90px;
        height: 13px;
    }

    .skeleton-badge {
        width: 105px;
        height: 28px;
        border-radius: 20px;
    }

    .skeleton-table-heading {
        width: 85px;
        height: 13px;
    }

    .skeleton-avatar {
        width: 38px;
        height: 38px;
        min-width: 38px;
        border-radius: 50%;
    }

    .skeleton-name {
        width: 110px;
        height: 14px;
    }

    .skeleton-email {
        width: 145px;
        height: 11px;
    }

    .skeleton-cell {
        width: 85px;
        height: 14px;
    }

    .skeleton-status {
        width: 75px;
        height: 25px;
        border-radius: 20px;
    }

    .document-card {
        border: 1px solid #e7e7e7;
        border-radius: 7px;
        padding: 20px;
    }

    .skeleton-document-icon {
        width: 45px;
        height: 45px;
        border-radius: 7px;
    }

    .skeleton-label {
        width: 180px;
        height: 14px;
    }

    .skeleton-input {
        flex: 1;
        height: 42px;
        border-radius: 6px;
    }

    .skeleton-copy-btn {
        width: 110px;
        height: 42px;
        border-radius: 6px;
    }

    .skeleton-download-btn {
        width: 190px;
        height: 42px;
        border-radius: 6px;
    }

    @media (max-width: 768px) {

        .header-box,
        .section-card {
            padding: 16px;
        }

        .skeleton-subtitle {
            max-width: 100%;
        }

        .skeleton-copy-btn {
            width: 90px;
        }

        .skeleton-download-btn {
            width: 100%;
        }

        .document-card {
            padding: 15px;
        }
    }
</style>