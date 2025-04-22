import { ref } from 'vue'
import router from '@/router'
import { onMounted } from 'vue'

export const gameIdSpanRef = ref<HTMLSpanElement | null>(null)
let url = new URL(document.URL)
let gameId = new URLSearchParams(url.searchParams).get('id')
console.log('game id : ' + gameId + ', ' + 'span : ' + gameIdSpanRef.value)

export function changeGameId() {
  onMounted(() => {
    url = new URL(document.URL)
    gameId = new URLSearchParams(url.searchParams).get('id')
    if (!gameId) {
      alert("Problème au niveau de l'id")
      router.push('/')
    } else if (gameIdSpanRef.value) {
      gameIdSpanRef.value.innerText = gameId
    }
  })
}

export function copyGameId() {
  if (gameId && gameIdSpanRef.value) {
    navigator.clipboard.writeText(gameId)
    alert("L'id de la partie a été copiée")
  } else {
    alert("Problème lors de la copie de l'id !")
  }
}
export function toHomePage(event: Event) {
  event.preventDefault()
  router.push('/')
}
export function launchGame(event: Event) {
  event.preventDefault()
  console.log('Launching game')
}
