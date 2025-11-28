import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Loader2, Trash2, Plus } from "lucide-react";

export default function Admin() {
  const [activeTab, setActiveTab] = useState<"categories" | "products" | "offers">("categories");
  const [categoryForm, setCategoryForm] = useState({ name: "", description: "" });
  const [productForm, setProductForm] = useState({
    name: "",
    description: "",
    categoryId: "",
    price: "",
    stock: "",
    image: "",
  });
  const [offerForm, setOfferForm] = useState({
    title: "",
    description: "",
    discountPercentage: "",
    startDate: "",
    endDate: "",
  });

  const { data: categories, isLoading: categoriesLoading } = trpc.categories.list.useQuery();
  const { data: products, isLoading: productsLoading } = trpc.products.list.useQuery();
  const { data: offers, isLoading: offersLoading } = trpc.offers.list.useQuery();

  const addCategoryMutation = trpc.categories.create.useMutation();
  const deleteCategoryMutation = trpc.categories.delete.useMutation();
  const addProductMutation = trpc.products.create.useMutation();
  const deleteProductMutation = trpc.products.delete.useMutation();
  const addOfferMutation = trpc.offers.create.useMutation();
  const deleteOfferMutation = trpc.offers.delete.useMutation();

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryForm.name.trim()) {
      toast.error("يرجى إدخال اسم الفئة");
      return;
    }

    try {
      await addCategoryMutation.mutateAsync({
        name: categoryForm.name,
        description: categoryForm.description,
      });
      setCategoryForm({ name: "", description: "" });
      toast.success("تم إضافة الفئة بنجاح");
    } catch (error) {
      toast.error("فشل إضافة الفئة");
    }
  };

  const handleDeleteCategory = async (id: number) => {
    if (!confirm("هل أنت متأكد من حذف هذه الفئة؟")) return;
    try {
      await deleteCategoryMutation.mutateAsync({ id });
      toast.success("تم حذف الفئة بنجاح");
    } catch (error) {
      toast.error("فشل حذف الفئة");
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name.trim() || !productForm.categoryId) {
      toast.error("يرجى ملء جميع الحقول المطلوبة");
      return;
    }

    try {
      await addProductMutation.mutateAsync({
        name: productForm.name,
        description: productForm.description,
        categoryId: parseInt(productForm.categoryId),
        price: Math.round(parseFloat(productForm.price) * 100),
        stock: parseInt(productForm.stock) || 0,
        image: productForm.image || undefined,
      });
      setProductForm({
        name: "",
        description: "",
        categoryId: "",
        price: "",
        stock: "",
        image: "",
      });
      toast.success("تم إضافة المنتج بنجاح");
    } catch (error) {
      toast.error("فشل إضافة المنتج");
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (!confirm("هل أنت متأكد من حذف هذا المنتج؟")) return;
    try {
      await deleteProductMutation.mutateAsync({ id });
      toast.success("تم حذف المنتج بنجاح");
    } catch (error) {
      toast.error("فشل حذف المنتج");
    }
  };

  const handleAddOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerForm.title.trim() || !offerForm.discountPercentage) {
      toast.error("يرجى ملء جميع الحقول المطلوبة");
      return;
    }

    try {
      await addOfferMutation.mutateAsync({
        title: offerForm.title,
        description: offerForm.description,
        discountPercentage: Math.round(parseFloat(offerForm.discountPercentage)),
        startDate: offerForm.startDate ? new Date(offerForm.startDate) : undefined,
        endDate: offerForm.endDate ? new Date(offerForm.endDate) : undefined,
      });
      setOfferForm({
        title: "",
        description: "",
        discountPercentage: "",
        startDate: "",
        endDate: "",
      });
      toast.success("تم إضافة العرض بنجاح");
    } catch (error) {
      toast.error("فشل إضافة العرض");
    }
  };

  const handleDeleteOffer = async (id: number) => {
    if (!confirm("هل أنت متأكد من حذف هذا العرض؟")) return;
    try {
      await deleteOfferMutation.mutateAsync({ id });
      toast.success("تم حذف العرض بنجاح");
    } catch (error) {
      toast.error("فشل حذف العرض");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">لوحة التحكم</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200 overflow-x-auto">
          <button
            onClick={() => setActiveTab("categories")}
            className={`px-4 py-3 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === "categories"
                ? "border-amber-600 text-amber-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            الفئات
          </button>
          <button
            onClick={() => setActiveTab("products")}
            className={`px-4 py-3 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === "products"
                ? "border-amber-600 text-amber-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            المنتجات
          </button>
          <button
            onClick={() => setActiveTab("offers")}
            className={`px-4 py-3 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === "offers"
                ? "border-amber-600 text-amber-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            العروض
          </button>
        </div>

        {/* Categories Tab */}
        {activeTab === "categories" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Add Category Form */}
            <Card>
              <CardHeader>
                <CardTitle>إضافة فئة جديدة</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddCategory} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      اسم الفئة
                    </label>
                    <Input
                      type="text"
                      value={categoryForm.name}
                      onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                      placeholder="مثال: ملابس رجالي"
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الوصف
                    </label>
                    <Textarea
                      value={categoryForm.description}
                      onChange={(e) =>
                        setCategoryForm({ ...categoryForm, description: e.target.value })
                      }
                      placeholder="وصف الفئة"
                      className="w-full"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={addCategoryMutation.isPending}
                    className="w-full"
                  >
                    {addCategoryMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        جاري الإضافة...
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 mr-2" />
                        إضافة فئة
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Categories List */}
            <Card>
              <CardHeader>
                <CardTitle>الفئات الموجودة</CardTitle>
              </CardHeader>
              <CardContent>
                {categoriesLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin" />
                  </div>
                ) : categories && categories.length > 0 ? (
                  <div className="space-y-3">
                    {categories.map((category) => (
                      <div
                        key={category.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div>
                          <p className="font-medium text-gray-900">{category.name}</p>
                          <p className="text-sm text-gray-600">{category.description}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteCategory(category.id)}
                          disabled={deleteCategoryMutation.isPending}
                          className="text-red-600 hover:text-red-700 p-2"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">لا توجد فئات</p>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === "products" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Add Product Form */}
            <Card>
              <CardHeader>
                <CardTitle>إضافة منتج جديد</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddProduct} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      اسم المنتج
                    </label>
                    <Input
                      type="text"
                      value={productForm.name}
                      onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                      placeholder="اسم المنتج"
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الوصف
                    </label>
                    <Textarea
                      value={productForm.description}
                      onChange={(e) =>
                        setProductForm({ ...productForm, description: e.target.value })
                      }
                      placeholder="وصف المنتج"
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الفئة
                    </label>
                    <select
                      value={productForm.categoryId}
                      onChange={(e) =>
                        setProductForm({ ...productForm, categoryId: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    >
                      <option value="">اختر فئة</option>
                      {categories?.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        السعر (جنيه)
                      </label>
                      <Input
                        type="number"
                        step="0.01"
                        value={productForm.price}
                        onChange={(e) =>
                          setProductForm({ ...productForm, price: e.target.value })
                        }
                        placeholder="0.00"
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        المخزون
                      </label>
                      <Input
                        type="number"
                        value={productForm.stock}
                        onChange={(e) =>
                          setProductForm({ ...productForm, stock: e.target.value })
                        }
                        placeholder="0"
                        className="w-full"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      رابط الصورة
                    </label>
                    <Input
                      type="url"
                      value={productForm.image}
                      onChange={(e) =>
                        setProductForm({ ...productForm, image: e.target.value })
                      }
                      placeholder="https://..."
                      className="w-full"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={addProductMutation.isPending}
                    className="w-full"
                  >
                    {addProductMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        جاري الإضافة...
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 mr-2" />
                        إضافة منتج
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Products List */}
            <Card>
              <CardHeader>
                <CardTitle>المنتجات الموجودة</CardTitle>
              </CardHeader>
              <CardContent>
                {productsLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin" />
                  </div>
                ) : products && products.length > 0 ? (
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {products.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{product.name}</p>
                          <p className="text-sm text-gray-600">
                            {product.price / 100} جنيه • المخزون: {product.stock}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          disabled={deleteProductMutation.isPending}
                          className="text-red-600 hover:text-red-700 p-2"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">لا توجد منتجات</p>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Offers Tab */}
        {activeTab === "offers" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Add Offer Form */}
            <Card>
              <CardHeader>
                <CardTitle>إضافة عرض جديد</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddOffer} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      اسم العرض
                    </label>
                    <Input
                      type="text"
                      value={offerForm.title}
                      onChange={(e) => setOfferForm({ ...offerForm, title: e.target.value })}
                      placeholder="مثال: تخفيف 20% على الملابس"
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الوصف
                    </label>
                    <Textarea
                      value={offerForm.description}
                      onChange={(e) =>
                        setOfferForm({ ...offerForm, description: e.target.value })
                      }
                      placeholder="وصف العرض"
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      نسبة التخفيف (%)
                    </label>
                    <Input
                      type="number"
                      step="0.01"
                      value={offerForm.discountPercentage}
                      onChange={(e) =>
                        setOfferForm({ ...offerForm, discountPercentage: e.target.value })
                      }
                      placeholder="0"
                      className="w-full"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        تاريخ البداية (اختياري)
                      </label>
                      <Input
                        type="date"
                        value={offerForm.startDate}
                        onChange={(e) =>
                          setOfferForm({ ...offerForm, startDate: e.target.value })
                        }
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        تاريخ النهاية (اختياري)
                      </label>
                      <Input
                        type="date"
                        value={offerForm.endDate}
                        onChange={(e) =>
                          setOfferForm({ ...offerForm, endDate: e.target.value })
                        }
                        className="w-full"
                      />
                    </div>
                  </div>
                  <Button
                    type="submit"
                    disabled={addOfferMutation.isPending}
                    className="w-full"
                  >
                    {addOfferMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        جاري الإضافة...
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 mr-2" />
                        إضافة عرض
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Offers List */}
            <Card>
              <CardHeader>
                <CardTitle>العروض الموجودة</CardTitle>
              </CardHeader>
              <CardContent>
                {offersLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin" />
                  </div>
                ) : offers && offers.length > 0 ? (
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {offers.map((offer) => (
                      <div
                        key={offer.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{offer.title}</p>
                          <p className="text-sm text-gray-600">
                            تخفيف {offer.discountPercentage}%
                          </p>
                        </div>
                        <button
                          onClick={() => handleDeleteOffer(offer.id)}
                          disabled={deleteOfferMutation.isPending}
                          className="text-red-600 hover:text-red-700 p-2"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">لا توجد عروض</p>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
