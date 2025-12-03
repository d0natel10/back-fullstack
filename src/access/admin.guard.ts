import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminGuard implements CanActivate {
  constructor(private prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const email = req.headers['x-user-email'];

    if (!email) {
      throw new ForbiddenException('ошибка получения email');
    }

    const user = await this.prisma.$queryRaw`
      SELECT * FROM users WHERE email = ${email}
    ` as any[];

    if (!user.length || user[0].role !== 'admin') {
      throw new ForbiddenException('доступ только для админов');
    }

    return true;
  }
}
