<template>
    <div v-if="reportData?.locked_at">
        <div class="d-flex justify-content-between align-items-center mb-4 mt-4 p-4" style="border: 1px solid #e0e0e0">
            <div>
                <h3>Contacts</h3>
                <p class="text-secondary fs-7">
                    List of contacts who concern with report (Signatures & Deliver) <br>
                    * Note: Contacts cannot be edited or deleted after sending signature requests
                </p>
            </div>
            <div class="my-3 text-end">
            </div>
        </div>
        <div class="mt-5 py-4 px-4 border">
            <CTable hover responsive class="mb-3">
                <CTableHead>
                    <CTableRow>
                        <CTableHeaderCell style="width: 15%;">Name</CTableHeaderCell>
                        <CTableHeaderCell style="width: 20%;">Email</CTableHeaderCell>
                        <CTableHeaderCell style="width: 20%;">Contact Type</CTableHeaderCell>
                        <CTableHeaderCell style="width: 15%;">Phone</CTableHeaderCell>
                        <CTableHeaderCell style="width: 10%;" class="text-center">Signee</CTableHeaderCell>
                        <CTableHeaderCell style="width: 10%;" class="text-center">Deliver</CTableHeaderCell>
                        <CTableHeaderCell style="width: 10%;" class="text-center">Actions</CTableHeaderCell>
                    </CTableRow>
                </CTableHead>

                <CTableBody>
                    <!-- CONTACT ROWS -->
                    <CTableRow v-for="(contact, index) in contacts" :key="contact.local_id">
                        <!-- NAME -->
                        <CTableDataCell>
                            <CFormInput v-if="contact.isEditing" v-model="contact.name" placeholder="Name" required />
                            <span class="fs-8 text-secondary" v-else>{{ contact.name }}</span>
                        </CTableDataCell>

                        <!-- EMAIL -->
                        <CTableDataCell>
                            <CFormInput v-if="contact.isEditing" v-model="contact.email" type="email"
                                placeholder="Email" required />
                            <span class="fs-8 text-secondary" v-else>{{ contact.email }}</span>
                        </CTableDataCell>

                        <!-- CONTACT TYPE -->
                        <CTableDataCell>
                            <CFormSelect v-if="contact.isEditing" v-model="contact.contact_type" style="height: 41px"
                                required>
                                <option v-for="type in contactTypes" :key="type" :value="type">
                                    {{ formatContactType(type) }}
                                </option>
                            </CFormSelect>
                            <span class="fs-8 text-secondary" v-else>{{ formatContactType(contact.contact_type)
                                }}</span>
                        </CTableDataCell>

                        <!-- PHONE -->
                        <CTableDataCell>
                            <CFormInput v-if="contact.isEditing" v-model="contact.phone" placeholder="Phone" required />
                            <span class="fs-8 text-secondary" v-else>{{ contact.phone }}</span>
                        </CTableDataCell>

                        <!-- CAN SIGN -->
                        <CTableDataCell class="text-center">
                            <CFormCheck type="checkbox" v-model="contact.can_sign" :disabled="!contact.isEditing || isSignatureSent" />
                        </CTableDataCell>

                        <!-- Deliver -->
                        <CTableDataCell class="text-center">
                            <CFormCheck type="checkbox" v-model="contact.can_deliver" :disabled="!contact.isEditing || isSignatureSent" />
                        </CTableDataCell>

                        <!-- ACTIONS -->
                        <CTableDataCell class="text-center actions-btns">
                            <div v-if="!isSignatureSent" class="d-flex gap-1">
                                <span class="badge bg-dark" v-if="contact.isEditing && contact.isNew"
                                    @click="saveContact(contact)">
                                    <CIcon icon="cil-save" /> Save
                                </span>
                                <span class="badge bg-dark" v-else-if="contact.isEditing" @click="saveContact(contact)">
                                    <CIcon icon="cil-save" /> Update
                                </span>
                                <span class="badge bg-dark" v-else @click="editContact(contact)">
                                    <CIcon icon="cil-pen" /> Edit
                                </span>
                                <span class="badge bg-danger" v-if="!contact.isEditing" @click="deleteContact(contact)">
                                    <CIcon icon="cil-delete" /> Delete
                                </span>
                                <span class="badge bg-warning" v-if="contact.isEditing" @click="cancelEdit(contact)">
                                    <CIcon icon="cil-x" /> Cancel
                                </span>
                            </div>

                        </CTableDataCell>
                    </CTableRow>

                    <!-- ADD NEW ROW BUTTON -->
                    <CTableRow v-if="!isSignatureSent">
                        <CTableDataCell colspan="7" class="text-center py-3">
                            <CButton class="px-4 py-1 self-button mx-auto d-inline-block fs-8 btn-hover-primary"
                                @click="addNewRow">
                                + Add New Contact
                            </CButton>
                        </CTableDataCell>
                    </CTableRow>

                </CTableBody>
            </CTable>

            <div v-if="!isSignatureSent" class="d-flex justify-content-end mt-4">
                <CButton class="px-4 self-button d-inline-block fs-8 btn-hover-primary" :disabled="sending || !canSendReport" @click="sendReport">
                    <CSpinner v-if="sending" size="sm" class="me-2" />
                    <CIcon v-else icon="cil-paper-plane" class="me-2" />

                    {{ sending ? 'Sending...' : 'Send Report & Signature Requests' }}
                </CButton>
            </div>

            <div v-else class="d-flex justify-content-center mt-4">
                <span class="badge bg-success p-3">
                    <CIcon icon="cil-check-circle" class="me-1" />
                    Signature Requests Sent
                </span>
            </div>
        </div>
    </div>

    <div class="d-flex flex-column justify-content-center mt-5 mx-auto" style="width: fit-content" v-else>
        <h3 class="mb-4 self-color-primary">First generate report to Add Contact For Sign and Report Delivery as Viewer
        </h3>
        <CButton class="px-4 self-bg-primary self-color-tertiary fs-8 w-auto ms-4 btn-hover-primary"
            @click="handleGoToStep('generate')">
            <CIcon icon="cil-reload" /> Generate Report
        </CButton>
    </div>
