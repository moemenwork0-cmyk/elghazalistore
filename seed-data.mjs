import { drizzle } from "drizzle-orm/mysql2";
import { categories, products } from "./drizzle/schema.ts";

const db = drizzle(process.env.DATABASE_URL);

const sampleCategories = [
  { name: "ملابس رجالي", description: "تشكيلة واسعة من الملابس الرجالية الحديثة" },
  { name: "ملابس نسائي", description: "أحدث موديلات الملابس النسائية" },
  { name: "أحذية", description: "أحذية مريحة وعصرية للرجال والنساء" },
  { name: "إكسسوارات", description: "إكسسوارات فاخرة وملحقات الموضة" },
];

const sampleProducts = [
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
    name: "حقيبة يد جلدية",
    description: "حقيبة يد جلدية أصلية فاخرة",
    categoryId: 4,
    price: 59900,
    stock: 20,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop",
  },
  {
    name: "ساعة ذهبية",
    description: "ساعة يد بتصميم عصري وأنيق",
    categoryId: 4,
    price: 89900,
    stock: 15,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500&h=500&fit=crop",
  },
];

async function seed() {
  try {
    console.log("Starting database seed...");

    // Insert categories
    for (const cat of sampleCategories) {
      await db.insert(categories).values(cat);
    }
    console.log("✓ Categories inserted");

    // Insert products
    for (const prod of sampleProducts) {
      await db.insert(products).values(prod);
    }
    console.log("✓ Products inserted");

    console.log("Seed completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
}

seed();
