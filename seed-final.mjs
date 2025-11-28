import { db } from './drizzle/db.mjs';
import { categories, products } from './drizzle/schema.ts';

const seedData = async () => {
  try {
    console.log('Starting database seed...');

    // Create categories
    const categoryData = [
      { name: 'ملابس رجالي', description: 'تشكيلة واسعة من الملابس الرجالية العصرية' },
      { name: 'ملابس نسائي', description: 'أحدث موديلات الملابس النسائية الفاخرة' },
      { name: 'أحذية', description: 'أحذية مريحة وعصرية لجميع المناسبات' },
    ];

    console.log('Creating categories...');
    const createdCategories = [];
    for (const cat of categoryData) {
      const result = await db.insert(categories).values(cat);
      createdCategories.push({ id: result[0].insertId, ...cat });
      console.log(`✓ Created category: ${cat.name}`);
    }

    // Create products
    const productsData = [
      // Category 1: ملابس رجالي
      {
        name: 'قميص رجالي كلاسيكي',
        description: 'قميص رجالي من القطن الفاخر، مريح وأنيق',
        categoryId: createdCategories[0].id,
        price: 29900,
        stock: 50,
        image: 'https://images.unsplash.com/photo-1596362051514-4c6f3319b596?w=400&h=400&fit=crop',
      },
      {
        name: 'بنطال جينز أزرق',
        description: 'بنطال جينز أزرق داكن، مناسب لجميع المناسبات',
        categoryId: createdCategories[0].id,
        price: 39900,
        stock: 40,
        image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=400&h=400&fit=crop',
      },
      {
        name: 'سترة رجالية فاخرة',
        description: 'سترة رجالية من الصوف الفاخر، دافئة وأنيقة',
        categoryId: createdCategories[0].id,
        price: 59900,
        stock: 30,
        image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop',
      },
      // Category 2: ملابس نسائي
      {
        name: 'فستان نسائي أنيق',
        description: 'فستان نسائي بتصميم عصري وألوان جذابة',
        categoryId: createdCategories[1].id,
        price: 49900,
        stock: 35,
        image: 'https://images.unsplash.com/photo-1595777707802-9b2be3e33e8e?w=400&h=400&fit=crop',
      },
      {
        name: 'تنورة نسائية كلاسيكية',
        description: 'تنورة نسائية من القماش الفاخر، مريحة وأنيقة',
        categoryId: createdCategories[1].id,
        price: 34900,
        stock: 45,
        image: 'https://images.unsplash.com/photo-1598859139288-1b80521eb36e?w=400&h=400&fit=crop',
      },
      {
        name: 'بلوزة نسائية ملونة',
        description: 'بلوزة نسائية بألوان زاهية وتصميم عصري',
        categoryId: createdCategories[1].id,
        price: 24900,
        stock: 60,
        image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400&h=400&fit=crop',
      },
      // Category 3: أحذية
      {
        name: 'حذاء رياضي أسود',
        description: 'حذاء رياضي مريح وعصري، مناسب للرياضة والاستخدام اليومي',
        categoryId: createdCategories[2].id,
        price: 44900,
        stock: 55,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
      },
      {
        name: 'حذاء كاجوال بني',
        description: 'حذاء كاجوال بني فاتح، مريح ومناسب لجميع الملابس',
        categoryId: createdCategories[2].id,
        price: 39900,
        stock: 40,
        image: 'https://images.unsplash.com/photo-1549652117-23350e3850c5?w=400&h=400&fit=crop',
      },
      {
        name: 'حذاء رسمي أسود',
        description: 'حذاء رسمي أسود فاخر، مثالي للمناسبات الرسمية',
        categoryId: createdCategories[2].id,
        price: 54900,
        stock: 25,
        image: 'https://images.unsplash.com/photo-1507222405842-01fdd699ef33?w=400&h=400&fit=crop',
      },
    ];

    console.log('Creating products...');
    for (const prod of productsData) {
      await db.insert(products).values(prod);
      console.log(`✓ Created product: ${prod.name}`);
    }

    console.log('\n✅ Database seeding completed successfully!');
    console.log(`Created ${createdCategories.length} categories and ${productsData.length} products`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedData();
