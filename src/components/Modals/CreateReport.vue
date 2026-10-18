<template>
    <CModal alignment="center" scrollable :visible="visibility" backdrop="static" :keyboard="false" size="lg">
        <CButton color="light" class="modal-close-btn" @click="closeModal" aria-label="Close">
            <CIcon icon="cilX" />
        </CButton>
        <CModalBody>
            <CForm class="row g-2 mt-0" @submit.prevent="newReport">
                <CCol xs="12">
                    <h2 class="mt-3 fw-bold mb-0 text-center">New Report</h2>
                    <p class="text-body-secondary text-center my-1 mb-4 w-75 mx-auto">Add new report for any property
                    </p>
                    <CCol xs="10" class="mx-auto mt-2">
                        <CFormLabel :for="title" class="text-start mb-2 form-label-required">Title</CFormLabel>
                        <CInputGroup class="mb-3">
                            <CInputGroupText>
                                <CIcon icon="cil-text" />
                            </CInputGroupText>
                            <CFormInput placeholder="First Report For Western Side Property..." type="text"
                                v-model="title" @blur="titleMeta.touched = true; titleValidate()" />
                        </CInputGroup>
                        <div class="form-field-error d-inline-block mt-0 mx-2 w-auto"
                            v-if="titleMeta.touched && titleError">
                            <span>* {{ titleError }}</span>
                        </div>
                    </CCol>
                    <CCol xs="10" class="mx-auto mt-2">
                        <CFormLabel :for="property_id" class="text-start mb-2 form-label-required">Property</CFormLabel>
                        <CInputGroup class="mb-3">
                            <CInputGroupText>
                                <CIcon icon="cil-house" />
                            </CInputGroupText>
                            <CFormSelect v-model="property_id" @blur="propertyMeta.touched = true; propertyValidate()">
                                <option value="">Choose ...</option>
                                <option :value="property_item.id" v-for="(property_item, idx) in properties" :key="idx">
                                    {{property_item.name}}</option>
                            </CFormSelect>
                        </CInputGroup>
                        <div class="form-field-error d-inline-block mt-0 mx-2 w-auto"
                            v-if="propertyMeta.touched && propertyError">
                            <span>* {{ propertyError }}</span>
                        </div>
                    </CCol>
                    <CRow class="col-10 mx-auto justify-content-between">
                        <CCol xs="6" class="mx-auto mt-2 ps-0">
                            <CFormLabel :for="type" class="text-start mb-2 form-label-required">Report Type</CFormLabel>
                            <CInputGroup class="mb-3">
                                <CInputGroupText>
                                    <CIcon icon="cil-tag" />
                                </CInputGroupText>
                                <CFormSelect v-model="type" @blur="typeMeta.touched = true; typeValidate()">
                                    <option value="">Choose ...</option>
                                    <option v-for="item in inspectionTypes" :key="item.value" :value="item.value">
                                        {{ item.label }}
                                    </option>
                                </CFormSelect>
                            </CInputGroup>
                            <div class="form-field-error d-inline-block mt-0 mx-2 w-auto"
                                v-if="typeMeta.touched && typeError">
                                <span>* {{ typeError }}</span>
                            </div>
                        </CCol>
                        <CCol xs="6" class="mx-auto mt-2 pe-0">
                            <CFormLabel :for="template_id" class="text-start mb-2 form-label-required">Report Template
                            </CFormLabel>
                            <CInputGroup class="mb-3">
                                <CInputGroupText>
                                    <CIcon icon="cil-layers" />
                                </CInputGroupText>
                                <CFormSelect v-model="template_id"
                                    @blur="templateMeta.touched = true; templateValidate()">
                                    <option value="">Choose ...</option>
                                    <option :value="item.id" v-for="(item, idx) in templates">{{ item.name }}</option>
                                </CFormSelect>
                            </CInputGroup>
                            <div class="form-field-error d-inline-block mt-0 mx-2 w-auto"
                                v-if="templateMeta.touched && templateError">
                                <span>* {{ templateError }}</span>
                            </div>
                        </CCol>
                    </CRow>
                    <CCol xs="10" class="mx-auto mt-2">
                        <CFormLabel :for="report_date" class="text-start mb-2 form-label-required">Report Date
                        </CFormLabel>
                        <CInputGroup class="mb-3">
                            <CInputGroupText>
                                <CIcon icon="cil-calendar" />
                            </CInputGroupText>
                            <Datepicker class="form-control p-0 border-0" placeholder="Select your report date"
                                :enable-time-picker="false" :hide-input-icon="true" :min-date="new Date(2024, 1, 1)"
                                v-model="report_date" @blur="reportDateMeta.touched = true; reportDateValidate()" />
                        </CInputGroup>
                        <div class="form-field-error d-inline-block mt-0 mx-2 w-auto"
                            v-if="reportDateMeta.touched && reportDateError">
                            <span>* {{ reportDateError }}</span>
                        </div>
                    </CCol>

                    <CCol xs="10" class="mx-auto mt-2">
                        <CFormLabel :for="occupancy_status" class="text-start mb-2">
                            Property Occupancy Status
                        </CFormLabel>
                    
                        <CInputGroup class="mb-3">
                            <CInputGroupText>
                                <CIcon icon="cil-house" />
                            </CInputGroupText>
                    
                            <CFormSelect v-model="occupancy_status">
                                <option value="">Choose ...</option>
                                <option value="vacant">Vacant</option>
                                <option value="owner-occupied">Owner Occupied</option>
                                <option value="tenant-occupied">Tenant Occupied</option>
                                <option value="under-construction">Under Construction</option>
                                <option value="unknown">Unknown</option>
                            </CFormSelect>
                        </CInputGroup>
                        <div class="form-field-error d-inline-block mt-0 mx-2 w-auto"
                            v-if="occupancyStatusMeta.touched && occupancyStatusError">
                            <span>* {{ occupancyStatusError }}</span>
                        </div>
                    </CCol>
                    
                    <CCol xs="10" class="mx-auto mt-2">
                        <CFormLabel :for="access_instructions" class="text-start mb-2">
                            Access Instructions
                        </CFormLabel>
                    
                        <CFormTextarea v-model="access_instructions" placeholder="Enter property access instructions..." rows="2" />
                        <div class="form-field-error d-inline-block mt-0 mx-2 w-auto"
                            v-if="accessInstructionsMeta.touched && accessInstructionsError">
                            <span>* {{ accessInstructionsError }}</span>
                        </div>
                    </CCol>
                    
                    <CCol xs="10" class="mx-auto mt-3">
                        <CFormLabel :for="key_location" class="text-start mb-2">
                            Location of Keys
                        </CFormLabel>
                    
                        <CFormInput v-model="key_location" placeholder="e.g. Kitchen drawer, lockbox, front desk..." />
                        <div class="form-field-error d-inline-block mt-0 mx-2 w-auto" v-if="keyLocationMeta.touched && keyLocationError">
                            <span>* {{ keyLocationError }}</span>
                        </div>
                    </CCol>
                    
                    <CCol xs="10" class="mx-auto mt-3">
                        <CFormLabel :for="key_return_instructions" class="text-start mb-2">
                            Key Return Instructions
                        </CFormLabel>
                    
                        <CFormTextarea v-model="key_return_instructions" placeholder="Enter key return instructions..." rows="2" />
                        <div class="form-field-error d-inline-block mt-0 mx-2 w-auto"
                            v-if="keyReturnInstructionsMeta.touched && keyReturnInstructionsError">
                            <span>* {{ keyReturnInstructionsError }}</span>
                        </div>
                    </CCol>
                    
                    <CRow class="col-10 mx-auto justify-content-between">
                        <CCol xs="6" class="mt-3 ps-0">
                            <CFormLabel :for="scheduled_date" class="text-start mb-2">
                                Scheduled Inspection Date
                            </CFormLabel>
                    
                            <CInputGroup class="mb-3">
                                <CInputGroupText><CIcon icon="cil-calendar" /></CInputGroupText>
                    
                                <Datepicker class="form-control p-0 border-0" placeholder="Select date" :enable-time-picker="false"
                                    :hide-input-icon="true" v-model="scheduled_date" />
                            </CInputGroup>
                            <div class="form-field-error d-inline-block mt-0 mx-2 w-auto" v-if="scheduledDateMeta.touched && scheduledDateError">
                                <span>* {{ scheduledDateError }}</span>
                            </div>
                        </CCol>
                    
                        <CCol xs="6" class="mt-3 pe-0">
                            <CFormLabel :for="scheduled_time" class="text-start mb-2">
                                Scheduled Start Time
                            </CFormLabel>
                    
                            <CInputGroup class="mb-3">
                                <CInputGroupText>
                                    <CIcon icon="cil-calendar" />
                                </CInputGroupText>
                    
                                <CFormInput v-model="scheduled_time" type="time" />
                            </CInputGroup>
                            <div class="form-field-error d-inline-block mt-0 mx-2 w-auto" v-if="scheduledTimeMeta.touched && scheduledTimeError">
                                <span>* {{ scheduledTimeError }}</span>
                            </div>
                        </CCol>
                    </CRow>
                    
                    <CCol xs="10" class="mx-auto mt-3">
                        <CFormLabel :for="special_instructions" class="text-start mb-2">
                            Special Instructions
                        </CFormLabel>
                    
                        <CFormTextarea v-model="special_instructions" placeholder="Any additional instructions or important information..."
                            rows="3" />
                        <div class="form-field-error d-inline-block mt-0 mx-2 w-auto"
                            v-if="specialInstructionsMeta.touched && specialInstructionsError">
                            <span>* {{ specialInstructionsError }}</span>
                        </div>
                    </CCol>
                </CCol>
                <div class="d-grid mt-3 mb-3">
                    <CButton color="primary" class="px-4 py-2 self-button w-75 mx-auto mt-1 btn-hover-primary" type="submit"
                        :disabled="btnLoading">
                        <CIcon icon="cilUserPlus" v-if="!btnLoading" />
                        <ButtonSpinner v-if="btnLoading" size="small" bgColor="#000000" /> {{ btnLoading ? 'Creating...'
                        : 'Create Report' }}
                    </CButton>
                    <CButton color="danger" class="px-4 py-2 text-white w-75 mx-auto mt-2 btn-hover-secondary" @click="closeModal">
                        <CIcon icon="cilX" /> Close
                    </CButton>
                </div>
            </CForm>
        </CModalBody>
    </CModal>
