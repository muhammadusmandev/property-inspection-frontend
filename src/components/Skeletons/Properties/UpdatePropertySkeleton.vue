<template>

    <div class="update-property-form-container">

        <FormSkeletonHeader />

        <CForm class="row g-3 mt-0">

            <!-- Row 1 -->
            <div class="row g-3 mt-0">

                <CCol md="6">
                    <SkeletonInput />
                </CCol>

                <CCol md="6">
                    <SkeletonSelect />
                </CCol>

            </div>

            <!-- Address -->
            <div class="row g-3 mt-0">

                <CCol md="12">
                    <SkeletonInput />
                </CCol>

            </div>

            <!-- Row 2 -->
            <div class="row g-3 mt-0">

                <CCol md="6">
                    <SkeletonSelect />
                </CCol>

                <CCol md="6">
                    <SkeletonSelect />
                </CCol>

                <CCol md="12">
                    <SkeletonInput />
                </CCol>

                <CCol md="12">
                    <SkeletonTextarea />
                </CCol>

            </div>

            <SkeletonButtonsRow />

        </CForm>

    </div>

</template>

<script setup>
    import FormSkeletonHeader from '@/components/Skeletons/Common/Form/SkeletonHeader.vue'
    import SkeletonInput from '@/components/Skeletons/Common/Form/SkeletonInput.vue'
    import SkeletonSelect from '@/components/Skeletons/Common/Form/SkeletonSelect.vue'
    import SkeletonTextarea from '@/components/Skeletons/Common/Form/SkeletonTextarea.vue'
    import SkeletonButtonsRow from '@/components/Skeletons/Common/Form/SkeletonButtonsRow.vue'
</script>

<style scoped>
    .update-property-form-container form {
        width: 75%;
    }

    @media (max-width: 480px) {
        .update-property-form-container form {
            width: 100%;
        }
    }
</style>