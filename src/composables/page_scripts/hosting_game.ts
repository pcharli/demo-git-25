import { ref } from 'vue'
import router from '@/router'

export const gameIdSpanRef = ref<HTMLSpanElement | null>(null)
const url = new URL(document.URL)
const gameId = new URLSearchParams(url.searchParams).get('id')
console.log('game id : ' + gameId + ', ' + 'span : ' + gameIdSpanRef.value)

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
