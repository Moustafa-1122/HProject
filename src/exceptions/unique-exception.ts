export default class UniqueExecption extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UniqueExecption";
  }
}