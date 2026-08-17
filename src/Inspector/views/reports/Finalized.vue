<template>
    <div v-if="reportData?.locked_at || reportData?.pdf_path" class="finalized-container">

        <!-- Header -->
        <div class="section-card d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4 mt-4">
            <div>
                <h3>Download Finalized Report (After Signatures From Signees)</h3>
                <p class="text-secondary fs-7">Copy your finalized generated pdf report link or directly download from here.</p>
            </div>

            <span class="badge px-3 py-2" :class="overallStatusClass">
                {{ formatStatus(reportData?.signature_status) }}
            </span>
        </div>

        <!-- Signature Overview -->
        <div class="section-card mb-4">
            <h5>Signature Overview</h5>
            <p class="text-secondary fs-7">
                Overview of all required signatures.
            </p>

            <div class="row g-3 mt-2">
                <div class="col-6 col-md-3">
                    <div class="stat-card">
                        <div class="stat-icon text-primary bg-primary-subtle">
                            <CIcon icon="cil-people" />
                        </div>
                        <h3>{{ totalSignees }}</h3>
                        <span>Total Signees</span>
                    </div>
                </div>

                <div class="col-6 col-md-3">
                    <div class="stat-card">
                        <div class="stat-icon text-success bg-success-subtle">
                            <CIcon icon="cil-check-circle" />
                        </div>
                        <h3 class="text-success">{{ signedCount }}</h3>
                        <span>Signed</span>
                    </div>
                </div>

                <div class="col-6 col-md-3">
                    <div class="stat-card">
                        <div class="stat-icon text-warning bg-warning-subtle">
                            <CIcon icon="cil-bell" />
                        </div>
                        <h3 class="text-warning">{{ pendingCount }}</h3>
                        <span>Pending</span>
                    </div>
                </div>

                <div class="col-6 col-md-3">
                    <div class="stat-card">
                        <div class="stat-icon text-danger bg-danger-subtle">
                            <CIcon icon="cil-x-circle" />
                        </div>
                        <h3 class="text-danger">{{ declinedCount }}</h3>
                        <span>Declined</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Contact Signatures -->
        <div class="section-card mb-4">
            <h5>Contact Signatures</h5>
            <p class="text-secondary fs-7">
                Individual signature status of report contacts.
            </p>

            <div v-if="contacts.length" class="table-responsive mt-4">
                <table class="table align-middle">
                    <thead>
                        <tr>
                            <th>Contact</th>
                            <th>Contact Type</th>
                            <th>Signature Status</th>
                            <th>Signed Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr v-for="contact in contacts" :key="contact.id">
                            <td>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="contact-avatar">
                                        {{ getInitials(contact.name) }}
                                    </div>

                                    <div>
                                        <div class="fw-semibold">{{ contact.name }}</div>
                                        <small class="text-secondary">
                                            {{ contact.email }}
                                        </small>
                                    </div>
                                </div>
                            </td>

                            <td>{{ formatStatus(contact.contact_type) }}</td>

                            <td>
                                <span class="badge px-3 py-2" :class="contactStatusClass(contact)">
                                    <CIcon v-if="contact.signature_status === 'signed' || contact.signed_at"
                                        icon="cil-check-circle" class="me-1" />

                                    <CIcon v-else-if="contact.signature_status === 'declined'" icon="cil-x-circle"
                                        class="me-1" />

                                    <CIcon v-else-if="contact.signature_status === 'pending'" icon="cil-bell"
                                        class="me-1" />

                                    {{ formatStatus(contact.signature_status) }}
                                </span>
                            </td>

                            <td>
                                <span v-if="contact.signed_at" class="text-success">
                                    {{ formatDate(contact.signed_at) }}
                                </span>
                                <span v-else class="text-secondary">—</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div v-else class="text-center py-5 text-secondary">
                No report contacts found.
            </div>
        </div>

        <!-- Report Documents -->
        <div class="section-card mb-4">
            <h5>Report Documents</h5>
            <p class="text-secondary fs-7">
                Access your final signed reports.
            </p>

            <div class="row g-3 mt-2">
                <!-- Final Signed Report -->
                <div class="col-md-12">
                    <div class="document-card signed-document">
                        <div class="d-flex align-items-center gap-3 mb-3">
                            <div class="document-icon text-success bg-success-subtle">
                                <CIcon icon="cil-file" size="xl" />
                            </div>

                            <div>
                                <h6 class="mb-1">Final Signed Report</h6>
                                <small class="text-secondary">PDF with signatures</small>
                            </div>
                        </div>

                        <p class="text-secondary fs-8">
                            Final report containing all required signatures.
                        </p>

                        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
                            <span class="badge" :class="finalReportAvailable
                                    ? 'bg-success-subtle text-success'
                                    : 'bg-warning-subtle text-warning'">
                                {{ finalReportAvailable ? 'Available' : finalReportStatusText }}
                            </span>

                            <div class="d-flex gap-2">
                                <CButton color="success" size="sm" class="text-white" :disabled="!finalReportAvailable"
                                    @click="downloadReport(signedReportLink)">
                                    <CIcon icon="cil-cloud-download" class="me-1" />
                                    Download
                                </CButton>

                                <CButton color="success" variant="outline" size="sm" :disabled="!finalReportAvailable"
                                    @click="copyFinalReportLink">
                                    <CIcon icon="cil-copy" />
                                    Copy Link
                                </CButton>
                            </div>
                        </div>

                        <small v-if="reportData?.signed_pdf_generated_at" class="text-secondary d-block mt-3">
                            Generated: {{ formatDate(reportData.signed_pdf_generated_at) }}
                        </small>
                    </div>
                </div>
            </div>
        </div>

    </div>

    <!-- Report Not Generated -->
    <div v-else class="text-center py-5">
        <h4 class="mb-3">Report Not Generated</h4>

        <p class="text-secondary">
            Generate the report before viewing finalization details.
        </p>

        <CButton color="primary" @click="handleGoToStep('generate')">
            <CIcon icon="cil-reload" class="me-1" />
            Generate Report
        </CButton>
    </div>
