<script lang="ts" setup>
import {
  hostingPasswordStatus,
  hideHostingPopUp,
  createHostGame,
} from '@/composables/page_scripts/hosting_popup'
</script>
<template>
  <div class="popUp">
    <p>Création d'une partie</p>
    <label for="gameName">Nom de la partie :</label>
    <input type="text" id="gameName" name="gameName" />
    <div class="passwordCheck">
      <label for="gameName">Mot de passe?</label>
      <input type="checkbox" name="hasPassword" id="hasPassword" @click="hostingPasswordStatus" />
    </div>
    <input type="password" id="gamePassword" name="gamePassword" disabled />
    <div class="buttons">
      <button @click="createHostGame">Créer</button>
      <button @click="hideHostingPopUp">Retour</button>
    </div>
  </div>
</template>
