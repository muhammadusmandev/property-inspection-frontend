<template>
  <div>
    <CCard class="dashboard-card">
      <!---- Header Skeleton ---->
      <DashboardHeader v-if="loadingStats" />

      <!---- Real Header ---->
      <CCardHeader v-else class="mb-3">
        <CRow>
          <CCol :sm="12">
            <h2 class="card-title mb-1">Dashboard</h2>
            <div class="text-body-secondary fs-7">Review inspection statistics and monitor productivity across all
              ongoing activities.</div>
          </CCol>
        </CRow>
      </CCardHeader>

      <!---- Stats Skeleton ---->
      <DashboardStats v-if="loadingStats" />

      <!---- Real Stats ---->
      <CCardBody class="pt-0" v-else>
        <CRow class="mb-2 text-center statistics-row">
          <CCol class="statistics-card">
            <CRow class="statistics-card-row">
              <div class="statistics-card-icon">
                <span>
                  <CIcon icon="cil-description" size="lg" />
                </span>
              </div>
              <div class="statistics-card-data">
                <div class="text-dark fs-7 mb-1">Generated Reports</div>
                <div class="fw-bold statistics-numbers">{{ dashboardData?.generated_reports }}</div>
              </div>
            </CRow>
          </CCol>
          <CCol class="statistics-card">
            <CRow class="statistics-card-row">
              <div class="statistics-card-icon">
                <span>
                  <CIcon icon="cil-house" size="lg" />
                </span>
              </div>
              <div class="statistics-card-data">
                <div class="text-dark fs-7 mb-1">Total Properties</div>
                <div class="fw-bold statistics-numbers">{{ dashboardData?.total_properties }}</div>
              </div>
            </CRow>
          </CCol class="statistics-card">
          <CCol class="statistics-card">
            <CRow class="statistics-card-row">
              <div class="statistics-card-icon">
                <span>
                  <CIcon icon="cil-group" size="lg" />
                </span>
              </div>
              <div class="statistics-card-data">
                <div class="text-dark fs-7 mb-1">Total Clients</div>
                <div class="fw-bold statistics-numbers">{{ dashboardData?.total_clients }}</div>
              </div>
            </CRow>
          </CCol>
          <CCol class="statistics-card">
            <CRow class="statistics-card-row">
              <div class="statistics-card-icon">
                <span>
                  <CIcon icon="cil-vector" size="lg" />
                </span>
              </div>
              <div class="statistics-card-data">
                <div class="text-dark fs-7 mb-1">Total Branches</div>
                <div class="fw-bold statistics-numbers">{{ dashboardData?.total_branches }}</div>
              </div>
            </CRow>
          </CCol>
        </CRow>

        <!-- Report Status Overview -->
        <CRow class="mb-2 text-center statistics-row">
          <div class="report-overview mt-4">
            <div class="d-flex justify-content-between align-items-center flex-wrap mb-4">
              <div class="text-start">
                <h4 class="fw-bold mb-1">Report Status Overview</h4>
                <p class="text-body-secondary fs-7 mb-0">
                  Monitor your reports by type and current status.
                </p>
              </div>

              <div class="badge bg-light text-dark border mt-2">
                {{ totalReports }} Total Reports
              </div>
            </div>

            <div class="table-responsive">
              <table class="table table-bordered table-hover align-middle report-status-table mb-0">
                <thead>
                  <tr>
                    <th class="text-start report-type-column">Report Type</th>

                    <th v-for="status in dashboardData?.report_summary?.statuses" :key="status.value"
                      class="text-center" :class="`status-${status.value}`">
                      {{ status.label }}
                    </th>
                  </tr>
                </thead>

                <tbody>
                  <tr v-for="type in dashboardData?.report_summary?.types" :key="type.value">
                    <td class="fw-semibold text-start">
                      {{ type.label }}
                    </td>

                    <td v-for="status in dashboardData?.report_summary?.statuses" :key="status.value"
                      class="text-center">
                      <span class="report-count" :class="{ 'has-reports': type.counts[status.value] > 0 }">
                        {{ type.counts[status.value] }}
                      </span>
                    </td>
                  </tr>

                  <tr v-if="!dashboardData?.report_summary?.types?.length">
                    <td colspan="6" class="text-center py-4 text-body-secondary">
                      No report data available.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </CRow>
      </CCardBody>

      <!---- Create Buttons Skeleton ---->
      <DashboardCreateButtons v-if="loadingStats" />

      <!---- Real Create Buttons Container ---->
      <CRow v-else class="mx-0 dashboard-create-btns-container dashboard-create-btns-card">
        <div class="dashboard-create-btns-icon mb-3">
          <span style="color: #7b7979;">
            <CIcon icon="cil-paper-plane" size="xxl" />
          </span>
        </div>
        <div class="dashboard-create-btns-data">
          <h3>Let's Dive Into</h3>
          <div class="text-body-secondary fs-6 mb-1">Add new report for your client or create new client</div>
          <CButton color="info" class="text-white mt-3 px-4 py-2 fs-8 btn-hover-primary"
            @click="showNewReportModal = true">
            <CIcon icon="cilDescription" /> Add New Report
          </CButton>
          <CButton color="dark" class="text-white mt-3 px-4 py-2 fs-8 ms-2 btn-hover-secondary" as="a"
            href="/inspector/clients/add_client">
            <CIcon icon="cilUser" /> Add New Client
          </CButton>
          <CButton color="dark" class="text-white mt-3 px-4 py-2 fs-8 ms-2 btn-hover-secondary" as="a"
            href="/inspector/reports">
            <CIcon icon="cilDescription" /> Manage Reports
          </CButton>
        </div>
      </CRow>
    </CCard>
  </div>
  <CreateReport v-model:visibility="showNewReportModal" />
