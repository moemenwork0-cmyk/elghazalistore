import { useState } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { formatEGP } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export default function Home() {
  const { addItem } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const { data: categories, isLoading: categoriesLoading } = trpc.categories.list.useQuery();
  const { data: products, isLoading: productsLoading } = trpc.products.list.useQuery();

  const filteredProducts = selectedCategory
    ? products?.filter((p) => p.categoryId === selectedCategory)
    : products;

  const handleAddToCart = async (product: any) => {
    try {
      await addItem(product.id, product.name, product.price, 1, product.image || undefined);
      toast.success("تم إضافة المنتج إلى السلة");
    } catch (error) {
      toast.error("فشل إضافة المنتج");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Full-width Banner - No extra spacing */}
      <div className="w-full h-80 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1555939594-58d7cb561a1a?w=1400&h=400&fit=crop"
          alt="الغزالي"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Categories and Products Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Categories Grid */}
        {categoriesLoading ? (
          <div className="flex justify-center items-center h-40">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        ) : categories && categories.length > 0 ? (
          <div className="space-y-12">
            {categories.map((category) => (
              <div key={category.id} className="space-y-6">
                {/* Category Header */}
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">{category.name}</h2>
                  <button
                    onClick={() => setSelectedCategory(category.id)}
                    className="text-amber-600 hover:text-amber-700 font-medium text-sm"
                  >
                    عرض الكل →
                  </button>
                </div>

                {/* Products Grid for this Category */}
                {productsLoading ? (
                  <div className="flex justify-center items-center h-40">
                    <Loader2 className="w-8 h-8 animate-spin" />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products
                      ?.filter((p) => p.categoryId === category.id)
                      .slice(0, 3)
                      .map((product) => (
                        <Link key={product.id} href={`/product/${product.id}`}>
                          <a className="block">
                            <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full cursor-pointer">
                              <div className="aspect-square overflow-hidden bg-gray-200">
                                {product.image ? (
                                  <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                                    لا توجد صورة
                                  </div>
                                )}
                              </div>
                              <CardContent className="p-4">
                                <h3 className="font-semibold text-gray-900 hover:text-amber-600 line-clamp-2">
                                  {product.name}
                                </h3>
                                <p className="text-gray-600 text-sm mt-2 line-clamp-2">{product.description}</p>
                                <div className="mt-4 flex items-center justify-between">
                                  <span className="text-xl font-bold text-amber-600">{formatEGP(product.price)}</span>
                                  {product.stock > 0 ? (
                                    <span className="text-xs text-green-600 font-semibold">متاح</span>
                                  ) : (
                                    <span className="text-xs text-red-600 font-semibold">غير متاح</span>
                                  )}
                                </div>
                              </CardContent>
                              <CardFooter className="p-4 pt-0">
                                <Button
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleAddToCart(product);
                                  }}
                                  disabled={product.stock === 0}
                                  className="w-full"
                                >
                                  {product.stock > 0 ? "أضف إلى السلة" : "غير متاح"}
                                </Button>
                              </CardFooter>
                            </Card>
                          </a>
                        </Link>
                      ))}
                  </div>
                )}

                {/* Divider between categories */}
                <div className="border-t border-gray-200 pt-8" />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">لا توجد فئات</p>
          </div>
        )}
      </div>
    </div>
  );
}