</template>

<script setup>
    import { ref, reactive, onBeforeMount, computed } from 'vue'
    import { useRoute } from 'vue-router'
    import { getReportContacts, addReportContact, updateReportContact, deleteReportContact, sendContactsReport } from '@/services/api'
    import { useApi } from '@/composables/useApi'
    import { toastNotifications } from '@/composables/toastNotifications'

    const contacts = reactive([])
    const route = useRoute()
    const sending = ref(false)
    const sentForSignature = ref(false)
    const reportId = route.params.id
    const { showToast } = toastNotifications()
    const props = defineProps({ reportData: Object })

    const contactTypes = [
        'landlord',
        'tenant',
        'co_tenant',
        'owner',
        'occupant',
        'property_manager',
        'letting_agent',
        'estate_agent',
        'contractor',
        'inspector',
        'witness',
        'legal_representative',
        'insurance_assessor',
        'company_representative',
        'emergency_contact',
        'other',
    ]

    const { data: contactsData, execute } = useApi(getReportContacts, false)
    const { execute: addReportContactExecute } = useApi(addReportContact, false)
    const { execute: updateReportContactExecute } = useApi(updateReportContact, false)
    const { execute: deleteReportContactExecute } = useApi(deleteReportContact, false)
    const { execute: sendReportExecute } = useApi(sendContactsReport, false)

    onBeforeMount(async () => {
        await execute({ pathParams: [reportId] })

        contactsData.value.forEach(c => {
            contacts.push({
                ...c,
                local_id: crypto.randomUUID(),
                isEditing: false,
                isNew: false,
                backup: {}
            })
        })
    })

    const isSignatureSent = computed(() => {
        return sentForSignature.value ||
            props.reportData?.workflow_step === 'signature_pending' ||
            props.reportData?.status === 'waiting_for_signature' ||
            ['pending', 'partially_signed', 'completed']
                .includes(props.reportData?.signature_status)
    })

    function addNewRow() {
        contacts.push({
            local_id: crypto.randomUUID(),
            name: "",
            email: "",
            phone: "",
            contact_type: "tenant",
            can_sign: false,
            can_deliver: false,
            isEditing: true,
            isNew: true,
            backup: {},
        })
    }

    const canSendReport = computed(() => {
        return contacts.length > 0 &&
            contacts.every(c => !c.isNew && !c.isEditing) &&
            contacts.some(c => c.can_deliver || c.can_sign) &&
            contacts
                .filter(c => c.can_deliver || c.can_sign)
                .every(c => c.email)
    })

    function editContact(contact) {
        contact.backup = { ...contact }
        contact.isEditing = true
    }

    async function saveContact(contact) {
        try {
            // New Contact
            if (contact.isNew) {
                const response = await addReportContactExecute({
                    payload: {
                        report_id: reportId,
                        name: contact.name,
                        email: contact.email,
                        phone: contact.phone,
                        contact_type: contact.contact_type,
                        can_sign: contact.can_sign,
                        can_deliver: contact.can_deliver,
                    }
                })

                if (response.success === true) {
                    showToast('success', 'Contact saved successfully!')
                    contact.isNew = false
                    contact.isEditing = false
                    contact.backup = {}

                    return true
                }
            }

            // Existing Contact
            else {
                const payload = {
                    name: contact.name,
                    email: contact.email,
                    phone: contact.phone,
                    contact_type: contact.contact_type,
                    can_sign: contact.can_sign,
                    can_deliver: contact.can_deliver,
                }

                const response = await updateReportContactExecute({ payload: payload, pathParams: [reportId] })

                if (response.success === true) {
                    showToast('success', 'Contact updated successfully!')
                    contact.isEditing = false
                    contact.backup = {}

                    return true
                }
            }

        } catch (err) {
            showToast('error', 'Failed to save contact.')
            return false
        }
    }

    function cancelEdit(contact) {
        if (contact.isNew) {
            const index = contacts.indexOf(contact)
            contacts.splice(index, 1)
            return
        }
        Object.assign(contact, contact.backup)
        contact.isEditing = false
    }

    function formatContactType(type) {
        return type
            .replaceAll('_', ' ')
            .replace(/\b\w/g, (char) => char.toUpperCase());
    };

    async function deleteContact(contact) {
        // If it's a new unsaved row then just remove locally
        if (contact.isNew || !contact.id) {
            const index = contacts.findIndex(c => c.local_id === contact.local_id)
            if (index !== -1) contacts.splice(index, 1)
            return
        }

        // For saved contacts call API to delete
        try {
            const response = await deleteReportContactExecute({ pathParams: [contact.id] })

            if (response?.success) {
                const index = contacts.findIndex(c => c.local_id === contact.local_id)
                if (index !== -1) contacts.splice(index, 1)
                showToast('success', 'Report contact deleted successfully.')
            }

        } catch (err) {
            showToast('error', 'Failed to delete contact.')
        }
    }

    async function sendReport() {
        if (!canSendReport.value) {
            showToast('error', 'Please save all contacts and configure recipients.')
            return
        }

        if (!window.confirm(
            'Are you sure you want to send the report and signature requests?'
        )) {
            return
        }

        try {
            sending.value = true

            const response = await sendReportExecute({
                pathParams: [reportId]
            })

            if (response.success === true) {
                showToast('success', 'Report and signature requests sent successfully!')

                // Lock contacts if at least one signature request was sent
                if (contacts.some(contact => contact.can_sign)) {
                    sentForSignature.value = true
                }

            }

        } catch (error) {
            showToast('error', error?.message || 'Failed to send report.')
        } finally {
            sending.value = false
        }
    }
</script>

<style scoped>
    .actions-btns .badge {
        cursor: pointer;
    }
</style>