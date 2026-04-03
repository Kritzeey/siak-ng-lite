import { HttpException } from "./http.exception";

export class CourseCapacityExceededException extends HttpException {
  constructor(message: string) {
    super(409, message, "CourseCapacityExceededException");
  }
}
