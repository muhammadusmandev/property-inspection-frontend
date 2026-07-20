<template>
  <!---- Skeleton ---->
  <UpdateClientSkeleton v-if="pageLoading" />

  <!---- Real ---->
  <div v-else class="update-client-form-container">
    <PageBodyHeader :heading="pageHeading" :description="pageDescription" />
    <CRow>
      <CForm class="row g-3 mt-0" @submit.prevent="submitUpdateClient">
        <div class="row g-3 mt-0">
          <CCol md="6">
            <CFormLabel :for="first_name" class="mb-1 form-label-required">First Name</CFormLabel>
            <CInputGroup class="mb-1">
              <CInputGroupText>
                <CIcon icon="cil-user" class="text-info" />
              </CInputGroupText>
              <CFormInput placeholder="John" autocomplete="first_name" v-model="first_name"
                @blur="firstnameMeta.touched = true; firstnameValidate()" />
            </CInputGroup>
            <div class="form-field-error d-inline-block mt-0 mx-2 w-auto"
              v-if="firstnameMeta.touched && firstnameError">
              <span>* {{ firstnameError }}</span>
            </div>
          </CCol>
          <CCol md="6">
            <CFormLabel :for="last_name" class="mb-1 form-label-required">Last Name</CFormLabel>
            <CInputGroup class="mb-1">
              <CInputGroupText>
                <CIcon icon="cil-user" class="text-info" />
              </CInputGroupText>
              <CFormInput placeholder="Doe" autocomplete="last_name" v-model="last_name"
                @blur="lastnameMeta.touched = true; lastnameValidate()" />
            </CInputGroup>
            <div class="form-field-error d-inline-block mt-0 mx-2 w-auto" v-if="lastnameMeta.touched && lastnameError">
              <span>* {{ lastnameError }}</span>
            </div>
          </CCol>
          <CCol md="6">
            <CFormLabel :for="email" class="mb-1 form-label-required">Email</CFormLabel>
            <div class="input-group">
              <span class="input-group-text">
                <CIcon icon="cilAt" class="text-info" />
              </span>
              <CFormInput type="email" placeholder="eg. johndoe@example.com" v-model="email"
                @blur="emailMeta.touched = true; emailValidate()" />
            </div>
            <div class="flex form-field-error d-inline-block mt-2" v-if="emailMeta.touched && emailError">
              <span>* {{ emailError }}</span>
            </div>
          </CCol>
          <CCol md="6">
            <CFormLabel :for="phone_number" class="mb-1 form-label-required">Phone</CFormLabel>
            <CInputGroup class="mb-1" style="flex-wrap: nowrap">
              <CInputGroupText>
                <CIcon icon="cilScreenSmartphone" class="text-info" />
              </CInputGroupText>
              <vue-tel-input v-model="phone_number" :preferred-countries="['us', 'ca']"
                :inputoptions="{ showDialCode: true, autocomplete: 'tel' }" mode="international"
                :invalid-msg="invalidPhoneMsg" @validate="onPhoneValidate" @blur="validatePhone"
                :class="{ 'error': showPhoneError }" />
            </CInputGroup>
            <div class="form-field-error d-inline-block mt-0 mx-2 w-auto" v-if="phoneError">
              <span>* {{ phoneError }}</span>
            </div>
          </CCol>
          <CCol md="6">
            <CFormLabel :for="gender" class="mb-1 form-label-required">Gender</CFormLabel>
            <CInputGroup class="mb-1">
              <CInputGroupText>
                <CIcon icon="cil-lock-locked" class="text-info" />
              </CInputGroupText>
              <CFormSelect v-model="gender" @blur="genderMeta.touched = true; genderValidate()">
                <option value="">Choose Gender...</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </CFormSelect>
            </CInputGroup>
            <div class="form-field-error d-inline-block mt-0 mx-2 w-auto" v-if="genderMeta.touched && genderError">
              <span>* {{ genderError }}</span>
            </div>
          </CCol>

          <!-- Company Details -->
          <CCol xs="12">
            <h5 class="mt-3">Company Details</h5>
          </CCol>

          <CCol md="6">
            <CFormLabel>Company Name</CFormLabel>
            <CFormInput v-model="company" placeholder="Enter company name" />
          </CCol>

          <CCol md="6">
            <CFormLabel>Website</CFormLabel>
            <CFormInput v-model="website" placeholder="https://example.com" />
            <div class="form-field-error" v-if="websiteMeta.touched && websiteError">
              * {{ websiteError }}
            </div>
          </CCol>

          <CCol md="6">
            <CFormLabel>Incorporation Number</CFormLabel>
            <CFormInput v-model="incorporation_no" placeholder="Enter incorporation number" />
          </CCol>

          <!-- Company Logo -->
          <CCol md="6">
            <CFormLabel>Company Logo</CFormLabel>

            <div class="d-flex align-items-center gap-3 flex-wrap">

              <img v-if="logoPreview" :src="logoPreview" alt="Company Logo"
                style="width:80px;height:80px;object-fit:contain;border:1px solid #ddd;border-radius:6px;" />

              <input ref="logoInput" type="file" accept="image/jpeg,image/png,image/webp" class="form-control"
                @change="handleLogoChange" />

              <CButton v-if="logoPreview" color="danger" size="sm" @click="removeLogo">
                Remove Logo
              </CButton>

            </div>

            <div class="form-field-error" v-if="logoError">
              * {{ logoError }}
            </div>
          </CCol>

          <!-- Address Details -->
          <CCol xs="12">
            <h5 class="mt-3">Company Address</h5>
          </CCol>

          <CCol xs="12">
            <FindAddress inputLabel="Find Company Address" inputPlaceHolder="Search company address on map"
              inputId="findClientProperty" />
          </CCol>
        </div>

        <CCol xs="12" class="form-buttons-row">
          <CButton color="info" class="text-white mt-3 fs-8 btn-hover-primary" type="submit" :disabled="btnLoading">
            <CIcon icon="cilHouse" v-if="!btnLoading" />
            <ButtonSpinner v-if="btnLoading" size="small" bgColor="#000000" /> {{ btnLoading ? 'Updating...' : 'Update New Client' }}
          </CButton>
          <CButton color="danger" class="text-white mt-3 fs-8 ms-2 btn-hover-secondary delete-form-btn" type="button"
            @click="handleShowDeleteModal">
            <CIcon icon="cilClearAll" /> Delete Client
          </CButton>
        </CCol>
      </CForm>
    </CRow>
  </div>
  <DeleteWarningModal v-model:visibility="showDeleteModal" :btnLoading="deleteBtnLoading"
    @confirmedDelete="handleDelete" />
