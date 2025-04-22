<script lang="ts" setup>
import {
  hostingPasswordStatus,
  hideHostingPopUp,
  createHostGame,
} from '@/composables/hosting_popup'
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
      <button @click="hideHostingPopUp">Retour</button>
      <button @click="createHostGame">Créer</button>
    </div>
  </div>
</template>
