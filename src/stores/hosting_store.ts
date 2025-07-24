import { defineStore } from 'pinia'
export const hostingStore = defineStore('hosting', {
  state: () => ({
    playerName: 'player',
    gameId: 0,
  }),
  actions: {
    setPlayerName(name: string) {
      this.playerName = name
    },
    setGameId(id: number) {
      this.gameId = id
    },
  },
  persist: true,
})
