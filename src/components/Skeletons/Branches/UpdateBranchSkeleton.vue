<template>

    <div class="update-branch-form-container">

        <FormSkeletonHeader />

        <CRow>

            <CForm class="row g-3 mt-0">

                <!-- Branch Name -->
                <CCol md="12">

                    <SkeletonInput />

                </CCol>

                <!-- Find Address -->
                <div class="row g-3 mt-0">

                    <CCol md="12">

                        <SkeletonInput />

                    </CCol>

                </div>

                <!-- Associate Property -->
                <div class="row g-3 mt-0">

                    <CCol md="6">

                        <SkeletonSelect />

                    </CCol>

                </div>

                <!-- Buttons -->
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
    .update-branch-form-container form {
        width: 75%;
    }

    @media (max-width: 480px) {

        .update-branch-form-container form {
            width: 100%;
        }

        .update-branch-form-container form .delete-form-btn {
            margin-left: 0px !important;
            margin-top: 10px !important;
        }

        .update-branch-form-container form .form-buttons-row {
            display: flex;
            flex-direction: column;
        }
    }
</style>