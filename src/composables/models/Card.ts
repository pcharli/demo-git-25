export class Card {
  constructor(
    private id: number,
    private name: string,
    private description: string,
    private type: string,
    private cost: number,
    private strength: number,
    private imgaeUrl: string,
  ) {}
}
