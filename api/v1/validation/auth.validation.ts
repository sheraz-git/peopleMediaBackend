import Joi from "joi";
import { IUser } from "../interfaces/user.interface";

const options = {
  errors: {
    wrap: { label: "" },
  },
};

class AuthValidator {

  static create(data: IUser) {
    const schema = Joi.object<IUser>({
      first_name: Joi.string().trim().min(3).max(30).pattern(/^[A-Za-z]+$/).message("First name must contain letters only").required(),
      last_name: Joi.string().trim().min(3).max(30).pattern(/^[A-Za-z]+$/).message("Last name must contain letters only").required(),
      email: Joi.string().trim().lowercase().email({ minDomainSegments: 2, tlds: { allow: ["com", "net", "org", "io"] } }).required(),
      password: Joi.string().trim().min(8).max(50).pattern(/[A-Z]/, "one uppercase letter").pattern(/[a-z]/, "one lowercase letter").pattern(/[0-9]/, "one number").pattern(/[@$!%*?&]/, "one special character").message("Password must include uppercase, lowercase, number, and special character").required(),
      phone: Joi.string().trim().pattern(/^\+?[0-9]{10,15}$/).message("Phone must be a valid number with 10–15 digits").required(),
      role_id: Joi.string().trim().valid("user", "admin", "moderator").messages({
          "any.only": "Role must be one of: user, admin, moderator",
        }),
      profile_id: Joi.array().items(Joi.string().trim().pattern(/^[a-f0-9]{24}$/)).message("profile_id must be an array of valid MongoDB ObjectIds").default([]),
    });
    return schema.validate(data, options);
  }

  
}

export default AuthValidator;
