<template>
    <div class="update-client-form-container">

        <FormSkeletonHeader />

        <CRow>
            <CForm class="row g-3 mt-0">

                <div class="row g-3 mt-0">

                    <!-- Personal Details -->
                    <CCol md="6">
                        <SkeletonInput />
                    </CCol>

                    <CCol md="6">
                        <SkeletonInput />
                    </CCol>

                    <CCol md="6">
                        <SkeletonInput />
                    </CCol>

                    <CCol md="6">
                        <SkeletonInput />
                    </CCol>

                    <CCol md="6">
                        <SkeletonSelect />
                    </CCol>

                    <!-- Company Details Heading -->
                    <CCol xs="12">
                        <div class="section-heading-skeleton"></div>
                    </CCol>

                    <!-- Company Name -->
                    <CCol md="6">
                        <SkeletonInput />
                    </CCol>

                    <!-- Website -->
                    <CCol md="6">
                        <SkeletonInput />
                    </CCol>

                    <!-- Incorporation Number -->
                    <CCol md="6">
                        <SkeletonInput />
                    </CCol>

                    <!-- Company Logo -->
                    <CCol md="6">
                        <div class="logo-skeleton-wrapper">
                            <div class="skeleton-label"></div>

                            <div class="d-flex align-items-center gap-3 flex-wrap">
                                <div class="logo-preview-skeleton"></div>
                                <div class="logo-input-skeleton"></div>
                            </div>
                        </div>
                    </CCol>

                    <!-- Company Address Heading -->
                    <CCol xs="12">
                        <div class="section-heading-skeleton"></div>
                    </CCol>

                    <!-- Find Address -->
                    <CCol xs="12">
                        <div class="address-skeleton-wrapper">
                            <div class="skeleton-label address-label-skeleton"></div>
                            <div class="address-input-skeleton"></div>
                        </div>
                    </CCol>

                </div>

                <!-- Action Buttons -->
                <SkeletonButtonsRow />

            </CForm>
        </CRow>

    </div>
</template>

<script setup>
    import FormSkeletonHeader from '@/components/Skeletons/Common/Form/SkeletonHeader.vue'
    import SkeletonInput from '@/components/Skeletons/Common/Form/SkeletonInput.vue'
    import SkeletonSelect from '@/components/Skeletons/Common/Form/SkeletonSelect.vue'
    import SkeletonButtonsRow from '@/components/Skeletons/Common/Form/SkeletonButtonsRow.vue'
</script>

<style scoped>
    .update-client-form-container form {
        width: 75%;
    }

    /* Section headings */
    .section-heading-skeleton {
        width: 180px;
        height: 22px;
        border-radius: 4px;
        background: #e5e7eb;
        margin-top: 12px;
        margin-bottom: 8px;
        animation: skeleton-pulse 1.5s ease-in-out infinite;
    }

    /* Skeleton label */
    .skeleton-label {
        width: 100px;
        height: 14px;
        border-radius: 4px;
        background: #e5e7eb;
        margin-bottom: 12px;
        animation: skeleton-pulse 1.5s ease-in-out infinite;
    }

    /* Logo */
    .logo-skeleton-wrapper {
        width: 100%;
    }

    .logo-preview-skeleton {
        width: 80px;
        height: 80px;
        border-radius: 6px;
        border: 1px solid #e5e7eb;
        background: #e5e7eb;
        flex-shrink: 0;
        animation: skeleton-pulse 1.5s ease-in-out infinite;
    }

    .logo-input-skeleton {
        height: 38px;
        width: 65%;
        border-radius: 6px;
        background: #e5e7eb;
        animation: skeleton-pulse 1.5s ease-in-out infinite;
    }

    /* Address */
    .address-skeleton-wrapper {
        width: 100%;
    }

    .address-label-skeleton {
        width: 180px;
    }

    .address-input-skeleton {
        width: 100%;
        height: 42px;
        border-radius: 6px;
        background: #e5e7eb;
        border: 1px solid #e5e7eb;
        animation: skeleton-pulse 1.5s ease-in-out infinite;
    }

    /* Animation */
    @keyframes skeleton-pulse {

        0%,
        100% {
            opacity: 1;
        }

        50% {
            opacity: 0.45;
        }
    }

    /* Responsive */
    @media (max-width: 480px) {
        .update-client-form-container form {
            width: 100%;
        }

        .update-client-form-container form .form-buttons-row {
            display: flex;
            flex-direction: column;
        }

        .logo-input-skeleton {
            width: 100%;
        }
    }
</style>