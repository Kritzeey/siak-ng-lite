import { HttpException } from "./http.exception";

export class AlreadyEnrolledException extends HttpException {
  constructor(message: string) {
    super(409, message, "AlreadyEnrolledException");
  }
}
