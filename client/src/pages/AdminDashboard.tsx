import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Loader2, Trash2, Edit2 } from "lucide-react";
import { toast } from "sonner";
import { formatEGP } from "@/lib/utils";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("products");

  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-gray-500 text-lg">ليس لديك صلاحية الوصول إلى لوحة التحكم</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-gray-900">لوحة التحكم</h1>

        <div className="flex gap-4 mb-8 border-b">
          <button
            onClick={() => setActiveTab("products")}
            className={`px-4 py-2 font-medium ${
              activeTab === "products"
                ? "text-amber-600 border-b-2 border-amber-600"
                : "text-gray-600"
            }`}
          >
            المنتجات
          </button>
          <button
            onClick={() => setActiveTab("categories")}
            className={`px-4 py-2 font-medium ${
              activeTab === "categories"
                ? "text-amber-600 border-b-2 border-amber-600"
                : "text-gray-600"
            }`}
          >
            الفئات
          </button>
          <button
            onClick={() => setActiveTab("offers")}
            className={`px-4 py-2 font-medium ${
              activeTab === "offers"
                ? "text-amber-600 border-b-2 border-amber-600"
                : "text-gray-600"
            }`}
          >
            العروض
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-2 font-medium ${
              activeTab === "orders"
                ? "text-amber-600 border-b-2 border-amber-600"
                : "text-gray-600"
            }`}
          >
            الطلبات
          </button>
        </div>

        {activeTab === "products" && <ProductsTab />}
        {activeTab === "categories" && <CategoriesTab />}
        {activeTab === "offers" && <OffersTab />}
        {activeTab === "orders" && <OrdersTab />}
      </div>
    </div>
  );
}

function ProductsTab() {
  const { data: products, isLoading, refetch } = trpc.products.list.useQuery();
  const deleteProductMutation = trpc.products.delete.useMutation();
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    categoryId: 1,
    price: 0,
    stock: 0,
    image: "",
  });

  const handleDeleteProduct = async (id: number) => {
    try {
      await deleteProductMutation.mutateAsync({ id });
      toast.success("تم حذف المنتج");
      refetch();
    } catch (error) {
      toast.error("فشل حذف المنتج");
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>إضافة منتج جديد</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="اسم المنتج"
            value={newProduct.name}
            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
          />
          <Input
            placeholder="الوصف"
            value={newProduct.description}
            onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
          />
          <Input
            type="number"
            placeholder="السعر (بالفلس)"
            value={newProduct.price}
            onChange={(e) => setNewProduct({ ...newProduct, price: parseInt(e.target.value) })}
          />
          <Input
            type="number"
            placeholder="المخزون"
            value={newProduct.stock}
            onChange={(e) => setNewProduct({ ...newProduct, stock: parseInt(e.target.value) })}
          />
          <Input
            placeholder="رابط الصورة"
            value={newProduct.image}
            onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
          />
          <Button className="w-full">إضافة منتج</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>المنتجات</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : products && products.length > 0 ? (
            <div className="space-y-4">
              {products.map((product) => (
                <div key={product.id} className="flex items-center justify-between border-b pb-4">
                  <div>
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-sm text-gray-600">{formatEGP(product.price)}</p>
                    <p className="text-sm text-gray-600">المخزون: {product.stock}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDeleteProduct(product.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">لا توجد منتجات</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function CategoriesTab() {
  const { data: categories, isLoading, refetch } = trpc.categories.list.useQuery();
  const deleteCategoryMutation = trpc.categories.delete.useMutation();

  const handleDeleteCategory = async (id: number) => {
    try {
      await deleteCategoryMutation.mutateAsync({ id });
      toast.success("تم حذف الفئة");
      refetch();
    } catch (error) {
      toast.error("فشل حذف الفئة");
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>الفئات</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Loader2 className="w-6 h-6 animate-spin" />
        ) : categories && categories.length > 0 ? (
          <div className="space-y-4">
            {categories.map((category) => (
              <div key={category.id} className="flex items-center justify-between border-b pb-4">
                <div>
                  <p className="font-semibold">{category.name}</p>
                  <p className="text-sm text-gray-600">{category.description}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteCategory(category.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">لا توجد فئات</p>
        )}
      </CardContent>
    </Card>
  );
}

function OffersTab() {
  const { data: offers, isLoading } = trpc.offers.list.useQuery();

  return (
    <Card>
      <CardHeader>
        <CardTitle>العروض</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Loader2 className="w-6 h-6 animate-spin" />
        ) : offers && offers.length > 0 ? (
          <div className="space-y-4">
            {offers.map((offer) => (
              <div key={offer.id} className="border-b pb-4">
                <p className="font-semibold">{offer.title}</p>
                <p className="text-sm text-gray-600">{offer.discountPercentage}% خصم</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">لا توجد عروض</p>
        )}
      </CardContent>
    </Card>
  );
}

function OrdersTab() {
  const { data: orders, isLoading } = trpc.orders.getAllOrders.useQuery();

  return (
    <Card>
      <CardHeader>
        <CardTitle>الطلبات</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Loader2 className="w-6 h-6 animate-spin" />
        ) : orders && orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="border-b pb-4">
                <p className="font-semibold">الطلب #{order.id}</p>
                <p className="text-sm text-gray-600">العميل: {order.customerName}</p>
                <p className="text-sm text-gray-600">الإجمالي: {formatEGP(order.total)}</p>
                <p className="text-sm text-gray-600">الحالة: {order.status}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">لا توجد طلبات</p>
        )}
      </CardContent>
    </Card>
  );
}
