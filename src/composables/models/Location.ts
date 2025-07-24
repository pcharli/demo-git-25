export class Location {
  constructor(
    private id: number,
    private name: number,
    private locked: boolean,
    private imageUrl: string,
    private ennemies: Array<string>,
    private allies: Array<string>,
    private actions: Array<string>,
  ) {}
}
