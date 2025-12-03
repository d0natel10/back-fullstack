import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async login(email: string, password: string) {
    const user = await this.prisma.db().$queryRaw`
      SELECT * FROM users WHERE email = ${email}
    ` as any[];

    if (!user.length || user[0].password !== password) {
      throw new UnauthorizedException("Неверные учетные данные");
    }

    return { message: "вход", user: user[0] };
  }

  async logout(email: string) {
    return { message: `Пользователь ${email} вышел` };
  }
}
