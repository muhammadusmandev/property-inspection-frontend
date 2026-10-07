<template>
  <!---- Skeleton ---->
  <UpdatePropertySkeleton v-if="pageLoading" />

  <!---- Real ---->
  <div v-else class="update-property-form-container">
    <PageBodyHeader :heading="pageHeading" :description="pageDescription" />
    <CRow>
      <CForm class="row g-3 mt-0" @submit.prevent="submitUpdateProperty">
        <div class="row g-3 mt-0">
          <CCol md="6">
            <CFormLabel :for="name" class="form-label-required">Name</CFormLabel>
            <div class="input-group">
              <span class="input-group-text">
                <CIcon icon="cil-user" class="text-info" />
              </span>
              <CFormInput placeholder="Western Side House" v-model="name"
                @blur="nameMeta.touched = true; nameValidate()" />
            </div>

            <div class="flex form-field-error d-inline-block mt-2" v-if="nameMeta.touched && nameError">
              <span>* {{ nameError }}</span>
            </div>
          </CCol>
          <CCol md="6">
            <CFormLabel class="form-label-required">Property Type</CFormLabel>
            <div class="input-group">
              <span class="input-group-text">
                <CIcon icon="cilHouse" class="text-info" />
              </span>
              <CFormSelect v-model="type" @blur="typeMeta.touched = true; typeValidate()">
                <option value="">Choose ...</option>
                <option v-for="item in propertyTypes" :key="item.value" :value="item.value">
                  {{ item.label }}
                </option>
              </CFormSelect>
            </div>

            <div class="flex form-field-error d-inline-block mt-2" v-if="typeMeta.touched && typeError">
              <span>* {{ typeError }}</span>
            </div>
          </CCol>

          <CCol md="6">
            <CFormLabel>Property Sub Type</CFormLabel>
            <div class="input-group">
              <span class="input-group-text">
                <CIcon icon="cilHouse" class="text-info" />
              </span>
              <CFormSelect v-model="sub_type" :disabled="!type">
                <option value="">
                  {{ type ? 'Choose Sub Type...' : 'Select Property Type First' }}
                </option>

                <option v-for="item in propertySubTypes[type] || []" :key="item" :value="item">
                  {{ formatSubType(item) }}
                </option>
              </CFormSelect>
            </div>
          </CCol>
        </div>

        <FindAddress inputLabel="Find Client Property" inputPlaceHolder="Search property address on map"
          inputId="findClientProperty" />

        <div class="row g-3 mt-0">
          <CCol md="6">
            <CFormLabel :for="client_id">Client</CFormLabel>
            <div class="input-group">
              <span class="input-group-text">
                <CIcon icon="cilUser" class="text-info" />
              </span>
              <CFormSelect v-model="client_id" @blur="clientMeta.touched = true; clientValidate()">
                <option value="">Choose...</option>
                <option :value="client.id" v-for="(client, idx) in clientsData?.data" :key="idx">{{client.name}}
                </option>

              </CFormSelect>
            </div>

            <div class="flex form-field-error d-inline-block mt-2" v-if="clientMeta.touched && clientError">
              <span>* {{ clientError }}</span>
            </div>
          </CCol>
          <CCol md="6">
            <CFormLabel :for="branch_id">Branch</CFormLabel>
            <div class="input-group">
              <span class="input-group-text">
                <CIcon icon="cibTreehouse" class="text-info" />
              </span>
              <CFormSelect v-model="branch_id" @blur="branchMeta.touched = true; branchValidate()">
                <option value="">Choose Branch...</option>
                <option :value="branch.id" v-for="(branch, idx) in branchesData?.data" :key="idx">{{branch.name}}
                </option>

              </CFormSelect>
            </div>
            <div class="flex form-field-error d-inline-block mt-2" v-if="branchMeta.touched && branchError">
              <span>* {{ branchError }}</span>
            </div>
          </CCol>
          <CCol md="12">
            <CFormLabel :for="reference">Reference</CFormLabel>
            <div class="input-group">
              <span class="input-group-text">
                <CIcon icon="cilColorBorder" class="text-info" />
              </span>
              <CFormInput placeholder="Add property #023123" v-model="reference"
                @blur="referenceMeta.touched = true; referenceValidate()" />
            </div>
            <div class="flex form-field-error d-inline-block mt-2" v-if="referenceMeta.touched && referenceError">
              <span>* {{ referenceError }}</span>
            </div>
          </CCol>

          <CCol md="12">
            <CFormLabel :for="notes">Additional Notes</CFormLabel>
            <div class="input-group">
              <span class="input-group-text">
                <CIcon icon="cilShortText" class="text-info" />
              </span>
              <CFormTextarea placeholder="Add additional information..." rows="4" v-model="notes"
                @blur="notesMeta.touched = true; notesValidate()"></CFormTextarea>
            </div>

            <div class="flex form-field-error d-inline-block mt-2" v-if="notesMeta.touched && notesError">
              <span>* {{ notesError }}</span>
            </div>
          </CCol>
        </div>

        <CCol xs="12" class="form-buttons-row">
          <CButton color="info" class="text-white mt-3 fs-8 btn-hover-primary" type="submit">
            <CIcon icon="cilHouse" v-if="!btnLoading" />
            <ButtonSpinner v-if="btnLoading" size="small" bgColor="#000000" /> {{ btnLoading ? 'Updating...' : 'Update Property' }}
          </CButton>
          <CButton color="danger" class="text-white mt-3 fs-8 ms-2 btn-hover-secondary delete-form-btn" type="button"
            @click="handleShowDeleteModal">
            <CIcon icon="cilClearAll" /> Delete Property
          </CButton>
        </CCol>
      </CForm>
    </CRow>
  </div>
  <DeleteWarningModal v-model:visibility="showDeleteModal" :btnLoading="deleteBtnLoading"
    @confirmedDelete="handleDelete" />
