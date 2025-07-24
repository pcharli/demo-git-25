<template>
  <div class="deck" :style="deckStyle"></div>
</template>

<script setup lang="ts">
import deckBorder from '@/assets/images/visuals/Deck-borders.png'
const deckStyle = {
  borderImage: `url(${deckBorder}) 30 fill stretch`,
}
</script>
