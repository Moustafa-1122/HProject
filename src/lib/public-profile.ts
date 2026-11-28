import { ProfileService } from "../services/ProfileService";
import NotFoundException from "../exceptions/NotFoundException";

// ما في profile بعد؟ مش خطأ، بنرجع null والصفحة بتعرض اسم افتراضي
export async function loadPublicProfile() {
  try {
    return await ProfileService.getPublicProfile();
  } catch (error) {
    if (error instanceof NotFoundException) return null;
    throw error;
  }
}