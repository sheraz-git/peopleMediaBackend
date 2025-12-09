import { NextFunction, Request, Response } from "express";
import AppError from "../../utils/app_error.util";

class ValidationChecker {
  static check(func: any, type: string = "body", func2?: any) {
    return (req: Request, res: Response, next: NextFunction) => {
      let validationResult: any = {};

      switch (type) {
        // case "shiftBody":
        //   validationResult = ["admin"].includes(req.admin.role)
        //     ? func(req.body as any)
        //     : func2(req.body as any);
        //   req.validatedBody = validationResult?.value;
        //   break;

        case "body":
          validationResult = func(req.body as any);
          req.body = validationResult?.value;
          break;

        case "query":
          validationResult = func(req.query as any);
          req.query = validationResult?.value;
          break;

        case "params":
          validationResult = func(req.params as any);
          req.params = validationResult?.value;
          break;

        default:
          console.log("validation checker not found");
          break;
      }

      if (validationResult.error) {
        let validationError = validationResult.error.details[0].message;
        return next(new AppError(validationError, 400));
      }

      next();
    };
  }
}

export default ValidationChecker;
