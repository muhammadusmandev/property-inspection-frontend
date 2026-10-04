<template>
    <div class="py-5 px-4 row">
        <div class="col-4">
            <div class="clearfix">
                <CImage rounded :src="appLogo" alt="Inspexly Logo" width="200" height="150" fluid />
            </div>
            <h3 class="mt-3 text-capitalize">Signature Report {{ reportContact?.contact_type?.replaceAll('_', ' ') }}
            </h3>
        </div>
        <div class="col-8">
            <div v-if="signatureSubmitted" class="signature-success-wrapper">
                <div class="success-icon-wrapper">
                    <CIcon icon="cil-check-circle" size="xxl" />
                </div>
            
                <h2 class="mt-3 fw-bold text-dark">
                    Thank You for Your Signature!
                </h2>
            
                <p class="text-body-secondary mt-1 mb-0">
                    Your signature has been successfully submitted.
                    Thank you for reviewing and signing the inspection report.
                </p>
            
                <div class="mt-3">
                    <CIcon icon="cil-check" class="text-info me-1" />
                    <span class="text-info fw-semibold">
                        Report signed successfully
                    </span>
                </div>
            
            </div>


            <CForm v-else class="row g-2 mt-0" @submit.prevent="handleReportSignature">
                <CRow>
                    <CCol md="6" class="pt-2">
                        <CFormLabel :for="name" class="text-start mb-0 form-label-required">Name</CFormLabel>
                        <CInputGroup class="mb-3">
                            <CInputGroupText>
                                <CIcon icon="cil-user" />
                            </CInputGroupText>
                            <CFormInput placeholder="John Doe.." type="text" v-model="name"
                                @blur="nameMeta.touched = true; nameValidate()" />
                        </CInputGroup>
                        <div class="form-field-error d-inline-block mt-0 mx-2 w-auto"
                            v-if="nameMeta.touched && nameError">
                            <span>* {{ nameError }}</span>
                        </div>
                    </CCol>
                    <CCol md="6" class="pt-2">
                        <CFormLabel :for="email" class="text-start mb-0 form-label-required">Email</CFormLabel>
                        <CInputGroup class="mb-3">
                            <CInputGroupText>
                                @
                            </CInputGroupText>
                            <CFormInput placeholder="johndoe@example.com" type="email" v-model="email"
                                @blur="emailMeta.touched = true; emailValidate()" />
                        </CInputGroup>
                        <div class="form-field-error d-inline-block mt-0 mx-2 w-auto"
                            v-if="emailMeta.touched && emailError">
                            <span>* {{ emailError }}</span>
                        </div>
                    </CCol>
                </CRow>
                <CRow>
                    <CCol md="9" class="pt-2">
                        <CFormLabel class="text-start mb-0 form-label-required">Signature</CFormLabel>
                        <canvas ref="canvas" class="signature-canvas mb-3"></canvas>
                        <div class="form-field-error d-inline-block mt-0 mx-2 w-auto"
                            v-if="signatureTouched && signatureError">
                            <span>* {{ signatureError }}</span>
                        </div>
                    </CCol>
                    <CCol md="3" class="pt-4">
                        <CButton color="primary" class="px-4 py-2 self-button d-block mt-1 fs-8" type="submit"
                            :disabled="btnLoading">
                            <ButtonSpinner v-if="btnLoading" size="small" bgColor="#000000" /> {{ btnLoading ?
                            'Submitting...' : 'Submit Now' }}
                        </CButton>
                        <CButton color="danger" class="px-4 py-2 text-white d-block  mt-2 fs-8" @click="clearPad">Clear
                        </CButton>
                    </CCol>
                </CRow>
            </CForm>
        </div>
    </div>
    <iframe v-if="pdfUrl" :src="pdfUrl" width="100%" height="700px" style="border:none;"></iframe>
</template>

