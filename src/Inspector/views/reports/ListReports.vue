<template>
  <!---- Reports Listing Skeleton ---->
  <PageHeaderSkeleton v-if="loading" />
  <SearchFiltersSkeleton v-if="loading" />
  <DataTableSkeleton v-if="loading" />

  <!---- Real Content ---->
  <div v-else class="datatable-container">
    <div class="datatable-header-top row align-items-center justify-between">
      <div class="page-heading col-md-6">
        <h2>Reports</h2>
        <p>Full control and manage all your Reports in one place</p>
      </div>
      <div class="text-end pb-4 col-md-6 btns-row">
        <CButton class="px-4 self-bg-primary self-color-tertiary fs-8 btn-hover-primary" @click="visibleAddReport()">
          <CIcon icon="cil-plus" /> Add New Report
        </CButton>
        <CButton class="ms-2 px-4 self-bg-light-dark self-color-tertiary fs-8 btn-hover-secondary refresh-btn"
          @click="refreshDT">
          <CIcon icon="cil-reload" v-if="!btnLoading" />
          <ButtonSpinner v-if="btnLoading" size="small" bgColor="#000000" /> {{ btnLoading ? 'Refreshing...' : 'Refresh'
          }}
        </CButton>
      </div>
    </div>

    <div class="px-3 mb-4 mt-3 datatable-header-search">
      <CForm class="row align-items-center justify-between" @submit.prevent="searchByColumnName">
        <div class="col-md-9">
          <div class="d-flex search-columns-inputs gap-4 mt-0">
            <CCol md="7">
              <CFormLabel :for="searchByColumn" class="text-start mb-1 form-label-required">Search Report</CFormLabel>
              <CInputGroup class="mb-3">
                <CInputGroupText>
                  <CIcon icon="cil-user" />
                </CInputGroupText>
                <CFormInput placeholder="First Report..." type="text" v-model="searchByColumn"
                  @blur="searchByColumnMeta.touched = true; searchByColumnValidate()" />
              </CInputGroup>
              <div class="form-field-error d-inline-block mt-0 mx-2 w-auto"
                v-if="searchByColumnMeta.touched && searchByColumnError">
                <span>* {{ searchByColumnError }}</span>
              </div>
            </CCol>
            <CCol md="5">
              <CFormLabel :for="columnName" class="text-start mb-1 form-label-required">Search by Column name
              </CFormLabel>
              <CInputGroup class="mb-3">
                <CInputGroupText>
                  <CIcon icon="cil-user" />
                </CInputGroupText>
                <CFormSelect v-model="columnName" @blur="columnNameMeta.touched = true; columnNameValidate()">
                  <option value="">Choose...</option>
                  <option value="title">Title</option>
                  <option value="property.name">Property Name</option>
                </CFormSelect>
              </CInputGroup>
              <div class="form-field-error d-inline-block mt-0 mx-2 w-auto"
                v-if="columnNameMeta.touched && columnNameError">
                <span>* {{ columnNameError }}</span>
              </div>
            </CCol>
          </div>
        </div>
        <div class="text-end col-md-3 search-btn">
          <CButton class="px-4 self-bg-light-dark self-color-tertiary fs-8 btn-hover-secondary" type="submit">
            <CIcon icon="cil-zoom" v-if="!btnLoading1" />
            <ButtonSpinner v-if="btnLoading1" size="small" bgColor="#000000" /> {{ btnLoading1 ? 'Searching...' :
            'Search Report' }}
          </CButton>
        </div>
      </CForm>
    </div>
    <DataTable :value="reports" :paginator="true" :rows="perPage" dataKey="id" :lazy="true" :loading="loading"
      @page="loadLazyReports($event)" :totalRecords="totalRecords" tableStyle="min-width: 50rem" ref="dt">
      <template
        #paginatorcontainer="{ first, last, pageCount, page, prevPageCallback, nextPageCallback, totalRecords }">
        <div class="row items-center gap-4 py-1 px-2 justify-content-between"></div>
        <div class="row align-items-baseline gap-2 py-0 px-2 justify-content-between">
          <CButton @click="prevPageCallback" :disabled="page === 0" id="pagination-item-prev"
            class="px-4 self-bg-light-dark self-color-tertiary fs-6">
            <CIcon icon="cilCaretLeft" />Prev
          </CButton>
          <div class="text-color font-medium" id="pagination-item-data">
            <span class="hidden sm:block">Showing {{ first }} to {{ last }} of {{ totalRecords }}</span>
          </div>
          <CButton @click="nextPageCallback" :disabled="page === pageCount - 1" id="pagination-item-next"
            class="px-4 self-bg-light-dark self-color-tertiary fs-6">Next
            <CIcon icon="cilCaretRight" />
          </CButton>
        </div>
      </template>
      <Column header="#" headerStyle="width:3rem" style="height: 44px">
        <template #body="slotProps">
          {{ slotProps.index + 1 }}
        </template>
      </Column>
      <Column field="title" header="Title" style="height: 44px"></Column>
      <Column field="property.name" header="Property Name" style="height: 44px"></Column>
      <Column field="report_date" header="Report Date" style="height: 44px"></Column>
      <Column header="Report type" style="height: 44px">
        <template #body="{ data }">
          {{
          data.type == 'inspection' ? 'Inspection' :
          data.type == 'inventory' ? 'Inventory' :
          data.type == 'check-out' ? 'Check out' :
          data.type == 'check-in' ? 'Check In' : 'N/A'
          }}
        </template>
      </Column>
      <Column header="Report Status" style="height: 44px">
        <template #body="{ data }">
          <span class="badge" :class="statusConfig[data.status]?.class || 'bg-secondary'">
            {{ statusConfig[data.status]?.label || 'N/A' }}
          </span>
        </template>
      </Column>
      <Column header="Action" style="height: 44px">
        <template #body="{ data }">
          <div class="d-flex gap-1">
            <span class="badge bg-dark form-record-edit-btn" @click="handleShowUpdate(data.id)">
              <CIcon icon="cil-pen" />
            </span>
            <span class="badge bg-dark form-record-edit-btn" @click="handleManageReport(data.id)">
              <CIcon icon="cil-magnifying-glass" />
            </span>
            <span class="badge bg-danger form-record-delete-btn" @click="handleShowDeleteModal(data.id)">
              <CIcon icon="cil-x" />
            </span>
          </div>
        </template>
      </Column>
    </DataTable>
  </div>
  <CreateReport v-model:visibility="showAddReport" @report-created="handleReportCreated" />
  <UpdateReport v-model:visibility="showUpdateReport" :reportId="selectedReport" @report-updated="handleReportUpdated" />
  <DeleteWarningModal v-model:visibility="showDeleteModal" :btnLoading="deleteBtnLoading"
    @confirmedDelete="handleDeleteReport" />
