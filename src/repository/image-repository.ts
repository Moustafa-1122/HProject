import prisma from "../lib/db";

export class imageRepository {
  static async countByProject(projectId: string) {
    return prisma.image.count({ where: { projectId } });
  }

  static async createMany(
    rows: { projectId: string; url: string; isCover: boolean; sortOrder: number }[]
  ) {
    return prisma.image.createManyAndReturn({
      data: rows,
      select: { id: true, url: true, isCover: true, sortOrder: true },
    });
  }


  static async findIdsByProject(projectId: string) {
  const rows = await prisma.image.findMany({ where: { projectId }, select: { id: true } });
  return rows.map((r) => r.id);
}

static async listByProject(projectId: string) {
  return prisma.image.findMany({
    where: { projectId },
    select: { id: true, url: true, isCover: true, sortOrder: true },
    orderBy: { sortOrder: "asc" },
  });
}

// كل التعديلات بـ transaction واحدة: يا بتنجح كلها يا بتفشل كلها
static async reorder(projectId: string, order: string[], coverId?: string) {
  await prisma.$transaction([
    ...order.map((id, index) =>
      prisma.image.update({ where: { id }, data: { sortOrder: index } })
    ),
    ...(coverId
      ? [
          prisma.image.updateMany({ where: { projectId }, data: { isCover: false } }),
          prisma.image.update({ where: { id: coverId }, data: { isCover: true } }),
        ]
      : []),
  ]);
}

static async findById(id: string) {
  return prisma.image.findUnique({
    where: { id },
    select: { id: true, projectId: true, url: true, isCover: true },
  });
}

static async delete(id: string) {
  return prisma.image.delete({ where: { id } });
}
}