<script setup lang="ts">
    import { ref, onBeforeMount, onBeforeUnmount } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import { toastNotifications } from '@/composables/toastNotifications'
    import { ButtonSpinner } from '@/components/General/Spinner.vue'
    import { useForm, useField } from 'vee-validate'
    import * as yup from 'yup'
    import { toTypedSchema } from '@vee-validate/yup'
    import appLogo from '@/assets/images/Inspexly_logo.jpg'
    import { getReportContact, saveReportSignature } from '@/services/api'
    import SignaturePad from "signature_pad"
    import { useApi } from '@/composables/useApi'

    const canvas = ref(null)
    let signaturePad = null
    const pdfUrl = ref(null)
    const signatureSubmitted = ref(false)
    const route = useRoute()
    const router = useRouter()
    const token = route.params.token
    const { showToast } = toastNotifications()

    const { data: reportContactData, execute: execute1 } = useApi(getReportContact, false)
    const { loading: btnLoading, execute: executeSaveReportSignature } = useApi(saveReportSignature, false)

    const schema = toTypedSchema(yup.object({
        name: yup
            .string()
            .required('Name is required'),
        email: yup
            .string()
            .email('Invalid email')
            .required('Email is required'),
    }))

    const { handleSubmit, isSubmitting } = useForm({
        validationSchema: schema
    })

    const {
        value: name,
        errorMessage: nameError,
        validate: nameValidate,
        meta: nameMeta
    } = useField('name')

    const {
        value: email,
        errorMessage: emailError,
        validate: emailValidate,
        meta: emailMeta
    } = useField('email')

    const signatureTouched = ref(false)
    const signatureError = ref(null)
    const reportContact = ref(null)
    const reportData = ref([])

    onBeforeMount(async () => {
        try {
            const response = await execute1({ pathParams: [token] })

            if (response?.status === 422 && response?.data.message === 'This report has already been signed.') {
                signatureSubmitted.value = true
                return
            }

            reportContact.value = reportContactData.value
            reportData.value = reportContactData.value?.report

            name.value = reportContactData.value?.name || ''
            email.value = reportContactData.value?.email || ''

            pdfUrl.value = reportData.value?.pdf_path
                ? import.meta.env.VITE_SERVER_STORAGE_URL + reportData.value.pdf_path
                : null

            const canvasEl = canvas.value

            // Resize canvas for HD screens
            const ratio = Math.max(window.devicePixelRatio || 1, 1)
            canvasEl.width = canvasEl.offsetWidth * ratio
            canvasEl.height = canvasEl.offsetHeight * ratio
            canvasEl.getContext("2d").scale(ratio, ratio)

            signaturePad = new SignaturePad(canvasEl)
        } catch (error) {
            showToast('error', error?.message || 'Unable to load signature request.')
        }
    })

    onBeforeUnmount(() => {
        if (signaturePad) {
            signaturePad.off()
        }
    })

    const clearPad = () => {
        signaturePad.clear()
        signatureTouched.value = false
        signatureError.value = ''
    }

    const handleReportSignature = handleSubmit(async (formData) => {
        if (signaturePad.isEmpty()) {
            signatureTouched.value = true
            signatureError.value = 'Signature is required'
            return
        }

        signatureTouched.value = false
        signatureError.value = ''
        const signature = signaturePad.toDataURL("image/png")

        formData.signature = signature

        const response = await executeSaveReportSignature({ pathParams: [token], payload: formData })
        if (response.success === true) {
            signatureSubmitted.value = true
            showToast('success', 'Report signed successfully!')
        } else {
            showToast('error', 'Oops! Something went wrong. Failed to sign.')
        }
    })
</script>

<style scoped>
    .signature-canvas {
        border: 1px solid #ccc;
        width: 100%;
        height: 100px;
    }

    .signature-success-wrapper {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        margin: 0 auto;
        padding: 10px 20px;
    }

    .success-icon-wrapper {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: #e8f8ef;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 55px;
    }

    .signature-success-wrapper p {
        max-width: 480px;
        line-height: 1.7;
    }

    .signature-canvas {
        border: 1px solid #ccc;
        width: 100%;
        height: 100px;
    }
</style>