</template>

<script setup>
    import { ref, onBeforeMount, watch } from 'vue'
    import { useForm, useField } from 'vee-validate'
    import * as yup from 'yup'
    import { toTypedSchema } from '@vee-validate/yup'
    import { addReport, getProperties, getTemplates } from '@/services/api'
    import { useApi } from '@/composables/useApi'
    import { ButtonSpinner } from '@/components/General/Spinner.vue'
    import { toastNotifications } from '@/composables/toastNotifications'
    import Datepicker from '@vuepic/vue-datepicker'
    import '@vuepic/vue-datepicker/dist/main.css'
    import dateTimeToDateISO from '@/utils/datetimeFormatter'
    import { useRouter, useRoute } from 'vue-router'

    const props = defineProps({
        visibility: Boolean
    })
    const router = useRouter()
    const route = useRoute()

    const { showToast } = toastNotifications()

    const { data: properties, execute } = useApi(getProperties, false)
    const { loading: btnLoading, execute: execute1 } = useApi(addReport, false)
    const { data: templates, execute: execute2 } = useApi(getTemplates, false)

    const inspectionTypes = [
        { value: 'inspection', label: 'General / Custom Inspection' },
        { value: 'check-in', label: 'Check-In Inspection' },
        { value: 'inventory', label: 'Inventory' },
        { value: 're-inspection', label: 'Re-Inspection' },
        { value: 'check-out', label: 'Check-Out Inspection' },
        { value: 'property-damage-report', label: 'Property Damage Report' },
        { value: 'property-showing-report', label: 'Property Showing Report' },
        { value: 'commercial-property-inspection', label: 'Commercial Property Inspection' },
        { value: 'general-home-inspection', label: 'General Home Inspection' },
        { value: 'pre-purchase-inspection', label: 'Pre-Purchase Inspection' },
        { value: 'pre-listing-inspection', label: 'Pre-Listing Inspection' },
        { value: 'final-walkthrough', label: 'Final Walkthrough' },
        { value: 'buyer-walkthrough', label: 'Buyer Walkthrough' },
        { value: 'listing-condition-report', label: 'Listing Condition Report' },
        { value: 'new-construction-inspection', label: 'New Construction Inspection' },
        { value: 'pre-drywall-inspection', label: 'Pre-Drywall Inspection' },
        { value: 'phase-inspection', label: 'Phase Inspection' },
        { value: '11-month-warranty-inspection', label: '11-Month Warranty Inspection' },
        { value: 'roof-inspection', label: 'Roof Inspection' },
        { value: 'foundation-inspection', label: 'Foundation Inspection' },
        { value: 'termite-wdo-inspection', label: 'Termite / WDO Inspection' },
        { value: 'sewer-scope-inspection', label: 'Sewer Scope Inspection' },
        { value: 'radon-testing', label: 'Radon Testing' },
        { value: 'mold-inspection', label: 'Mold Inspection' },
    ]

    const schema = toTypedSchema(yup.object({
        title: yup
            .string()
            .max(150, 'Max 150 characters allowed')
            .required('Title is required'),
        property_id: yup
            .number()
            .typeError('Property must be a number')
            .integer('Property must be an integer')
            .required('Property is required'),
        type: yup
            .string()
            .required('Type is required'),
        report_date: yup
            .date()
            .typeError('Date must be valid')
            .required('Date is required'),
        template_id: yup
            .number()
            .typeError('Template must be a number')
            .integer('Template must be an integer')
            .required('Template is required'),
        occupancy_status: yup
            .string()
            .nullable(),
        access_instructions: yup
            .string()
            .nullable(),
        key_location: yup
            .string()
            .nullable(),
        key_return_instructions: yup
            .string()
            .nullable(),
        scheduled_date: yup
            .date()
            .nullable(),
        scheduled_time: yup
            .string()
            .nullable(),
        special_instructions: yup
            .string()
            .nullable(),
    }))

    onBeforeMount(async () => {
        await execute({ queryParameters: { paginate: false } })
        await execute2({ queryParameters: { paginate: false } })
        properties.value = properties.value.data
        templates.value = templates.value.data
    })

    const { handleSubmit, resetForm, isSubmitting } = useForm({
        validationSchema: schema,
        initialValues: {
            title: '',
            property_id: '',
            type: '',
            report_date: '',
            template_id: '',
            occupancy_status: '',
            access_instructions: '',
            key_location: '',
            key_return_instructions: '',
            scheduled_date: null,
            scheduled_time: '',
            special_instructions: '',
        }
    })

    const {
        value: title,
        errorMessage: titleError,
        validate: titleValidate,
        meta: titleMeta
    } = useField('title');

    const {
        value: property_id,
        errorMessage: propertyError,
        validate: propertyValidate,
        meta: propertyMeta
    } = useField('property_id');

    const {
        value: type,
        errorMessage: typeError,
        validate: typeValidate,
        meta: typeMeta
    } = useField('type');

    const {
        value: report_date,
        errorMessage: reportDateError,
        validate: reportDateValidate,
        meta: reportDateMeta
    } = useField('report_date');

    const {
        value: template_id,
        errorMessage: templateError,
        validate: templateValidate,
        meta: templateMeta
    } = useField('template_id');

    const {
        value: occupancy_status,
        errorMessage: occupancyStatusError,
        validate: occupancyStatusValidate,
        meta: occupancyStatusMeta
    } = useField('occupancy_status');

    const {
        value: access_instructions,
        errorMessage: accessInstructionsError,
        validate: accessInstructionsValidate,
        meta: accessInstructionsMeta
    } = useField('access_instructions');

    const {
        value: key_location,
        errorMessage: keyLocationError,
        validate: keyLocationValidate,
        meta: keyLocationMeta
    } = useField('key_location');

    const {
        value: key_return_instructions,
        errorMessage: keyReturnInstructionsError,
        validate: keyReturnInstructionsValidate,
        meta: keyReturnInstructionsMeta
    } = useField('key_return_instructions');

    const {
        value: scheduled_date,
        errorMessage: scheduledDateError,
        validate: scheduledDateValidate,
        meta: scheduledDateMeta
    } = useField('scheduled_date');

    const {
        value: scheduled_time,
        errorMessage: scheduledTimeError,
        validate: scheduledTimeValidate,
        meta: scheduledTimeMeta
    } = useField('scheduled_time');

    const {
        value: special_instructions,
        errorMessage: specialInstructionsError,
        validate: specialInstructionsValidate,
        meta: specialInstructionsMeta
    } = useField('special_instructions');

    const emit = defineEmits(['update:visibility', 'report-created'])

    watch(() => props.visibility, (visible) => {
        if (visible) {
            resetForm()
        }
    })

    const newReport = handleSubmit(async (formData) => {
        formData.report_date = dateTimeToDateISO(formData.report_date)
        if (formData.scheduled_date) {
            formData.scheduled_date = dateTimeToDateISO(formData.scheduled_date);
        } else {
            formData.scheduled_date = null;
        }

        const response = await execute1({ payload: formData })

        if (response.success === true) {
            showToast('success', 'Report created successfully!')
            emit('report-created', response.data)

            closeModal()

            if (route.name !== 'inspector.reports.list') {
                router.push({ name: 'inspector.reports' })
            }
        } else {
            showToast('error', 'Oops! Something went wrong. Failed to create report.')
        }
    })

    function closeModal() {
        resetForm()
        emit('update:visibility', false)
    }
</script>