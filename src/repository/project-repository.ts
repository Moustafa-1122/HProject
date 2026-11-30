import prisma from "../lib/db";

export class projectRepository {
  static async findPublished(params: { categorySlug?: string; skip?: number; take?: number }) {
    return prisma.project.findMany({
      where: {
        isPublished: true,
        ...(params.categorySlug && { category: { slug: params.categorySlug } }),
      },
      select: {
        title: true,
        slug: true,
        category: { select: { id: true, name: true, slug: true } },
        // الغلاف: الصورة المعلّمة isCover أولاً، وإلا أول صورة حسب الترتيب
        images: {
          select: { url: true },
          orderBy: [{ isCover: "desc" }, { sortOrder: "asc" }],
          take: 1,
        },
      },
      orderBy: { createdAt: "desc" },
      skip: params.skip,
      take: params.take,
    });
  }

  static async findPublishedBySlug(slug: string) {
  return prisma.project.findUnique({
    where: { slug, isPublished: true },
    select: {
      title: true,
      description: true,
      category: { select: { id: true, name: true, slug: true } },
      images: {
        select: { url: true },
        orderBy: { sortOrder: "asc" },
      },
    },
  });
}

static async findAll() {
  return prisma.project.findMany({
    select: {
      id: true,
      title: true,
      slug: true,
      isPublished: true,
      categoryId: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

static async create(data: {
  title: string;
  slug: string;
  description?: string;
  categoryId?: string;
}) {
  return prisma.project.create({
    data: { ...data, isPublished: false },
    select: { id: true, slug: true, isPublished: true },
  });
}

static async findById(id: string) {
  return prisma.project.findUnique({
    where: { id },
    select: {
      id: true,
      title: true,
      slug: true,
      description: true,
      isPublished: true,
      categoryId: true,
      createdAt: true,
      images: {
        select: { id: true, url: true, isCover: true, sortOrder: true },
        orderBy: { sortOrder: "asc" },
      },
    },
  });
}

static async update(
  id: string,
  data: { title?: string; description?: string; categoryId?: string | null; isPublished?: boolean }
) {
  return prisma.project.update({
    where: { id },
    data,
    select: {
      id: true,
      title: true,
      slug: true,
      isPublished: true,
      categoryId: true,
      createdAt: true,
    },
  });
}

static async exists(id: string) {
  return (await prisma.project.count({ where: { id } })) > 0;
}

static async findWithImages(id: string) {
  return prisma.project.findUnique({
    where: { id },
    select: { id: true, images: { select: { url: true } } },
  });
}

static async delete(id: string) {
  return prisma.project.delete({ where: { id } });
}


}