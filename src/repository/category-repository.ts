import prisma from "../lib/db";

export class categoryRepository {
  static async findMany() {
    return prisma.category.findMany({
      select: { id: true, name: true, slug: true },
      orderBy: { name: "asc" },
    });
  }
static async create(data: { name: string; slug: string }) {
  return prisma.category.create({
    data,
    select: { id: true, name: true, slug: true },
  });
}

static async delete(id: string) {
  return prisma.category.delete({ where: { id } });
}

}