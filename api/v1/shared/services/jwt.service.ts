import jwt from 'jsonwebtoken';
import config from '../../../config/config';
import { IAuthUser } from '../../interfaces/user.interface';
class AuthService {
    verify(token: string): string {
        return jwt.verify(token, config.jwt.secretKey as string) as string
    }

    signin(payload: IAuthUser): string {
        return jwt.sign(payload, config.jwt.secretKey as string)
    }

}
export default AuthService;