</template>

<script setup>
  import { ref, onBeforeMount, computed } from 'vue'
  import CreateReport from '@/components/Modals/CreateReport.vue'
  import DashboardStats from '@/components/Skeletons/Dashboard/Stats.vue'
  import DashboardHeader from '@/components/Skeletons/Dashboard/Header.vue'
  import DashboardCreateButtons from '@/components/Skeletons/Dashboard/CreateButtons.vue'
  import { getDashboardData } from '@/services/api'
  import { useApi } from '@/composables/useApi'

  const showNewReportModal = ref(false)
  const { data: dashboardData, execute, loading: loadingStats } = useApi(getDashboardData, false)

  onBeforeMount(async () => {
    await execute()
  })

  const totalReports = computed(() => {
    return dashboardData.value?.report_summary?.types?.reduce(
      (total, type) => {
        return total + Object.values(type.counts).reduce(
          (sum, count) => sum + count, 0
        )
      },
      0
    ) ?? 0
  })
</script>

<style scoped>
  .dashboard-card {
    border: none !important;
  }

  .dashboard-card .card-header {
    border-bottom: none !important;
    background: transparent;
  }

  .statistics-row {
    gap: 20px;
  }

  .statistics-card,
  .dashboard-create-btns-card {
    background: #fbfbfb;
    padding: 30px 0px;
    border-radius: 10px;
    border: 1px solid #ebebeb;
    box-shadow: 0 2px 6px 0 rgb(241 241 241 / 65%), 0 2px 6px 0 rgb(214 214 242 / 54%);
  }

  .statistics-card-row {
    flex-direction: row;
    justify-content: center;
    align-items: center;
    margin-left: 0;
    margin-right: 0;
  }

  .statistics-card-row .statistics-card-icon {
    flex: 0 0 32%;
    border-right: 1px solid #e1e0e0;
    margin-right: 12px;
  }

  .statistics-card-row .statistics-card-data {
    flex: 0 0 60%;
    text-align: left;
  }

  .statistics-card-row .statistics-card-icon,
  .statistics-card-row .statistics-card-data {
    padding-left: 0;
    padding-right: 0;
  }

  .statistics-card-row .statistics-card-icon span {
    padding: 15px 17px;
    background-color: #02aad3;
    border-radius: 50%;
    color: #fff;
  }

  .statistics-card-row .statistics-card-data .statistics-numbers {
    color: #aaaaaa !important;
    font-size: 22px;
  }

  .report-overview {
    background: #fff;
    border: 1px solid #e9ecef;
    border-radius: 10px;
    padding: 22px;
    border: 1px solid #ebebeb;
    box-shadow: 0 2px 6px 0 rgb(241 241 241 / 65%), 0 2px 6px 0 rgb(214 214 242 / 54%);
  }

  .report-status-table {
    min-width: 750px;
    font-size: 13px;
    border-color: #e9ecef;
  }

  .report-status-table thead th {
    background: #f8f9fa;
    font-weight: 600;
    color: #555;
    white-space: nowrap;
    padding: 13px 12px;
  }

  .report-status-table tbody td {
    padding: 13px 12px;
    color: #555;
  }

  .report-type-column {
    min-width: 150px;
  }

  .report-count {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    min-width: 30px;
    height: 28px;
    border-radius: 6px;
    color: #777;
    background: #f5f6f8;
    font-weight: 500;
  }

  .report-count.has-reports {
    background: #e8f1ff;
    color: #2563eb;
    font-weight: 700;
  }

  .status-draft {
    border-top: 3px solid #eab308 !important;
  }

  .status-in_progress {
    border-top: 3px solid #3b82f6 !important;
  }

  .status-ready_to_send {
    border-top: 3px solid #06b6d4 !important;
  }

  .status-waiting_for_signature {
    border-top: 3px solid #a855f7 !important;
  }

  .status-completed {
    border-top: 3px solid #22c55e !important;
  }

  .report-status-table tbody tr:hover {
    background-color: #f8fafc;
  }

  .dashboard-create-btns-container {
    min-height: 275px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    text-align: center;
  }

  .dashboard-create-btns-data h3 {
    text-transform: uppercase;
    font-weight: 500;
  }

  @media (max-width: 480px) {
    .statistics-row {
      flex-direction: column !important;
    }
  }
</style>