import { prisma } from "@/lib/prisma";

export async function listCategories() {
  return prisma.category.findMany({ include: { children: true } });
}

export async function listProductsByCategory(slug: string) {
  return prisma.product.findMany({
    where: { category: { slug }, isActive: true },
    include: { supplier: true, variants: true }
  });
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: { supplier: true, variants: true, category: true }
  });
}
