export class Location {
  constructor(
    private id: number,
    private name: number,
    private locked: boolean,
    private actions: Array<string>,
  ) {}
}