</template>

<script setup lang="ts">
  import { ref, reactive, onBeforeMount, watch, computed } from 'vue'
  import { useForm, useField } from 'vee-validate'
  import * as yup from 'yup'
  import { toTypedSchema } from '@vee-validate/yup'
  import { useRoute, useRouter } from 'vue-router'
  import FindAddress from '@/components/General/FindAddress.vue'
  import PageBodyHeader from '@/components/General/PageBodyHeader.vue'
  import { ButtonSpinner } from '@/components/General/Spinner.vue'
  import { FullPageSpinnerLoader } from '@/components/General/Loader.vue'
  import DeleteWarningModal from '@/components/Modals/DeleteWarningModal.vue'
  import UpdatePropertySkeleton from '@/components/Skeletons/Properties/UpdatePropertySkeleton.vue'
  import { toastNotifications } from '@/composables/toastNotifications'
  import { getProperty, updateProperty, getInspectorClients, getInspectorBranches, deleteProperty } from '@/services/api'
  import { useApi } from '@/composables/useApi'

  const pageHeading = ref('');
  const pageDescription = ref('')
  const showDeleteModal = ref(false)
  const deleteBtnLoading = ref(false)

  const route = useRoute()
  const router = useRouter()
  const propertyId = route.params.id
  const { showToast } = toastNotifications()

  const { loading: loading1, data: propertyData, execute: execute1 } = useApi(getProperty, false)
  const { loading: loading2, data: clientsData, execute: execute2 } = useApi(getInspectorClients, false)
  const { loading: loading3, data: branchesData, execute: execute3 } = useApi(getInspectorBranches, false)
  const { loading: btnLoading, execute } = useApi(updateProperty, false)
  const { execute: execute4 } = useApi(deleteProperty, false)

  const loaders = [
    loading1,
    loading2,
    loading3
  ]

  const pageLoading = computed(() =>
    loaders.some(loader => loader.value)
  )

  onBeforeMount(async () => {
    await Promise.all([
      execute1({ pathParams: [propertyId] }),
      execute2({ queryParameters: { paginate: false } }),
      execute3({ queryParameters: { paginate: false } })
    ])
    setupPageFieldsData();
  })

  const propertySubTypes = {
    residential: [
      'single_family',
      'townhouse',
      'condo',
      'apartment',
      'manufactured_home',
      'mobile_home',
    ],

    commercial: [
      'office',
      'retail_store',
      'restaurant',
      'shopping_center',
      'gas_station',
    ],

    multifamily: [
      'duplex',
      'triplex',
      'fourplex',
      'apartment_building',
    ],

    industrial: [
      'warehouse',
      'factory',
      'manufacturing_facility',
      'distribution_center',
    ],

    mixed_use: [
      'residential_commercial',
      'retail_office',
    ],

    agricultural: [
      'farm',
      'ranch',
      'barn',
      'agricultural_land',
    ],

    hospitality: [
      'hotel',
      'motel',
      'resort',
      'guest_house',
    ],

    healthcare: [
      'hospital',
      'clinic',
      'medical_office',
      'nursing_home',
    ],

    educational: [
      'school',
      'college',
      'university',
      'daycare',
    ],

    institutional: [
      'government_building',
      'religious_building',
      'community_center',
    ],

    vacant_land: [
      'residential_land',
      'commercial_land',
      'industrial_land',
    ],

    other: [
      'other',
    ],
  }

  const propertyTypes = [
    { value: 'residential', label: 'Residential' },
    { value: 'commercial', label: 'Commercial' },
    { value: 'multifamily', label: 'Multi-Family' },
    { value: 'industrial', label: 'Industrial' },
    { value: 'mixed_use', label: 'Mixed Use' },
    { value: 'agricultural', label: 'Agricultural' },
    { value: 'hospitality', label: 'Hospitality' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'educational', label: 'Educational' },
    { value: 'institutional', label: 'Institutional' },
    { value: 'vacant_land', label: 'Vacant Land' },
    { value: 'other', label: 'Other' },
  ]

  function formatSubType(value) {
    return value
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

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
    findClientProperty: yup
      .string()
      .max(150, 'Must be 150 characters long'),
    address: yup
      .string()
      .required('Must add address.')
      .min(5, 'Must be atleast 5 characters long')
      .max(100, 'Must be 100 characters long'),
    address_2: yup
      .string()
      .max(100, 'Must be 100 characters long')
      .notRequired(),
    city: yup
      .string()
      .required('Must add city.')
      .min(2, 'Must be atleast 2 characters long')
      .max(50, 'Must be 50 characters long'),
    state: yup
      .string()
      .max(50, 'Must be 50 characters long')
      .notRequired(),
    postal_code: yup
      .string()
      .required('Must add zip code.')
      .when('country', (country, schema) => {
        const regex = postalCodePatterns[country]
        return regex
          ? schema.matches(regex, `ZIP code must be valid for ${country}`)
          : schema
      }),
    country: yup
      .string()
      .required('Must select country.'),
    name: yup
      .string()
      .max(100, 'Must be 100 characters long')
      .required('Name is required.'),
    type: yup
      .string()
      .required('Type is required.'),
    sub_type: yup
      .string()
      .nullable()
      .notRequired(),
    client_id: yup
      .string()
      .notRequired(),
    branch_id: yup
      .string()
      .notRequired(),
    reference: yup
      .string()
      .max(100, 'Must be 100 characters long')
      .notRequired(),
    notes: yup
      .string()
      .max(500, 'Must be 500 characters long')
      .notRequired(),
  }))

  const { handleSubmit, isSubmitting, setFieldValue } = useForm({
    validationSchema: schema
  })

  const {
    value: client_id,
    errorMessage: clientError,
    validate: clientValidate,
    meta: clientMeta
  } = useField('client_id');

  const {
    value: branch_id,
    errorMessage: branchError,
    validate: branchValidate,
    meta: branchMeta
  } = useField('branch_id');

  const {
    value: name,
    errorMessage: nameError,
    validate: nameValidate,
    meta: nameMeta
  } = useField('name');

  const {
    value: type,
    errorMessage: typeError,
    validate: typeValidate,
    meta: typeMeta
  } = useField('type');

  const {
    value: sub_type,
    errorMessage: subTypeError,
    validate: subTypeValidate,
    meta: subTypeMeta
  } = useField('sub_type');

  const {
    value: reference,
    errorMessage: referenceError,
    validate: referenceValidate,
    meta: referenceMeta
  } = useField('reference');

  const {
    value: notes,
    errorMessage: notesError,
    validate: notesValidate,
    meta: notesMeta
  } = useField('notes');

  watch(type, (newType) => {
    const availableSubTypes = propertySubTypes[newType] || []

    if (!availableSubTypes.includes(sub_type.value)) {
      sub_type.value = ''
    }
  })

  function setupPageFieldsData() {
    // set page heading data
    pageHeading.value = propertyData.value.name
    pageDescription.value = [propertyData.value.address, propertyData.value.address_2, propertyData.value.city, propertyData.value.state, propertyData.value.postal_code]
      .filter(Boolean)
      .join(', ')

    // set form data
    setFieldValue('address', propertyData.value.address)
    setFieldValue('address_2', propertyData.value.address_2)
    setFieldValue('city', propertyData.value.city)
    setFieldValue('state', propertyData.value.state)
    setFieldValue('postal_code', propertyData.value.postal_code)
    setFieldValue('country', propertyData.value.country)
    setFieldValue('name', propertyData.value.name)
    setFieldValue('type', propertyData.value.type)
    setFieldValue('sub_type', propertyData.value.sub_type || '')
    setFieldValue('client_id', propertyData.value.client_id)
    setFieldValue('branch_id', propertyData.value.branch_id)
    setFieldValue('reference', propertyData.value.reference)
    setFieldValue('notes', propertyData.value.notes)
  }

  function handleShowDeleteModal() {
    showDeleteModal.value = true
  }

  const submitUpdateProperty = handleSubmit(async (formData) => {
    console.log(formData)
    const response = await execute({ pathParams: [propertyId], payload: formData })

    if (response.success === true) {
      showToast('success', 'Property updated successfully!')
    }
  })

  async function handleDelete() {
    deleteBtnLoading.value = true
    const response = await execute4({ pathParams: [propertyId] })

    if (response.success === true) {
      showToast('success', 'Property deleted successfully!')
      router.push({ name: 'inspector.properties' })
    } else {
      deleteBtnLoading.value = false
      showDeleteModal.value = false
      showToast('error', 'Oops! Something went wrong!')
    }
  }
</script>

<style scoped>
  .update-property-form-container form {
    width: 75%;
  }

  @media (max-width: 480px) {
    .update-property-form-container form {
      width: 100%;
    }

    .update-property-form-container form .delete-form-btn {
      margin-left: 0px !important;
      margin-top: 10px !important;
    }

    .update-property-form-container form .form-buttons-row {
      display: flex;
      flex-direction: column;
    }
  }
</style>