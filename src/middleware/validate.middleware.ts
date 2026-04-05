import { Request, Response, NextFunction } from "express";
import ApiError from "../utils/api-error";

// 1. Ek interface banayein jo define kare ki DTO class ka structure kya hoga
interface Validatable {
    validate: (data: any) => { errors: any[] | null; value: any };
}

// 2. Middleware function ko types ke saath likhein
const validate = (DtoClass: Validatable) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const { errors, value } = DtoClass.validate(req.body);

        if (errors) {
            // Hum .map() use karke messages nikalenge kyunki hamare DTO mein errors object array hai
            
            const errorMessages = errors.map((err: any) => err.message).join("; ");
            throw ApiError.badRequest(errorMessages);
        }

        // Validated aur cleaned data ko wapas req.body mein daal dein
        req.body = value;
        next();
    };
};

export default validate;
