<template>
    <div class="wrapper min-vh-100 d-flex flex-row align-items-center">
        <CContainer>
            <CRow class="justify-content-center">
                <CCol md="6" lg="5">
                    <CCard class="p-4 shadow">
                        <CCardBody>
                            <div class="text-center">
                                <CImage align="center" rounded :src="appLogo" alt="Inspexly Logo" width="200" fluid />
                                <h2 class="mt-4 fw-bold">Reset Password</h2>
                                <p class="text-body-secondary">Enter your new password below.</p>
                            </div>

                            <div v-if="!token || !email" class="alert alert-danger mt-4">
                                Invalid password reset link.
                                Please request a new link.
                            </div>

                            <CForm v-else class="row g-2 mt-4" @submit.prevent="submitNewPassword">

                                <CCol xs="12">
                                    <CFormLabel for="new-password" class="form-label-required">
                                        New Password
                                    </CFormLabel>

                                    <CInputGroup class="mb-2">
                                        <CInputGroupText>
                                            <CIcon icon="cil-lock-locked" />
                                        </CInputGroupText>

                                        <CFormInput id="new-password" type="password" placeholder="Enter new password"
                                            autocomplete="new-password" v-model="password"
                                            @blur="passwordMeta.touched = true; passwordValidate()" />
                                    </CInputGroup>

                                    <div class="form-field-error" v-if="passwordMeta.touched && passwordError">
                                        * {{ passwordError }}
                                    </div>
                                </CCol>

                                <CCol xs="12" class="mt-3">
                                    <CFormLabel for="confirm-password" class="form-label-required">
                                        Confirm Password
                                    </CFormLabel>

                                    <CInputGroup class="mb-2">
                                        <CInputGroupText>
                                            <CIcon icon="cil-lock-locked" />
                                        </CInputGroupText>

                                        <CFormInput id="confirm-password" type="password"
                                            placeholder="Confirm new password" autocomplete="new-password"
                                            v-model="cpassword"
                                            @blur="cpasswordMeta.touched = true; cpasswordValidate()" />
                                    </CInputGroup>

                                    <div class="form-field-error" v-if="cpasswordMeta.touched && cpasswordError">
                                        * {{ cpasswordError }}
                                    </div>
                                </CCol>

                                <CCol xs="12" class="mt-4">
                                    <div class="d-grid">
                                        <CButton color="primary" class="px-4 self-button fs-8" type="submit" :disabled="btnLoading">
                                            <CIcon icon="cil-check-circle" v-if="!btnLoading" />
                                            <ButtonSpinner v-if="btnLoading" size="small" bgColor="#000000" />
                                            {{ btnLoading ? 'Resetting...' : 'Reset Password' }}
                                        </CButton>
                                    </div>
                                </CCol>

                            </CForm>

                            <div class="text-center mt-2">
                                <CButton color="link" class="px-0 self-color-primary fs-8" @click="router.push('/inspector/auth/login')">
                                    Back to Login
                                </CButton>
                            </div>

                        </CCardBody>
                    </CCard>
                </CCol>
            </CRow>
        </CContainer>
    </div>
</template>

<script setup>
    import { computed } from 'vue'
    import { useForm, useField } from 'vee-validate'
    import * as yup from 'yup'
    import { toTypedSchema } from '@vee-validate/yup'
    import { useRoute, useRouter } from 'vue-router'
    import { resetPasswordViaLink } from '@/services/api'
    import { useApi } from '@/composables/useApi'
    import { toastNotifications } from '@/composables/toastNotifications'
    import { ButtonSpinner } from '@/components/General/Spinner.vue'
    import appLogo from '@/assets/images/Inspexly_logo.jpg'

    const route = useRoute()
    const router = useRouter()

    const { showToast } = toastNotifications()

    const token = computed(() => route.query.token || '')
    const email = computed(() => route.query.email || '')

    const { loading: btnLoading, execute } = useApi(resetPasswordViaLink, false)

    const schema = toTypedSchema(
        yup.object({
            password: yup
                .string()
                .min(8, 'Minimum 8 characters')
                .required('Password is required'),

            cpassword: yup
                .string()
                .required('Confirm password is required')
                .oneOf(
                    [yup.ref('password')],
                    'Passwords do not match'
                )
        })
    )

    const { handleSubmit } = useForm({ validationSchema: schema })

    const {
        value: password,
        errorMessage: passwordError,
        validate: passwordValidate,
        meta: passwordMeta
    } = useField('password')

    const {
        value: cpassword,
        errorMessage: cpasswordError,
        validate: cpasswordValidate,
        meta: cpasswordMeta
    } = useField('cpassword')

    const submitNewPassword = handleSubmit(async (formData) => {
        const response = await execute({
            payload: { email: email.value, token: token.value, password: formData.password, password_confirmation: formData.cpassword }
        })

        if (response.success === true) {
            showToast('success', 'Password changed successfully! Please login with your new password.')

            setTimeout(() => { router.replace('/inspector/auth/login')}, 2000)
        } else {
            showToast('error', response.data?.message || 'Invalid or expired reset link.')
        }
    })
</script>