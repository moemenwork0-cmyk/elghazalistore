import { drizzle } from "drizzle-orm/mysql2";
import { categories, products } from "./drizzle/schema.ts";

const db = drizzle(process.env.DATABASE_URL);

const sampleCategories = [
  { name: "ملابس رجالي", description: "تشكيلة واسعة من الملابس الرجالية الحديثة" },
  { name: "ملابس نسائي", description: "أحدث موديلات الملابس النسائية" },
  { name: "أحذية", description: "أحذية مريحة وعصرية للرجال والنساء" },
];

const sampleProducts = [
  // Men's Clothing (Category 1)
  {
    name: "قميص كتان أبيض",
    description: "قميص كتان فاخر بتصميم عصري",
    categoryId: 1,
    price: 29900,
    stock: 50,
    image: "https://images.unsplash.com/photo-1596362051514-4969f3688911?w=500&h=500&fit=crop",
  },
  {
    name: "بنطال جينز أزرق",
    description: "بنطال جينز كلاسيكي مريح",
    categoryId: 1,
    price: 39900,
    stock: 40,
    image: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=500&fit=crop",
  },
  {
    name: "تيشيرت قطن أسود",
    description: "تيشيرت قطن عالي الجودة",
    categoryId: 1,
    price: 19900,
    stock: 60,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
  },
  // Women's Clothing (Category 2)
  {
    name: "فستان سهرة أسود",
    description: "فستان سهرة أنيق وفاخر",
    categoryId: 2,
    price: 79900,
    stock: 25,
    image: "https://images.unsplash.com/photo-1595777712802-5b0db5a19efb?w=500&h=500&fit=crop",
  },
  {
    name: "تنورة قطن ملونة",
    description: "تنورة قطن بألوان زاهية",
    categoryId: 2,
    price: 34900,
    stock: 35,
    image: "https://images.unsplash.com/photo-1606953537623-b3b3ca3a786c?w=500&h=500&fit=crop",
  },
  {
    name: "بلوزة حرير وردية",
    description: "بلوزة حرير ناعمة وأنيقة",
    categoryId: 2,
    price: 44900,
    stock: 30,
    image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&h=500&fit=crop",
  },
  // Shoes (Category 3)
  {
    name: "حذاء رياضي أسود",
    description: "حذاء رياضي مريح وعصري",
    categoryId: 3,
    price: 49900,
    stock: 60,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
  },
  {
    name: "حذاء جلد بني",
    description: "حذاء جلد فاخر للعمل والمناسبات",
    categoryId: 3,
    price: 69900,
    stock: 30,
    image: "https://images.unsplash.com/photo-1548693528-c3a7ee63871f?w=500&h=500&fit=crop",
  },
  {
    name: "صندل صيفي بيج",
    description: "صندل صيفي مريح وخفيف",
    categoryId: 3,
    price: 24900,
    stock: 45,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop",
  },
];

async function seed() {
  try {
    console.log("Starting database seed...");

    // Insert categories
    for (const cat of sampleCategories) {
      await db.insert(categories).values(cat);
    }
    console.log("✓ 3 Categories inserted");

    // Insert products
    for (const prod of sampleProducts) {
      await db.insert(products).values(prod);
    }
    console.log("✓ 9 Products inserted (3 per category)");

    console.log("Seed completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
}

seed();
