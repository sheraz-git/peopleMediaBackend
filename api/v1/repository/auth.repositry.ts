import GeneralRepositry from "./general.repositry";
import { IUser } from "../interfaces/user.interface";
import userModel from "../../models/user.model";

class AuthRepositry extends GeneralRepositry<IUser> {
    constructor() {
        super(userModel);
    }

  generateToken(){
    const payload={
        _id
    }
    const token=this.generateAuthToken()
       return token
  }


}
export default AuthRepositry;