<template>
  <!---- Skeleton ---->
  <ViewReportSkeleton v-if="pageLoading" />

  <!---- Real ---->
  <div v-else class="view-report-container">
    <div class="wizard-container">
      <!-- Main Wizard Area -->
      <div>
        <h2 v-if="pageHeading" class="page-heading">{{ pageHeading }}</h2>
        <div class="d-flex report-data mt-4">
          <h6 class="report-date text-secondary">
            <CIcon icon="cil-house" /><span class="text-dark"> Property Name - </span>{{ reportData?.property?.name ||
            'N/A' }}
          </h6>
        </div>
        <div class="d-flex report-data mt-4">
          <h6 class="report-date text-secondary">
            <CIcon icon="cil-calendar" /><span class="text-dark"> Report Date - </span>{{ reportData?.report_date ?
            localeAwareLongDateFormat(reportData?.report_date) : 'N/A' }}
          </h6>
          <h6 class="report-type text-secondary">
            <CIcon icon="cil-tag" /><span class="text-dark"> Report Type - </span><span class="text-capitalize">{{
              reportData?.type || 'N/A' }}</span>
          </h6>
        </div>
        <!-- Header with Step Indicators -->
        <div class="wizard-header mt-4">
          <div v-for="(step, i) in steps" :key="step.id" class="step-wrapper">
            <button class="step-btn" :class="{
                active: currentStep === step.id,
                completed: steps.findIndex(s => s.id === currentStep) > i
              }" @click="goToStep(step.id)">
              {{ i + 1 }}
            </button>
            <div class="step-label text-secondary" :class="{ active: currentStep === step.id }">
              {{ step.label }}
            </div>
          </div>
        </div>

        <!-- Content Area -->
        <!-- Todo: Don't allowed to access contacts directly before report generation -->
        <div class="wizard-content">
          <!-- Step 1 -->
          <div v-if="currentStep === 'inspection_area'" class="content-step active">
            <InspectionAreasSkeleton v-if="stepLoading.inspection_area" />
            <InspectionAreas v-else :reportData="reportData" :refreshReportData="refreshReportData" @goToStep="goToStep" />
          </div>
        
          <!-- Step 2 -->
          <div v-if="currentStep === 'checklist'" class="content-step active">
            <ChecklistSkeleton v-if="stepLoading.checklist" />
            <Checklist :reportData="reportData" @goToStep="goToStep" />
          </div>
        
          <!-- Step 3 -->
          <div v-if="currentStep === 'generate'" class="content-step active">
            <GenerateReportSkeleton v-if="stepLoading.generate" />
            <GenerateReport :reportData="reportData" @goToStep="goToStep" />
          </div>
        
          <!-- Step 4 -->
          <div v-if="currentStep === 'download'" class="content-step active">
            <DownloadSkeleton v-if="stepLoading.download" />
            <Download :reportData="reportData" @goToStep="goToStep" />
          </div>
        
          <!-- Step 5 -->
          <div v-if="currentStep === 'contacts'" class="content-step active">
            <ContactsSkeleton v-if="stepLoading.contacts" />
            <Contacts :reportData="reportData" @goToStep="goToStep" />
          </div>
        
          <!-- Step 6 -->
          <div v-if="currentStep === 'finalized'" class="content-step active">
            <FinalizedSkeleton v-if="stepLoading.finalized" />
            <Finalized :reportData="reportData" @goToStep="goToStep" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, reactive, onBeforeMount, computed } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { toastNotifications } from '@/composables/toastNotifications'
  import InspectionAreas from '@/inspector/views/reports/InspectionAreas.vue'
  import Checklist from '@/inspector/views/reports/Checklist.vue'
  import Contacts from '@/inspector/views/reports/Contacts.vue'
  import Download from '@/inspector/views/reports/Download.vue'
  import GenerateReport from '@/inspector/views/reports/GenerateReport.vue'
  import Finalized from '@/inspector/views/reports/Finalized.vue'
  import ViewReportSkeleton from '@/components/Skeletons/Reports/ViewReportSkeleton.vue'
  import InspectionAreasSkeleton from '@/components/Skeletons/Reports/InspectionAreasSkeleton.vue'
  import ChecklistSkeleton from '@/components/Skeletons/Reports/ChecklistSkeleton.vue'
  import GenerateReportSkeleton from '@/components/Skeletons/Reports/GenerateReportSkeleton.vue'
  import ContactsSkeleton from '@/components/Skeletons/Reports/ContactsSkeleton.vue'
  import DownloadSkeleton from '@/components/Skeletons/Reports/DownloadSkeleton.vue'
  import FinalizedSkeleton from '@/components/Skeletons/Reports/FinalizedSkeleton.vue'
  import { localeAwareLongDateFormat } from '@/utils/datetimeFormatter'
  import {
    getReport
  } from '@/services/api'
  import { useApi } from '@/composables/useApi'

  const pageHeading = ref('')
  const route = useRoute()
  const reportId = route.params.id
  const { showToast } = toastNotifications()

  const { loading, data: reportData, execute: execute1 } = useApi(getReport, false)

  const loaders = [loading]

  const pageLoading = computed(() =>
    loaders.some(loader => loader.value)
  )

  onBeforeMount(async () => {
    await execute1({ pathParams: [reportId] })
    setupPageFieldsData();
  })

  async function refreshReportData() {
    await execute1({ pathParams: [reportId] })
  }

  function setupPageFieldsData() {
    pageHeading.value = reportData.value.title
  }

  const router = useRouter()

  // Automatically select the step based on URL query
  const currentStep = computed({
    get() {
      const tab = route.query.tab
      return steps.some(step => step.id === tab)
        ? tab
        : 'inspection_area'
    },
    set(value) {
      router.replace({
        query: {
          ...route.query,
          tab: value
        }
      })
    }
  })

  const steps = [
    { id: 'inspection_area', label: 'Inspection Area' },
    { id: 'checklist', label: 'Checklist' },
    { id: 'generate', label: 'Generate' },
    { id: 'download', label: 'Download' },
    { id: 'contacts', label: 'Contacts' },
    { id: 'finalized', label: 'Finalized' },
  ]

  const stepLoading = reactive({
    inspection_area: false,
    checklist: false,
    generate: false,
    download: false,
    contacts: false,
    finalized: false
  })

  const goToStep = (step) => {
    if (!steps.some(s => s.id === step)) return

    stepLoading[step] = true
    currentStep.value = step
    setTimeout(() => {
      stepLoading[step] = false
    }, 500)
  }
