<template>
  <!-- <FullPageSpinnerLoader ref="bootstrapping" spinnerSize="medium" spinnerBgColor="#202020" spinnerColor="#ffffff" /> -->
  <div id="appContainer">
    <AppSidebar />
    <div class="wrapper d-flex flex-column min-vh-100">
      <AppHeader />
      <div class="body flex-grow-1">
        <CContainer class="px-4 mb-4" lg>
          <CContainer class="breadcrumb-container">
            <AppBreadcrumb />
          </CContainer>
          <div class="body-card">
            <router-view />
          </div>
        </CContainer>
      </div>
      <AppFooter />
    </div>
  </div>
</template>

<script>
  import { ref, onMounted, defineComponent } from 'vue'
  import { CContainer } from '@coreui/vue'
  import { useAuthStore } from '@/stores/auth'
  import { FullPageSpinnerLoader } from '@/components/General/Loader.vue'
  import AppHeader from '@/components/CoreUI/AppHeader.vue'
  import AppFooter from '@/components/CoreUI/AppFooter.vue'
  import AppSidebar from '@/components/CoreUI/AppSidebar.vue'
  import AppBreadcrumb from '@/components/CoreUI/AppBreadcrumb.vue'

  export default defineComponent({
    components: { FullPageSpinnerLoader, AppHeader, AppFooter, AppSidebar, AppBreadcrumb, CContainer },

    setup() {
      // const bootstrapping = ref(true)

      // onMounted(async () => {
      //   try {
      //     await initializeApplication()
      //   } finally {
      //     setTimeout(() => {
      //       bootstrapping.value?.hideLoader()
      //     }, 2000)
      //   }
      // })

      // async function initializeApplication() {
      //   const authStore = useAuthStore()

      //   if (!authStore.checkAuth) {
      //     authStore.restoreAuthData()
      //   }

      //   authStore.checkTokenExpiry()
      // }

      // return {
      //   bootstrapping
      // }
    }
  });
</script>

<style lang="scss">
  // Common panel styling
  @use '@/styles/common/panel';
  @use '@coreui/coreui/dist/css/coreui.min.css';

  .breadcrumb-container{
    padding-top: 2.2rem !important;
    padding-bottom: 2.2rem !important;
  }
</style>