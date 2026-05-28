<template>

    <div class="update-client-form-container">

        <FormSkeletonHeader />

        <CRow>

            <CForm class="row g-3 mt-0">

                <div class="row g-3 mt-0">

                    <!-- First Name -->
                    <CCol md="6">
                        <SkeletonInput />
                    </CCol>

                    <!-- Last Name -->
                    <CCol md="6">
                        <SkeletonInput />
                    </CCol>

                    <!-- Email -->
                    <CCol md="6">
                        <SkeletonInput />
                    </CCol>

                    <!-- Phone -->
                    <CCol md="6">
                        <SkeletonInput />
                    </CCol>

                    <!-- Gender -->
                    <CCol md="6">
                        <SkeletonSelect />
                    </CCol>

                </div>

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

    @media (max-width: 480px) {

        .update-client-form-container form {
            width: 100%;
        }

        .update-client-form-container form .delete-form-btn {
            margin-left: 0px !important;
            margin-top: 10px !important;
        }

        .update-client-form-container form .form-buttons-row {
            display: flex;
            flex-direction: column;
        }
    }
</style>