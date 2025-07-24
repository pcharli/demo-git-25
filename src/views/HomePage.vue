<script lang="ts" setup>
import { hosting, logout } from '@/composables/page_scripts/home_page_script'
import { photoCaroussel } from '@/composables/page_scripts/home_page_script'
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
      <div class="buttonsContainer">
        <button @click="hosting">Hosting Game</button>
        <button>Joining Game</button>
        <button>Tutorial</button>
        <button @click="logout">Logout</button>
      </div>
    </div>
    <img
      ref="vilainImage"
      src="@/assets/images/vilains/cruela.jpg"
      alt="Vilain Image"
      :class="{ fading: isFading }"
    />
  </div>
  <HostingPopUp />
  <HostingPopUp />
</template>