</script>

<style scoped>
  .page-heading {
    color: #4b4949;
    font-weight: 700;
    font-size: 2.3rem;
    text-align: center;
  }

  .report-data {
    justify-content: center;
    gap: 55px;
  }

  .accordion {
    border: none !important
  }

  .accordion-item {
    border: 1px solid #e7e7e7 !important;
    padding: 12px 20px;
    background: #fbfbfb;
  }

  .table th {
    font-weight: 500;
    color: #5e5e5e;
    font-size: 0.86rem;
  }

  /* Horizontal Step Indicator */
  .wizard-header {
    background: #f7f7f7;
    padding: 20px 70px;
    border-radius: 6px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    margin-left: auto;
    margin-right: auto;
    width: fit-content;
    display: flex;
    gap: 25px;
  }

  .wizard-header .step-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .step-btn {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 2px solid #dee2e6;
    background: white;
    color: #6c757d;
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    position: relative;
  }

  .step-btn:hover {
    border-color: #0c63e4;
  }

  .step-btn.active {
    background: #02aad3;
    color: white;
    border-color: #02aad3;
    box-shadow: 0 4px 12px rgb(118 118 118 / 30%);
  }

  .step-btn.completed {
    background: #212631;
    color: white;
    border-color: #212631;
  }

  .step-btn {
    z-index: 1;
  }

  /* Step Labels */
  .step-label {
    text-align: center;
    margin-top: 10px;
    font-size: 0.85rem;
  }

  .step-btn.active~.step-label,
  .step-label.active {
    color: #212529;
    font-weight: 600;
  }

  /* Content Area */
  .wizard-content {
    min-height: 300px;
  }

  .content-step {
    display: none;
    animation: fadeIn 0.3s ease;
  }

  .content-step.active {
    display: block;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Button Group */
  .button-group {
    display: flex;
    gap: 12px;
    margin-top: 30px;
    justify-content: space-between;
  }

  /* Responsive */
  @media (max-width: 768px) {
    .wizard-container {
      grid-template-columns: 1fr;
    }
  }
</style>