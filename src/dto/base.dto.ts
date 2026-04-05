import { z, ZodType } from "zod";

class BaseDto {
  protected static schema: ZodType = z.object({});

  static validate<T>(this: { schema: ZodType<T> }, data: unknown) {
    const result = this.schema.safeParse(data);

    if (!result.success) {
      const errors = result.error.issues.map((err) => ({
        path: err.path.join("."),
        message: err.message,
      }));
      
      return { errors, value: null };
    }

    return { errors: null, value: result.data };
  }
}

export default BaseDto;

