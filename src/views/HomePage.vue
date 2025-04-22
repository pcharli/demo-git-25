<script lang="ts" setup>
import HomeMenu from '@/components/HomeMenu.vue'
import { photoCaroussel } from '@/composables/home_page_script'
import '@/assets/pageStyles/homePage.css'
import HostingPopUp from '@/components/HostingPopUp.vue'
const { vilainImage, isFading } = photoCaroussel()
</script>

<template>
  <div class="column">
    <div class="left_part_menu">
      <h1>
        Vilainous:<br />
        The Card Game
      </h1>
      <HomeMenu />
    </div>
    <img
      ref="vilainImage"
      src="@/assets/images/vilains/cruela.jpg"
      alt="Vilain Image"
      :class="{ fading: isFading }"
    />
  </div>
  <HostingPopUp />
</template>