</template>

<script setup lang="ts">
    import { computed } from 'vue'
    import { toastNotifications } from '@/composables/toastNotifications'

    const emit = defineEmits(['goToStep'])
    const props = defineProps({ reportData: Object })

    const { showToast } = toastNotifications()

    // Contacts
    const contacts = computed(() =>
        props.reportData?.contacts ||
        []
    )

    // Required signees
    const signees = computed(() =>
        contacts.value.filter(contact => contact.can_sign)
    )

    // Signature statistics
    const totalSignees = computed(() => signees.value.length)

    const signedCount = computed(() =>
        signees.value.filter(contact =>
            contact.signature_status === 'signed' || contact.signed_at
        ).length
    )

    const declinedCount = computed(() =>
        signees.value.filter(contact =>
            contact.signature_status === 'declined'
        ).length
    )

    const pendingCount = computed(() =>
        signees.value.filter(contact =>
            contact.signature_status !== 'signed' &&
            !contact.signed_at &&
            contact.signature_status !== 'declined'
        ).length
    )

    const allRequiredSigned = computed(() =>
        totalSignees.value > 0 &&
        signees.value.every(contact =>
            contact.signature_status === 'signed' || contact.signed_at
        )
    )

    // Final signed report
    const signedReportLink = computed(() =>
        props.reportData?.signed_pdf_download_link ||
        props.reportData?.signed_download_link ||
        props.reportData?.signed_pdf_url ||
        ''
    )

    const finalReportAvailable = computed(() =>
        allRequiredSigned.value &&
        !!props.reportData?.signed_pdf_path &&
        !!signedReportLink.value
    )

    // Final report status
    const finalReportStatusText = computed(() => {
        if (declinedCount.value) return 'Signature declined'
        if (!allRequiredSigned.value) return 'Awaiting signatures'
        if (!props.reportData?.signed_pdf_path) return 'PDF generation pending'
        return 'Link unavailable'
    })

    // Overall signature status
    const overallStatusClass = computed(() => {
        switch (props.reportData?.signature_status) {
            case 'completed':
                return 'bg-success text-white'
            case 'partially_signed':
                return 'bg-info text-white'
            case 'pending':
                return 'bg-warning text-dark'
            case 'not_required':
                return 'bg-secondary text-white'
            default:
                return 'bg-secondary text-white'
        }
    })

    // Format status and contact type
    function formatStatus(value) {
        if (!value) return 'N/A'

        return value
            .replaceAll('_', ' ')
            .replaceAll('-', ' ')
            .replace(/\b\w/g, char => char.toUpperCase())
    }

    // Contact initials
    function getInitials(name) {
        if (!name) return '?'

        return name.trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(part => part.charAt(0).toUpperCase())
            .join('')
    }

    // Format date
    function formatDate(date) {
        if (!date) return '—'

        const parsedDate = new Date(date)

        if (Number.isNaN(parsedDate.getTime())) return '—'

        return parsedDate.toLocaleString(undefined, {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    // Contact signature badge
    function contactStatusClass(contact) {
        if (!contact.can_sign ||
            contact.signature_status === 'not_required') {
            return 'bg-secondary-subtle text-secondary'
        }

        if (contact.signature_status === 'signed' || contact.signed_at) {
            return 'bg-success-subtle text-success'
        }

        if (contact.signature_status === 'declined') {
            return 'bg-danger-subtle text-danger'
        }

        return 'bg-warning-subtle text-warning'
    }

    // Download report
    function downloadReport(link) {
        if (!link) return

        window.open(link, '_blank', 'noopener,noreferrer')
    }

    // Copy final signed report link
    async function copyFinalReportLink() {
        if (!finalReportAvailable.value) return

        try {
            await navigator.clipboard.writeText(signedReportLink.value)
            showToast('success', 'Final signed report link copied successfully!')
        } catch (err) {
            showToast('error', 'Failed to copy report link.')
        }
    }

    // Navigate to another step
    function handleGoToStep(step) {
        emit('goToStep', step)
    }
</script>

<style scoped>
    .finalized-container {
        padding-bottom: 35px;
    }

    .section-card {
        background: #fff;
        border: 1px solid #e7e7e7;
        border-radius: 7px;
        padding: 24px;
    }

    .stat-card {
        background: #fafbfc;
        border: 1px solid #eee;
        border-radius: 7px;
        padding: 18px;
        height: 100%;
    }

    .stat-card h3 {
        font-size: 1.8rem;
        font-weight: 700;
        margin: 12px 0 3px;
    }

    .stat-card span {
        color: #777;
        font-size: 13px;
    }

    .stat-icon {
        width: 38px;
        height: 38px;
        border-radius: 7px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
    }

    .contact-avatar {
        width: 38px;
        height: 38px;
        min-width: 38px;
        border-radius: 50%;
        background: #e8f0fe;
        color: #2563eb;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
        font-size: 12px;
    }

    .document-card {
        height: 100%;
        border: 1px solid #e7e7e7;
        border-radius: 7px;
        padding: 20px;
    }

    .signed-document {
        border-color: #ccebd7;
    }

    .document-icon {
        width: 45px;
        height: 45px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 7px;
        font-size: 20px;
    }

    .progress {
        background-color: #e9ecef;
        border-radius: 20px;
    }

    .progress-bar {
        transition: width 0.4s ease;
    }

    @media (max-width: 768px) {
        .section-card {
            padding: 16px;
        }

        .stat-card {
            padding: 14px;
        }

        .document-card {
            padding: 16px;
        }
    }
</style>