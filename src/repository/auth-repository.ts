import prisma from "../lib/db";

export class authRepository {
  static async findOwnerByEmail(email: string) {
    return prisma.owner.findUnique({
      where: { email },
      select: { id: true, passwordHash: true },
    });
  }
}