</template>

<script setup>
  import { ref, onBeforeMount, watch } from 'vue';
  import DataTable from 'primevue/datatable'
  import Column from 'primevue/column'
  import { useForm, useField } from 'vee-validate'
  import * as yup from 'yup'
  import { toTypedSchema } from '@vee-validate/yup'
  import { useApi } from '@/composables/useApi'
  import CreateReport from '@/components/Modals/CreateReport.vue'
  import UpdateReport from '@/components/Modals/UpdateReport.vue'
  import DeleteWarningModal from '@/components/Modals/DeleteWarningModal.vue'
  import { toastNotifications } from '@/composables/toastNotifications'
  import PageHeaderSkeleton from '@/components/Skeletons/Common/PageHeaderSkeleton.vue'
  import SearchFiltersSkeleton from '@/components/Skeletons/Common/SearchFiltersSkeleton.vue'
  import DataTableSkeleton from '@/components/Skeletons/Common/DataTableSkeleton.vue'
  import { getReports, deleteReport } from '@/services/api'
  import { useRouter } from 'vue-router'
  import { ButtonSpinner } from '@/components/General/Spinner.vue'

  const perPage = ref(20)
  const totalRecords = ref(0)
  const reports = ref([])
  const btnLoading = ref(false)
  const btnLoading1 = ref(false)
  const showAddReport = ref(false)
  const showDeleteModal = ref(false)
  const showUpdateReport = ref(false)
  const selectedReport = ref(null)
  const deleteBtnLoading = ref(false)
  const deleteReportId = ref(null)
  const { showToast } = toastNotifications()
  const router = useRouter()

  const schema = toTypedSchema(yup.object({
    searchByColumn: yup
      .string()
      .required('Search query required'),
    columnName: yup
      .string()
      .required('Select Column Name'),
  }))

  const { handleSubmit, isSubmitting, resetForm } = useForm({
    validationSchema: schema
  })

  const {
    value: searchByColumn,
    errorMessage: searchByColumnError,
    validate: searchByColumnValidate,
    meta: searchByColumnMeta
  } = useField('searchByColumn');

  const {
    value: columnName,
    errorMessage: columnNameError,
    validate: columnNameValidate,
    meta: columnNameMeta
  } = useField('columnName');

  const { loading, data, execute } = useApi(getReports, false)
  const { execute: execute1 } = useApi(deleteReport, false)

  onBeforeMount(async () => {
    await loadLazyReports({ first: 0, rows: perPage.value })
  })

  async function loadLazyReports(event, queryParams = {}) {
    const { first, rows } = event;
    const currentPage = first / rows + 1;

    const queryParameters = { page: currentPage, perPage: rows }
    Object.assign(queryParameters, queryParams) // adding extra query params

    const response = await execute({ queryParameters: queryParameters })

    reports.value = response.data.data
    totalRecords.value = response.data.meta.total
  }

  const searchByColumnName = handleSubmit(async (formData) => {
    btnLoading1.value = true
    await loadLazyReports(
      { first: 0, rows: perPage.value },    // event reset to default
      { columnQuery: formData.searchByColumn, columnName: formData.columnName }  // query params
    )
    btnLoading1.value = false
  })

  async function refreshDT() {
    btnLoading.value = true
    resetForm()
    await loadLazyReports(
      { first: 0, rows: perPage.value }
    )
    btnLoading.value = false
  }

  const statusConfig = {
    draft: {
      label: 'Draft',
      class: 'bg-secondary'
    },
    in_progress: {
      label: 'In Progress',
      class: 'bg-info'
    },
    waiting_for_signature: {
      label: 'Waiting for Signature',
      class: 'bg-warning text-dark'
    },
    completed: {
      label: 'Completed',
      class: 'bg-success'
    },
    cancelled: {
      label: 'Cancelled',
      class: 'bg-danger'
    }
  }

  function showAreas(data) {
    return data.map(area => area.name).join(', ');
  }

  function visibleAddReport() {
    showAddReport.value = true
  }

  function handleReportCreated(newReport) {
    if (!newReport) return

    // Add the newly created report at the beginning.
    reports.value.unshift(newReport)

    totalRecords.value++

    // Keep only the current page size.
    if (reports.value.length > perPage.value) {
      reports.value.pop()
    }
  }

  function handleReportUpdated(updatedReport) {
    if (!updatedReport) return

    const index = reports.value.findIndex(
      report => report.id === updatedReport.id
    )

    if (index !== -1) {
      reports.value[index] = {
        ...reports.value[index],
        ...updatedReport
      }
    }

    selectedReport.value = null
  }

  function handleShowDeleteModal(reportId) {
    deleteReportId.value = reportId
    showDeleteModal.value = true
  }

  function handleManageReport(reportId) {
    router.push({ name: 'inspector.reports.view', params: { id: reportId } })
  }

  function handleShowUpdate(reportId) {
    selectedReport.value = reportId
    showUpdateReport.value = true
  }

  async function handleDeleteReport() {
    deleteBtnLoading.value = true
    const response = await execute1({ pathParams: [deleteReportId.value] })

    if (response.success === true) {
      reports.value = reports.value.filter(report => report.id !== deleteReportId.value)

      totalRecords.value = Math.max(0, totalRecords.value - 1)

      // If the current page becomes empty, load the previous page.
      if (reports.value.length === 0 && totalRecords.value > 0) {
        await loadLazyReports({
          first: Math.max(0, Math.ceil(totalRecords.value / perPage.value) - 1) * perPage.value,
          rows: perPage.value
        })
      }

      showToast('success', 'Report deleted successfully!')

      showDeleteModal.value = false
      deleteReportId.value = null
      deleteBtnLoading.value = false
    } else {
      deleteReportId.value = null
      deleteBtnLoading.value = false
      showToast('error', 'Oops! Something went wrong!')
    }
  }
</script>