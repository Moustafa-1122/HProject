
import NotFoundException from "../exceptions/NotFoundException";
import { storage } from "../lib/storage";
import { projectRepository } from "../repository/project-repository";

import { generateSlug } from "../lib/slug";
import UniqueExecption from "../exceptions/unique-exception";
import ValidationException from "../exceptions/validation-exception";
import { ProjectCreate, ProjectUpdate } from "../types/project";
import { logError } from "../lib/logger";


const PAGE_SIZE = 12;

export class ProjectService {
  static async getPublishedProjects(query: { category?: string; page?: number }) {
    const isPaged = query.page !== undefined;
    const projects = await projectRepository.findPublished({
      categorySlug: query.category,
      skip: isPaged ? ((query.page as number) - 1) * PAGE_SIZE : undefined,
      take: isPaged ? PAGE_SIZE : undefined,
    });

    return projects.map((p) => ({
      title: p.title,
      slug: p.slug,
      coverUrl: p.images[0] ? storage.getPublicUrl(p.images[0].url) : null,
      category: p.category,
    }));
  }

  

static async getPublishedProjectBySlug(slug: string) {
  const project = await projectRepository.findPublishedBySlug(slug);
  if (!project) {
    throw new NotFoundException("project not found");
  }
  return {
    title: project.title,
    description: project.description,
    category: project.category,
    images: project.images.map((img) => ({
      url: storage.getPublicUrl(img.url),
    })),
  };
}

static async getAllProjects() {
  const projects = await projectRepository.findAll();
  return projects.map((p) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    isPublished: p.isPublished,
    categoryId: p.categoryId,
    createdAt: p.createdAt,
  }));
}
  
static async createProject(data: ProjectCreate) {
  try {
    return await projectRepository.create({
      ...data,
      slug: generateSlug(data.title),
    });
  } catch (error: any) {
    if (error.code === "P2002") {
      throw new UniqueExecption("project already exists");
    }
    if (error.code === "P2003") {
      throw new ValidationException("category not found");
    }
    throw new Error("failed to create project");
  }
}

static async getProjectById(id: string) {
  const project = await projectRepository.findById(id);
  if (!project) {
    throw new NotFoundException("project not found");
  }
  return {
    ...project,
    images: project.images.map((img) => ({
      ...img,
      url: storage.getPublicUrl(img.url), // رابط كامل حتى تعرضو اللوحة مباشرة
    })),
  };
}

static async updateProject(id: string, data: ProjectUpdate) {
  try {
    return await projectRepository.update(id, data);
  } catch (error: any) {
    if (error.code === "P2025") {
      throw new NotFoundException("project not found");
    }
    if (error.code === "P2003") {
      throw new ValidationException("category not found");
    }
    throw new Error("failed to update project");
  }
}

static async deleteProject(id: string) {
  const project = await projectRepository.findWithImages(id);
  if (!project) {
    throw new NotFoundException("project not found");
  }

  try {
    await projectRepository.delete(id);
  } catch (error: any) {
    if (error.code === "P2025") {
      throw new NotFoundException("project not found");
    }
    throw new Error("failed to delete project");
  }

  try {
    await storage.remove(project.images.map((img) => img.url));
  } catch (error) {
    logError(`failed to remove files of project ${id}`, error);
  }
}

}