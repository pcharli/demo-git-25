<script lang="ts" setup>
import { ref } from 'vue'
import '@/assets/pageStyles/gamePage.css'
import SiteBox from '@/components/SiteBox.vue'
import { usePlayerStore } from '@/stores/player_store'
import draggable from 'vuedraggable'
import PlayerDeck from '@/components/PlayerDeck.vue'
const playerStore = usePlayerStore()
const moverSites = ref([[{ id: 1, symbol: '♟' }], [], [], []])
</script>

<template>
  <p class="villainInfos">Infos sur villain</p>
  <div class="stats">
    <p>Pièces : {{ playerStore.coins }}</p>
  </div>
  <div class="playerContainer">
    <div class="coinCircle" @click="playerStore.addCoins(1)"></div>
    <div class="selfContainer">
      <div class="villainCard"></div>
      <div class="playerBoard">
        <SiteBox v-for="(site, index) in moverSites" :key="index">
          <draggable
            :list="moverSites[index]"
            group="pions"
            item-key="id"
            animation="200"
            class="draggableZone"
          >
            <template #item="{ element }">
              <div class="pion">{{ element.symbol }}</div>
            </template>
          </draggable>
        </SiteBox>
      </div>
      <PlayerDeck />
    </div>
  </div>
</template>
