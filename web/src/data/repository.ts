import type { Category, Product, ProjectWork, SiteSettings } from '../domain';

/**
 * Interfaz del Patrón Repositorio consumida por la capa de UI.
 * Ninguna página ni componente importa SDKs del CMS directamente.
 */
export interface CatalogRepository {
  getCategories(): Promise<Category[]>;
  getProducts(): Promise<Product[]>;
  getProductsByCategory(categorySlug: string): Promise<Product[]>;
  getProductBySlug(categorySlug: string, productSlug: string): Promise<Product | null>;
  getProjectWorks(): Promise<ProjectWork[]>;
  getSiteSettings(): Promise<SiteSettings>;
}
