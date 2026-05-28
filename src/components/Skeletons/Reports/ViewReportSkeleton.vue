<template>
    <div class="view-report-container">
        <div class="wizard-container">
            <!-- Header -->
            <div>
                <!-- Report Title -->
                <div class="shimmer skeleton-radius skeleton-heading mx-auto"></div>

                <!-- Report Meta -->
                <div class="d-flex report-data mt-4">
                    <div class="shimmer skeleton-radius skeleton-meta"></div>
                </div>

                <div class="d-flex report-data mt-4">
                    <div class="shimmer skeleton-radius skeleton-meta"></div>
                    <div class="shimmer skeleton-radius skeleton-meta"></div>
                </div>

                <!-- Steps -->
                <div class="wizard-header mt-4">
                    <div v-for="i in 5" :key="i" class="step-wrapper">
                        <div class="shimmer skeleton-radius skeleton-step-btn"></div>
                        <div class="shimmer skeleton-radius skeleton-step-label mt-3"></div>
                    </div>
                </div>

                <!-- Content -->
                <div class="wizard-content">
                    <!-- Large Card -->
                    <div class="content-card mt-4">
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import '../Common/skeleton.css'
</script>

<style scoped>
    .page-heading {
        text-align: center;
    }

    .report-data {
        justify-content: center;
        gap: 55px;
    }

    /* Wizard Header */
    .wizard-header {
        background: #f7f7f7;
        padding: 20px 70px;
        border-radius: 6px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
        margin-left: auto;
        margin-right: auto;
        width: fit-content;
        display: flex;
        gap: 25px;
    }

    .wizard-header .step-wrapper {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    /* Content */
    .wizard-content {
        min-height: 300px;
    }

    /* Skeleton Sizes */
    .skeleton-heading {
        width: 340px;
        height: 42px;
    }

    .skeleton-meta {
        width: 260px;
        height: 18px;
    }

    .skeleton-step-btn {
        width: 44px;
        height: 44px;
        border-radius: 50%;
    }

    .skeleton-step-label {
        width: 80px;
        height: 12px;
    }

    .skeleton-section-heading {
        width: 220px;
        height: 24px;
    }

    .skeleton-small-btn {
        width: 120px;
        height: 38px;
    }

    .skeleton-row-title {
        width: 200px;
        height: 18px;
        margin-bottom: 12px;
    }

    .skeleton-row-text {
        width: 100%;
        height: 14px;
        margin-bottom: 10px;
    }

    .skeleton-row-text.short {
        width: 70%;
    }

    .skeleton-btn {
        width: 160px;
        height: 46px;
    }

    /* Buttons */
    .button-group {
        display: flex;
        gap: 12px;
        margin-top: 30px;
        justify-content: space-between;
    }

    /* Responsive */
    @media (max-width: 768px) {
        .wizard-header {
            overflow-x: auto;
            width: 100%;
            padding: 20px;
            justify-content: flex-start;
        }

        .report-data {
            flex-direction: column;
            gap: 15px;
            align-items: center;
        }

        .button-group {
            flex-direction: column;
        }

        .skeleton-btn {
            width: 100%;
        }

        .skeleton-heading {
            width: 100%;
        }

        .skeleton-meta {
            width: 100%;
        }
    }
</style>