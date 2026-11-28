import NotFoundException from "../exceptions/NotFoundException";
import { storage } from "../lib/storage";
import { profileRepository } from "../repository/profile-repository";
import { ProfileUpdate } from "../types/profile";

import sharp from "sharp";
import { randomUUID } from "crypto";
import ValidationException from "../exceptions/validation-exception";
import { logError } from "../lib/logger";

export class ProfileService {
  static async getPublicProfile() {
    const owner = await profileRepository.getOwner();
    if (!owner) {
      throw new NotFoundException("profile not found");
    }
    return {
      businessName: owner.businessName,
      bio: owner.bio,
      phone: owner.phone,
      whatsapp: owner.whatsapp,
      logoUrl: owner.logoUrl ? storage.getPublicUrl(owner.logoUrl) : null,
    };
  }



// شكل الرد العام (نفسو لـ GET و PATCH)
private static toResponse(owner: {
  businessName: string;
  bio: string | null;
  phone: string | null;
  whatsapp: string | null;
  logoUrl: string | null;
}) {
  return {
    businessName: owner.businessName,
    bio: owner.bio,
    phone: owner.phone,
    whatsapp: owner.whatsapp,
    logoUrl: owner.logoUrl ? storage.getPublicUrl(owner.logoUrl) : null,
  };
}

static async updateProfile(ownerId: string, data: ProfileUpdate) {
  try {
    const owner = await profileRepository.update(ownerId, data);
    return this.toResponse(owner);
  } catch (error: any) {
    if (error.code === "P2025") {
      throw new NotFoundException("profile not found");
    }
    throw new Error("failed to update profile");
  }
}




static async uploadLogo(ownerId: string, file: File) {
  const current = await profileRepository.getLogoUrl(ownerId);
  if (!current) {
    throw new NotFoundException("profile not found");
  }

  let buffer: Buffer;
  try {
    buffer = await sharp(Buffer.from(await file.arrayBuffer()))
      .rotate()
      .resize({ width: 512, height: 512, fit: "cover" })
      .webp({ quality: 85 })
      .toBuffer();
  } catch {
    throw new ValidationException("invalid image file");
  }

  const path = `profile/${randomUUID()}.webp`;
  await storage.upload(path, buffer);
  await profileRepository.updateLogo(ownerId, path);

  if (current.logoUrl) {
    await storage.remove([current.logoUrl]).catch((error) => {
      logError(`failed to remove old logo: ${current.logoUrl}`, error);
    });
  }

  return { logoUrl: storage.getPublicUrl(path) };
}

}