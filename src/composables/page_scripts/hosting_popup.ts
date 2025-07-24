import router from '@/router'
import { getToken, globalVariables } from '@/stores/global_variables'
import axios from 'axios'
import { hostingStore } from '@/stores/hosting_store'
export function hideHostingPopUp() {
  const popUp = document.querySelector('.popUp') as HTMLDivElement
  if (popUp) popUp.style.display = 'none'
}

export function hostingPasswordStatus() {
  const passwordCheckBox = document.querySelector('#hasPassword') as HTMLInputElement
  const gamePassword = document.querySelector('#gamePassword') as HTMLInputElement
  gamePassword.disabled = !passwordCheckBox.checked
}

export function createHostGame() {
  const gameName = (document.querySelector('#gameName') as HTMLInputElement).value
  const gamePassword = (document.querySelector('#gamePassword') as HTMLInputElement).value
  const token = getToken()
  const hostStore = hostingStore()
  axios
    .post(
      globalVariables.API_URL + '/createHostGame',
      {
        gameName,
        gamePassword,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
    .then((response) => {
      if (response.status === 200) {
        console.log(response)
        hostStore.setPlayerName(response.data.playerName)
        hostStore.setGameId(response.data.gameId)
        router.push('/hosting?id=' + response.data.gameId)
      }
    })
}
