import { NextFunction, Request, Response } from "express";
import tryCatchAsync from "../../utils/try_Catch_Async.util";
import AuthRepositry from "../repository/auth.repositry";
import { IUser } from "../interfaces/user.interface";
import AppError from "../../utils/app_error.util";
import AppResponse from "../../utils/response.util";
import { statusCode } from "../../utils/status_code.util";

class AuthController {
    private readonly userRepo: AuthRepositry;
    constructor() {
        this.userRepo = new AuthRepositry()
    }
    register = tryCatchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const payload = req.body as IUser
        const existUser = await this.userRepo.findOne({email:payload.email});
        if (existUser) {
            throw new AppError('User already exists', 400);
        }
       const newUser=await this.userRepo.create(payload)
       AppResponse.success(res, newUser, "New User Has been created", statusCode.created);
    })

}
export default AuthController;