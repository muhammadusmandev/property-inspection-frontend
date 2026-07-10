<template>
  <CDropdown placement="bottom-end" variant="nav-item">
    <CDropdownToggle class="py-0 pe-0" :caret="false">
      <CAvatar :src="authStore?.user?.avatar_url ? createServerImageURL(authStore?.user?.avatar_url) : (authStore?.user?.gender === 'female' ? femaleAvatar : maleAvatar)"  size="md" />
    </CDropdownToggle>
    <CDropdownMenu class="pt-2">
      <CDropdownItem class="py-2 fs-8" as="a" href="/inspector/settings?tab=profile">
        <CIcon icon="cil-user" /> My Profile
      </CDropdownItem>
      <CDropdownItem class="py-2 fs-8" as="a" href="/inspector/settings?tab=password">
        <CIcon icon="cil-lock-locked" /> Change Password
      </CDropdownItem>
      <CDropdownItem class="py-2 fs-8" as="a" href="/inspector/settings"> <CIcon icon="cil-settings" /> Settings </CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem> 
        <CButton class="px-4 self-bg-primary self-color-tertiary fs-8" @click="handleLogoutUser" :disabled="btnLoading">
          <CIcon icon="cil-lock-locked" v-if="!btnLoading" /> <ButtonSpinner v-if="btnLoading" size="small" bgColor="#000000" /> {{ btnLoading ? 'Logging Out...' : 'Logout' }} 
        </CButton>
      </CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
</template>

<script setup>
  import { ButtonSpinner } from '@/components/General/Spinner.vue'
  import { toastNotifications } from '@/composables/toastNotifications'
  import femaleAvatar from '@/assets/images/avatars/female.png'
  import maleAvatar from '@/assets/images/avatars/male.png'
  import { logoutUser } from '@/services/api'
  import { useApi } from '@/composables/useApi'
  import { useRouter } from 'vue-router'
  import { useAuthStore } from '@/stores/auth'
  import storageURL from '@/utils/pathHelper'

  const router = useRouter()
  const authStore = useAuthStore()
  const { showToast } = toastNotifications()
  const { loading: btnLoading, data, execute } = useApi(logoutUser, false)

  async function handleLogoutUser() {
    // logout api here also revoke token
    const response = await execute()

    if(response.success === true){
      authStore.logout()
      showToast('success', 'Logout successfully!')
      router.push({ name: 'inspector.login' })
    } else{
      // handle any case if concerned error data
    }
  }

  function createServerImageURL(path){
    return storageURL(path)
  }
</script>

<style scoped>
  .dropdown-item:focus, 
  .dropdown-item:hover{
    background: transparent !important;
    cursor: pointer;
  }
</style>
