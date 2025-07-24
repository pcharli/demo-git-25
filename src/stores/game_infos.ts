import { Villain } from '@/composables/models/Villain'
import { defineStore } from 'pinia'

export const usePlayerStore = defineStore('player', {
  state: () => ({
    coins: 0,
    piecePosition: 1,
    villain: new Villain(0, '', '', '', [], [], []),
  }),
  actions: {
    addCoins(coinNumber: number) {
      this.coins += coinNumber
    },
    removeCoins(coinNumber: number) {
      this.coins = Math.max(0, this.coins - coinNumber)
    },
    setPiecePosition(positionNumber: number) {
      this.piecePosition = positionNumber
    },
    setVillain(villain: Villain) {
      this.villain = villain
    },
  },
  persist: true,
})
