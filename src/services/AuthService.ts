import bcrypt from "bcryptjs";
import { authRepository } from "../repository/auth-repository";
import { signSession } from "../lib/auth";
import UnauthorizedException from "../exceptions/unauthorized-exception";
import { Login } from "../types/auth";

// hash وهمي للمقارنة لما الإيميل مش موجود، حتى يتساوى وقت الرد
const DUMMY_HASH = bcrypt.hashSync("dummy-password", 10);

export class AuthService {
  static async login(data: Login) {
    const owner = await authRepository.findOwnerByEmail(data.email.toLowerCase());

    const isValid = await bcrypt.compare(data.password, owner?.passwordHash ?? DUMMY_HASH);
    if (!owner || !isValid) {
      // نفس الرسالة بالحالتين، حتى ما نكشف إذا الإيميل موجود
      throw new UnauthorizedException("Invalid email or password");
    }

    return { token: await signSession(owner.id) };
  }
}