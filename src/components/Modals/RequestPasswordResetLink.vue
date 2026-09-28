<template>
    <CModal alignment="center" scrollable :visible="visibility" backdrop="static" :keyboard="false"
        @close="emit('close')">
        <CModalHeader>
            <div class="clearfix w-100 text-center">
                <CImage align="center" rounded :src="verificationImg" alt="Verification" width="130" fluid />
            </div>
        </CModalHeader>

        <CModalBody>
            <CForm class="row g-2 mt-0" @submit.prevent="requestResetLink">
                <CCol xs="12">
                    <h2 class="mt-2 fw-bold mb-0 text-center">
                        Reset Password
                    </h2>

                    <p class="text-body-secondary text-center my-2 mb-4">
                        Enter your email address. We'll send you a password
                        reset link.
                    </p>

                    <CCol xs="10" class="mx-auto mt-4 pt-2">
                        <CFormLabel for="reset-email" class="form-label-required">
                            Email
                        </CFormLabel>

                        <CInputGroup class="mb-3">
                            <CInputGroupText>
                                <CIcon icon="cil-user" />
                            </CInputGroupText>

                            <CFormInput id="reset-email" type="email" placeholder="johndoe@example.com"
                                autocomplete="email" v-model="email"
                                @blur="emailMeta.touched = true; emailValidate()" />
                        </CInputGroup>

                        <div class="form-field-error mx-2" v-if="emailMeta.touched && emailError">
                            <span>* {{ emailError }}</span>
                        </div>
                    </CCol>
                </CCol>

                <div class="d-grid mt-5">
                    <CButton color="primary" class="px-4 py-2 self-button w-75 mx-auto" type="submit" :disabled="btnLoading">
                        <CIcon icon="cil-envelope-closed" v-if="!btnLoading" />
                        <ButtonSpinner v-if="btnLoading" size="small" bgColor="#000000" />
                        {{ btnLoading ? 'Sending...' : 'Send Reset Link' }}
                    </CButton>
                </div>
            </CForm>
        </CModalBody>
    </CModal>
</template>

<script setup>
    import { useForm, useField } from 'vee-validate'
    import * as yup from 'yup'
    import { toTypedSchema } from '@vee-validate/yup'
    import { requestPasswordResetLink } from '@/services/api'
    import { useApi } from '@/composables/useApi'
    import { toastNotifications } from '@/composables/toastNotifications'
    import verificationImg from '@/assets/images/icons/verification_otp.png'
    import { ButtonSpinner } from '@/components/General/Spinner.vue'

    defineProps({
        visibility: Boolean
    })

    const emit = defineEmits(['close', 'linkSent'])

    const { showToast } = toastNotifications()

    const { loading: btnLoading, execute } = useApi(requestPasswordResetLink, false)

    const schema = toTypedSchema(
        yup.object({
            email: yup
                .string()
                .email('Invalid email')
                .required('Email required')
        })
    )

    const { handleSubmit } = useForm({
        validationSchema: schema
    })

    const {
        value: email,
        errorMessage: emailError,
        validate: emailValidate,
        meta: emailMeta
    } = useField('email')

    const requestResetLink = handleSubmit(async (formData) => {
        const response = await execute({ payload: { email: formData.email } })

        if (response.success === true) {
            showToast('success', 'If your email is registered, you will receive a password reset link shortly.')

            emit('linkSent')
        } else {
            showToast('error', response.data?.message || 'Unable to send reset link.')
        }
    })
</script>