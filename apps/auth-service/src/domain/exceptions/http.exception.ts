export class HttpException extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public name: string = "HttpException",
  ) {
    super(message);

    this.name = name;
  }
}