</template>

<script setup lang="ts">
  import { ref, onBeforeMount, computed, onBeforeUnmount } from 'vue'
  import { useForm, useField } from 'vee-validate'
  import * as yup from 'yup'
  import { toTypedSchema } from '@vee-validate/yup'
  import { useRoute, useRouter } from 'vue-router'
  import FindAddress from '@/components/General/FindAddress.vue'
  import storageURL from '@/utils/pathHelper'
  import PageBodyHeader from '@/components/General/PageBodyHeader.vue'
  import { ButtonSpinner } from '@/components/General/Spinner.vue'
  import { FullPageSpinnerLoader } from '@/components/General/Loader.vue'
  import DeleteWarningModal from '@/components/Modals/DeleteWarningModal.vue'
  import UpdateClientSkeleton from '@/components/Skeletons/Clients/UpdateClientSkeleton.vue'
  import { toastNotifications } from '@/composables/toastNotifications'
  import { getClient, updateClient, deleteClient } from '@/services/api'
  import { useApi } from '@/composables/useApi'
  import { VueTelInput } from 'vue-tel-input'
  import 'vue-tel-input/vue-tel-input.css'

  const pageHeading = ref('');
  const pageDescription = ref('')
  const showDeleteModal = ref(false)
  const deleteBtnLoading = ref(false)
  const phone_number = ref('')
  const phoneValidation = ref(null)
  const phoneError = ref('')
  const invalidPhoneMsg = 'Please enter a valid phone number'
  const showPhoneError = ref(false)
  const phoneTouched = ref(false)
  const logo = ref < File | null > (null)
  const logoPreview = ref('')
  const logoInput = ref < HTMLInputElement | null > (null)
  const logoError = ref('')
  const removeExistingLogo = ref(false)

  const route = useRoute()
  const router = useRouter()
  const clientId = route.params.id
  const { showToast } = toastNotifications()

  const { loading, data: clientData, execute: execute1 } = useApi(getClient, false)
  const { loading: btnLoading, execute } = useApi(updateClient, false)
  const { execute: execute2 } = useApi(deleteClient, false)

  const loaders = [loading]
  const pageLoading = computed(() =>
    loaders.some(loader => loader.value)
  )

  onBeforeMount(async () => {
    await execute1({ pathParams: [clientId] })
    setupPageFieldsData();
  })

  const postalCodePatterns = {
    US: /^\d{5}(-\d{4})?$/,
    CA: /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/,
    GB: /^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i,
    DE: /^\d{5}$/,
    FR: /^\d{5}$/,
    AU: /^\d{4}$/,
    NL: /^\d{4}\s?[A-Za-z]{2}$/,
  }

  const schema = toTypedSchema(yup.object({
    first_name: yup
      .string()
      .required('First name is required'),
    last_name: yup
      .string()
      .required('Last name is required'),
    email: yup
      .string()
      .email()
      .max(100, 'Must be 100 characters long')
      .required('Email is required.'),
    gender: yup
      .string()
      .required('Gender is required'),
    company: yup.string().nullable().max(150),
    website: yup.string()
      .transform(value => value?.trim() === '' ? null : value)
      .nullable()
      .url('Please enter a valid website URL')
      .max(255),

    incorporation_no: yup.string().nullable().max(100),
    address: yup.string().nullable().max(100),
    address_2: yup.string().nullable().max(100),
    city: yup.string().nullable().max(50),
    state: yup.string().nullable().max(50),
    postal_code: yup.string()
      .nullable()
      .when('country', (country, schema) => {
        const regex = postalCodePatterns[country]

        return regex
          ? schema.matches(regex, `ZIP code must be valid for ${country}`)
          : schema
      }),

    country: yup.string().nullable(),
  }))

  const { handleSubmit, isSubmitting, setFieldValue } = useForm({
    validationSchema: schema
  })

  const {
    value: first_name,
    errorMessage: firstnameError,
    validate: firstnameValidate,
    meta: firstnameMeta
  } = useField('first_name');

  const {
    value: last_name,
    errorMessage: lastnameError,
    validate: lastnameValidate,
    meta: lastnameMeta
  } = useField('last_name');

  const {
    value: email,
    errorMessage: emailError,
    validate: emailValidate,
    meta: emailMeta
  } = useField('email');

  const {
    value: gender,
    errorMessage: genderError,
    validate: genderValidate,
    meta: genderMeta
  } = useField('gender')

  const { value: company } = useField('company')
  const { value: website, errorMessage: websiteError, meta: websiteMeta } = useField('website')
  const { value: incorporation_no } = useField('incorporation_no')

  const { value: address } = useField('address')
  const { value: address_2 } = useField('address_2')
  const { value: city } = useField('city')
  const { value: state } = useField('state')
  const { value: postal_code } = useField('postal_code')
  const { value: country } = useField('country')

  function setupPageFieldsData() {
    // set page heading data
    pageHeading.value = clientData.value.name
    pageDescription.value = [clientData.value.email]
      .filter(Boolean)
      .join(', ')

    const fullName = clientData.value.name.trim().split(/\s+/);

    const firstName = fullName.shift();
    const lastName = fullName.pop() || '';

    // set form data
    setFieldValue('first_name', firstName)
    setFieldValue('last_name', lastName)
    setFieldValue('email', clientData.value.email)
    setFieldValue('gender', clientData.value.gender)
    phone_number.value = clientData.value.phone_number

    // Company details
    setFieldValue('company', clientData.value.company || '')
    setFieldValue('website', clientData.value.website || '')
    setFieldValue('incorporation_no', clientData.value.incorporation_no || '')

    // Address details
    setFieldValue('address', clientData.value.address || '')
    setFieldValue('address_2', clientData.value.address_2 || '')
    setFieldValue('city', clientData.value.city || '')
    setFieldValue('state', clientData.value.state || '')
    setFieldValue('postal_code', clientData.value.postal_code || '')
    setFieldValue('country', clientData.value.country || '')

    // Existing logo
    logoPreview.value = clientData.value.logo_url
      ? storageURL(clientData.value.logo)
      : ''

    logo.value = null
    removeExistingLogo.value = false
  }

  function handleShowDeleteModal() {
    showDeleteModal.value = true
  }

  const onPhoneValidate = (result) => {
    phoneValidation.value = result;

    if (phoneTouched.value) {
      if (!result.valid) {
        phoneError.value = result.message || 'Please enter a valid phone number';
        showPhoneError.value = true;
      } else {
        phoneError.value = '';
        showPhoneError.value = false;
      }
    }
  }

  const validatePhone = () => {
    phoneTouched.value = true;

    if (!phone_number.value) {
      phoneError.value = 'Phone number is required';
      showPhoneError.value = true;
      return;
    }

    if (phoneValidation.value && !phoneValidation.value.valid) {
      phoneError.value = phoneValidation.value.message || 'Please enter a valid phone number';
      showPhoneError.value = true;
    } else {
      phoneError.value = '';
      showPhoneError.value = false;
    }
  }

  const handleLogoChange = (event) => {
    const target = event.target
    const file = target.files?.[0]

    logoError.value = ''

    if (!file) return

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp'
    ]

    if (!allowedTypes.includes(file.type)) {
      logoError.value = 'Only JPG, PNG and WEBP images are allowed.'
      target.value = ''
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      logoError.value = 'Logo size cannot exceed 2MB.'
      target.value = ''
      return
    }

    if (logoPreview.value.startsWith('blob:')) {
      URL.revokeObjectURL(logoPreview.value)
    }

    logo.value = file
    logoPreview.value = URL.createObjectURL(file)

    // New logo takes precedence over removal
    removeExistingLogo.value = false
  }

  const removeLogo = () => {
    if (logoPreview.value.startsWith('blob:')) {
      URL.revokeObjectURL(logoPreview.value)
    }

    logo.value = null
    logoPreview.value = ''
    removeExistingLogo.value = true
    logoError.value = ''

    if (logoInput.value) {
      logoInput.value.value = ''
    }
  }

  onBeforeUnmount(() => {
    if (logoPreview.value.startsWith('blob:')) {
      URL.revokeObjectURL(logoPreview.value)
    }
  })

  const submitUpdateClient = handleSubmit(async (values) => {
    validatePhone()

    if (!phone_number.value || (phoneValidation.value && !phoneValidation.value.valid)) {
      return
    }

    const formData = new FormData()

    Object.entries(values).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, String(value))
      }
    })

    formData.set('phone_number', phone_number.value)

    // New company logo
    if (logo.value instanceof File) {
      formData.append('logo', logo.value, logo.value.name)
    }

    // Remove existing company logo
    if (removeExistingLogo.value) {
      formData.append('remove_logo', '1')
    }

    // Laravel method spoofing
    formData.append('_method', 'PUT')

    const response = await execute({ pathParams: [clientId], payload: formData, config: { isMultipart: true } })

    if (response.success === true) {
      showToast('success', 'Client updated successfully!')
      await execute1({
        pathParams: [clientId]
      })

      setupPageFieldsData()
    }
  })

  async function handleDelete() {
    deleteBtnLoading.value = true
    const response = await execute2({ pathParams: [clientId] })

    if (response.success === true) {
      showToast('success', 'Client deleted successfully!')
      router.push({ name: 'inspector.clients' })
    } else {
      deleteBtnLoading.value = false
      showDeleteModal.value = false
      showToast('error', 'Oops! Something went wrong!')
    }
  }
</script>

<style scoped>
  .update-client-form-container form {
    width: 75%;
  }

  .vue-tel-input {
    border: 1px solid #dbdfe6 !important;
    border-radius: 0.375rem !important;
    font-size: 15px;
    padding: 0.07rem 0.375rem 0.07rem 0rem;
    width: inherit;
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