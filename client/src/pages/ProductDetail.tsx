import { useParams, Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { formatEGP } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import { Loader2, ChevronLeft } from "lucide-react";
import { useState } from "react";

export default function ProductDetail() {
  const { id } = useParams();
  const productId = parseInt(id || "0");
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  const { data: product, isLoading } = trpc.products.getById.useQuery({ id: productId });

  const handleAddToCart = async () => {
    if (!product) return;

    try {
      await addItem(product.id, product.name, product.price, quantity, product.image || undefined);
      toast.success("تم إضافة المنتج إلى السلة");
      setQuantity(1);
    } catch (error) {
      toast.error("فشل إضافة المنتج");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <Link href="/">
            <a className="flex items-center gap-2 text-amber-600 hover:text-amber-700 mb-8">
              <ChevronLeft className="w-5 h-5" />
              العودة
            </a>
          </Link>
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-gray-500 text-lg">المنتج غير موجود</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Link href="/">
          <a className="flex items-center gap-2 text-amber-600 hover:text-amber-700 mb-8">
            <ChevronLeft className="w-5 h-5" />
            العودة
          </a>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="bg-white rounded-lg overflow-hidden">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
            ) : (
              <div className="w-full h-96 flex items-center justify-center bg-gray-200 text-gray-400">
                لا توجد صورة
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-gray-600">{product.description}</p>
            </div>

            <div className="border-t border-b py-6">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-amber-600">{formatEGP(product.price)}</span>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">الكمية المتاحة:</p>
              <p className="text-2xl font-bold text-gray-900">
                {product.stock > 0 ? `${product.stock} وحدة` : "غير متاح"}
              </p>
            </div>

            {product.stock > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <label className="text-gray-700 font-medium">الكمية:</label>
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                    >
                      −
                    </button>
                    <span className="px-6 py-2 font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>

                <Button
                  onClick={handleAddToCart}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-6 text-lg"
                >
                  أضف إلى السلة
                </Button>
              </div>
            )}

            {product.stock === 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-700 font-medium">المنتج غير متاح حالياً</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
