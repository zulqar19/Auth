class ApiError extends Error {
  public isOperational: boolean;
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message = "Bad request") {
    return new ApiError(400, message);
  }

  static unauthorized(message = "Unauthorized") {
    return new ApiError(401, message);
  }
  static conflict(message = "Conflict") {
    return new ApiError(409, message);
  }
  static forbidden(message = "forbidden") {
    return new ApiError(412, message);
  }
  static notFound(message = "notfound") {
    return new ApiError(412, message);
  }
}

export default ApiError;
