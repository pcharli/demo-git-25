import type { Location } from '@/composables/models/Location'
import type { Card } from '@/composables/models/Card'

export class Villain {
  constructor(
    private id: number,
    private name: string,
    private objective: string,
    private logoUrl: string,
    private playingDeck: Array<Card>,
    private fateDeck: Array<Card>,
    private locations: Array<Location>,
  ) {}
}
