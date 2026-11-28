import prisma from "../lib/db";





export class profileRepository {
  static async getOwner() {
    return prisma.owner.findFirst({
      select: {
        businessName: true,
        bio: true,
        phone: true,
        whatsapp: true,
        logoUrl: true,
      },
    });
  }


  static async update(
  id: string,
  data: { businessName?: string; bio?: string | null; phone?: string | null; whatsapp?: string | null }
) {
  return prisma.owner.update({
    where: { id },
    data,
    select: {
      businessName: true,
      bio: true,
      phone: true,
      whatsapp: true,
      logoUrl: true,
    },
  });
}


static async getLogoUrl(id: string) {
  return prisma.owner.findUnique({ where: { id }, select: { logoUrl: true } });
}

static async updateLogo(id: string, logoUrl: string) {
  return prisma.owner.update({
    where: { id },
    data: { logoUrl },
    select: { logoUrl: true },
  });
}
}