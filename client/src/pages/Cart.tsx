import { Link } from "wouter";
import { formatEGP } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import { Trash2, ChevronLeft } from "lucide-react";
import { useState } from "react";

export default function Cart() {
  const { items, removeItem, updateQuantity } = useCart();
  const [userInfo, setUserInfo] = useState({ name: "", phone: "", address: "" });

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal;

  const handleOrderNow = () => {
    if (!userInfo.name.trim() || !userInfo.phone.trim() || !userInfo.address.trim()) {
      toast.error("يرجى ملء جميع البيانات");
      return;
    }

    if (items.length === 0) {
      toast.error("السلة فارغة");
      return;
    }

    const itemsList = items
      .map((item) => `${item.productName} × ${item.quantity} = ${formatEGP(item.price * item.quantity)}`)
      .join("\n");

    const message = `مرحبا، أود تأكيد طلبي:

*البيانات الشخصية:*
الاسم: ${userInfo.name}
الهاتف: ${userInfo.phone}
العنوان: ${userInfo.address}

*المنتجات:*
${itemsList}

*الإجمالي:*
${formatEGP(total)}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Link href="/">
          <a className="flex items-center gap-2 text-amber-600 hover:text-amber-700 mb-8">
            <ChevronLeft className="w-5 h-5" />
            العودة
          </a>
        </Link>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">سلتك</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.length > 0 ? (
              items.map((item) => (
                <Card key={item.productId} className="overflow-hidden">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      {/* Product Image */}
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.productName}
                          className="w-24 h-24 object-cover rounded-lg"
                        />
                      )}

                      {/* Product Info */}
                      <div className="flex-1 space-y-3">
                        <div>
                          <h3 className="font-semibold text-gray-900">{item.productName}</h3>
                          <p className="text-amber-600 font-bold">{formatEGP(item.price)}</p>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-4">
                          <div className="flex items-center border border-gray-300 rounded-lg">
                            <button
                              onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                              className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                            >
                              −
                            </button>
                            <span className="px-4 py-1 font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                              className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                            >
                              +
                            </button>
                          </div>

                          {/* Subtotal */}
                          <span className="font-semibold text-gray-900">
                            {formatEGP(item.price * item.quantity)}
                          </span>

                          {/* Remove Button */}
                          <button
                            onClick={() => removeItem(item.productId)}
                            className="text-red-600 hover:text-red-700 p-2"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <p className="text-gray-500 text-lg">السلة فارغة</p>
                  <Link href="/">
                    <a className="inline-block mt-4 text-amber-600 hover:text-amber-700 font-medium">
                      تابع التسوق
                    </a>
                  </Link>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Summary Card */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <h2 className="text-xl font-bold text-gray-900">ملخص الطلب</h2>

                <div className="space-y-2 border-t border-b py-4">
                  <div className="flex justify-between text-gray-600">
                    <span>المجموع الفرعي:</span>
                    <span>{formatEGP(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>الشحن:</span>
                    <span>مجاني</span>
                  </div>
                </div>

                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>الإجمالي:</span>
                  <span className="text-amber-600">{formatEGP(total)}</span>
                </div>
              </CardContent>
            </Card>

            {/* User Info Card */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <h2 className="text-lg font-bold text-gray-900">بيانات الطلب</h2>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    الاسم
                  </label>
                  <input
                    type="text"
                    value={userInfo.name}
                    onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="اسمك الكامل"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    رقم الهاتف
                  </label>
                  <input
                    type="tel"
                    value={userInfo.phone}
                    onChange={(e) => setUserInfo({ ...userInfo, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="رقم هاتفك"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    العنوان
                  </label>
                  <textarea
                    value={userInfo.address}
                    onChange={(e) => setUserInfo({ ...userInfo, address: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="عنوان التوصيل"
                    rows={3}
                  />
                </div>

                <Button
                  onClick={handleOrderNow}
                  disabled={items.length === 0}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3"
                >
                  اطلب عبر WhatsApp
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
