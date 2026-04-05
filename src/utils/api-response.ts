import type { Response } from "express";

class ApiResponse {
  static ok(res: Response, message: string, data = null) {
    return res.status(200).json({
      status: true,
      message,
      data,
    });
  }

  static created(res: Response, message: string, data: unknown = null) {
    return res.status(201).json({
      success: true,
      message,
      data,
    });
  }
}

export default ApiResponse;
