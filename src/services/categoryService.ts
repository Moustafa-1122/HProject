import { categoryRepository } from "../repository/category-repository";
import { generateSlug } from "../lib/slug";
import UniqueExecption from "../exceptions/unique-exception";
import { CategoryCreate } from "../types/category";

import NotFoundException from "../exceptions/NotFoundException";
import id from "zod/v4/locales/id.js";


export class CategoryService {
  static async getPublicCategories() {
    const categories = await categoryRepository.findMany();
    return categories.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
    }));
  }



static async createCategory(data: CategoryCreate) {
  try {
    return await categoryRepository.create({
      name: data.name,
      slug: generateSlug(data.name, "category"),
    });
  } catch (error: any) {
    if (error.code === "P2002") {
      throw new UniqueExecption("category already exists");
    }
    throw new Error("failed to create category");
  }
}


static async deleteCategory(id: string) {
  try {
    await categoryRepository.delete(id);
  } catch (error: any) {
    if (error.code === "P2025") {
      throw new NotFoundException("category not found");
    }
    throw new Error("failed to delete category");
  }
}

}