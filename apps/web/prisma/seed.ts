import { PrismaClient, UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash("Admin123!", 10);
  const supplierPassword = await bcrypt.hash("Supplier123!", 10);
  const customerPassword = await bcrypt.hash("Customer123!", 10);

  const [admin, supplierOwner, customer] = await Promise.all([
    prisma.user.upsert({
      where: { email: "admin@ziddo.local" },
      update: {},
      create: { email: "admin@ziddo.local", passwordHash: adminPassword, role: UserRole.ADMIN, name: "Ziddo Admin" }
    }),
    prisma.user.upsert({
      where: { email: "supplier@ziddo.local" },
      update: {},
      create: { email: "supplier@ziddo.local", passwordHash: supplierPassword, role: UserRole.SUPPLIER, name: "Cemex Supplier" }
    }),
    prisma.user.upsert({
      where: { email: "customer@ziddo.local" },
      update: {},
      create: { email: "customer@ziddo.local", passwordHash: customerPassword, role: UserRole.CUSTOMER, name: "Site Manager" }
    })
  ]);

  await prisma.customerProfile.upsert({
    where: { userId: customer.id },
    update: {},
    create: { userId: customer.id, company: "BuildPro LLC", language: "en" }
  });

  const supplier = await prisma.supplier.upsert({
    where: { ownerId: supplierOwner.id },
    update: {},
    create: {
      ownerId: supplierOwner.id,
      legalName: "Cemex SRL",
      tradeName: "Cemex",
      kycStatus: "APPROVED"
    }
  });

  const location = await prisma.supplierLocation.create({
    data: {
      supplierId: supplier.id,
      name: "Main Depot",
      address: "Industrial Park 1",
      city: "Bucharest",
      country: "RO",
      lat: 44.4268,
      lng: 26.1025
    }
  });

  const category = await prisma.category.upsert({
    where: { slug: "cement" },
    update: {},
    create: { name: "Cement", slug: "cement" }
  });

  const product = await prisma.product.upsert({
    where: { slug: "premium-cement-c42" },
    update: {},
    create: {
      supplierId: supplier.id,
      categoryId: category.id,
      name: "Premium Cement C42",
      slug: "premium-cement-c42",
      description: "High-strength cement for structural works.",
      baseUnit: "bag",
      imageUrl: "https://images.unsplash.com/photo-1599411424217-2f344f57f955"
    }
  });

  const variant = await prisma.productVariant.upsert({
    where: { sku: "CEM-C42-50" },
    update: {},
    create: {
      productId: product.id,
      sku: "CEM-C42-50",
      title: "50kg bag",
      unit: "bag",
      weightKg: 50,
      b2cPrice: 7.8,
      b2bPrice: 7.2,
      tierPricing: [{ minQty: 100, price: 6.9 }]
    }
  });

  await prisma.inventory.upsert({
    where: { variantId_supplierLocationId: { variantId: variant.id, supplierLocationId: location.id } },
    update: { quantityAvailable: 2000 },
    create: {
      variantId: variant.id,
      supplierLocationId: location.id,
      quantityAvailable: 2000
    }
  });

  console.log({ admin: admin.email, supplier: supplierOwner.email, customer: customer.email });
}

main().finally(async () => prisma.$disconnect());
